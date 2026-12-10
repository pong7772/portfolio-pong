import { generateText } from 'ai';
import type { NextApiRequest, NextApiResponse } from 'next';

import {
  buildVisothipongInstructions,
  generateKnowledgeFallbackReply,
} from '@/common/libs/pongAiKnowledge';

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse,
) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const prompt = String(req.body?.prompt || '').trim();
  if (!prompt) {
    return res.status(400).json({ error: 'Prompt is required' });
  }

  if (process.env.AI_GATEWAY_API_KEY || process.env.VERCEL_OIDC_TOKEN) {
    try {
      const instructions = await buildVisothipongInstructions();
      const { text } = await generateText({
        model: process.env.AI_GATEWAY_MODEL || 'google/gemini-3.5-flash',
        instructions,
        prompt,
        providerOptions: {
          gateway: {
            models: ['google/gemini-2.5-flash', 'openai/gpt-4.1-mini'],
          },
        },
      });

      if (text?.trim()) {
        return res.status(200).json({ reply: text });
      }
    } catch {
      // Fall back to built-in knowledge base below
    }
  }

  const reply = await generateKnowledgeFallbackReply(prompt);
  return res.status(200).json({ reply });
}
