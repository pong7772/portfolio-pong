import {
  convertToModelMessages,
  createUIMessageStream,
  generateId,
  isStepCount,
  pipeUIMessageStreamToResponse,
  streamText,
  tool,
  toUIMessageStream,
  type UIMessage,
} from 'ai';
import type { NextApiRequest, NextApiResponse } from 'next';
import { z } from 'zod';

import {
  buildVisothipongInstructions,
  generateKnowledgeFallbackReply,
} from '@/common/libs/pongAiKnowledge';
import prisma from '@/common/libs/prisma';

function extractTextFromUIMessage(msg: UIMessage | undefined): string {
  if (!msg) return '';
  if (Array.isArray(msg.parts)) {
    return msg.parts
      .filter(
        (p): p is Extract<(typeof msg.parts)[number], { type: 'text' }> =>
          p.type === 'text',
      )
      .map((p) => p.text)
      .join(' ')
      .trim();
  }
  return '';
}

function hasGatewayAuth(): boolean {
  return Boolean(
    process.env.AI_GATEWAY_API_KEY || process.env.VERCEL_OIDC_TOKEN,
  );
}

const portfolioTools = {
  searchPortfolioDetails: tool({
    description:
      'Search deep full-text content across Roth Samnang Visothipong’s projects, blog essays, and Hogeschool PXL Belgium PPD reflections.',
    inputSchema: z.object({
      keyword: z
        .string()
        .describe(
          'Keyword or topic to search, e.g. "UDL", "Golang", "Hasselt", "PISA"',
        ),
    }),
    execute: async ({ keyword }) => {
      const term = keyword.trim();
      if (!term) return { matches: [] };

      const [projects, blogs, ppd] = await Promise.all([
        prisma.projects.findMany({
          where: {
            is_show: true,
            OR: [
              { title: { contains: term, mode: 'insensitive' } },
              { description: { contains: term, mode: 'insensitive' } },
              { content: { contains: term, mode: 'insensitive' } },
            ],
          },
          take: 4,
          select: {
            title: true,
            slug: true,
            description: true,
            link_demo: true,
          },
        }),
        prisma.blogs.findMany({
          where: {
            status: 'publish',
            OR: [
              { title: { contains: term, mode: 'insensitive' } },
              { excerpt: { contains: term, mode: 'insensitive' } },
              { content: { contains: term, mode: 'insensitive' } },
            ],
          },
          take: 4,
          select: { title: true, slug: true, excerpt: true },
        }),
        prisma.ppd_posts.findMany({
          where: {
            status: 'publish',
            OR: [
              { title: { contains: term, mode: 'insensitive' } },
              { excerpt: { contains: term, mode: 'insensitive' } },
              { content: { contains: term, mode: 'insensitive' } },
            ],
          },
          take: 4,
          select: { title: true, slug: true, excerpt: true },
        }),
      ]);

      return {
        projects: projects.map((p) => ({
          ...p,
          url: `/projects/${p.slug}`,
        })),
        blogs: blogs.map((b) => ({
          ...b,
          url: `/blog/${b.slug}`,
        })),
        belgiumReflections: ppd.map((p) => ({
          ...p,
          url: `/pxl/personal-professional-development/${p.slug}`,
        })),
      };
    },
  }),
};

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse,
) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const messages: UIMessage[] = Array.isArray(req.body?.messages)
    ? req.body.messages
    : [];

  const userTurns = messages
    .filter((m) => m.role === 'user')
    .map(extractTextFromUIMessage)
    .filter(Boolean);

  const latestUserQuestion =
    userTurns[userTurns.length - 1] || 'Tell me everything about Visothipong';

  const stream = createUIMessageStream({
    originalMessages: messages,
    execute: async ({ writer }) => {
      let emittedText = false;
      let emittedStart = false;

      if (hasGatewayAuth()) {
        try {
          const instructions = await buildVisothipongInstructions();
          const modelId =
            process.env.AI_GATEWAY_MODEL || 'google/gemini-3.5-flash';

          const result = streamText({
            model: modelId,
            instructions,
            messages: await convertToModelMessages(messages),
            stopWhen: isStepCount(3),
            tools: portfolioTools,
            providerOptions: {
              gateway: {
                models: ['google/gemini-2.5-flash', 'openai/gpt-4.1-mini'],
              },
            },
          });

          const uiStream = toUIMessageStream({
            stream: result.stream,
            tools: portfolioTools,
          });

          const reader = uiStream.getReader();
          try {
            let reading = true;
            while (reading) {
              const { done, value } = await reader.read();
              if (done) {
                reading = false;
                break;
              }

              if (value.type === 'error') {
                if (!emittedText) {
                  // Gateway auth / billing / verification not yet active -> fall back cleanly
                  break;
                }
              }

              if (value.type === 'start') {
                // Defer emitting 'start' until we confirm a non-error chunk follows
                continue;
              }

              if (!emittedStart) {
                writer.write({ type: 'start' });
                emittedStart = true;
              }

              if (value.type === 'text-delta') {
                emittedText = true;
              }

              writer.write(value);
            }
          } finally {
            reader.releaseLock();
          }

          if (emittedText) {
            return;
          }
        } catch {
          // Seamless fallback to verified knowledge base below
        }
      }

      // Guaranteed zero-downtime conversational response from Visothipong's knowledge engine
      const reply = await generateKnowledgeFallbackReply(
        latestUserQuestion,
        userTurns,
      );

      if (!emittedStart) {
        writer.write({ type: 'start' });
      }

      const partId = generateId();
      writer.write({ type: 'text-start', id: partId });

      const tokens = reply.match(/\S+\s*/g) || [reply];
      for (let i = 0; i < tokens.length; i += 3) {
        const chunk = tokens.slice(i, i + 3).join('');
        writer.write({ type: 'text-delta', id: partId, delta: chunk });
        await new Promise((resolve) => setTimeout(resolve, 14));
      }

      writer.write({ type: 'text-end', id: partId });
      writer.write({ type: 'finish', finishReason: 'stop' });
    },
  });

  await pipeUIMessageStreamToResponse({
    response: res,
    stream,
  });
}
