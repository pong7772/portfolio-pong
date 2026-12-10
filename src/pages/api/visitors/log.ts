import type { NextApiRequest, NextApiResponse } from 'next';

import prisma from '@/common/libs/prisma';
import { SITE_VISITORS_SLUG } from '@/pages/api/visitors';
import { notifyNewVisit } from '@/services/telegram';

const BOT_USER_AGENT_REGEX =
  /bot|crawler|spider|crawling|headless|lighthouse|pingdom|gtmetrix|uptime|vercel-screenshot|facebookexternalhit|slackbot|discordbot|whatsapp|telegrambot|curl|wget|python-requests|go-http-client/i;

// 30-minute sliding session window for counting a unique visitor visit
const SESSION_WINDOW_MS = 30 * 60 * 1000;
// 15-second guard against duplicate mounts / StrictMode / rapid same-path reload
const DUPLICATE_PAGEVIEW_MS = 15 * 1000;

function safeDecodeHeader(value?: string | null): string | null {
  if (!value) return null;
  try {
    return decodeURIComponent(value).trim();
  } catch {
    return value.trim();
  }
}

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse,
) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { path, referrer, visitorId } = req.body || {};

    if (!path || typeof path !== 'string') {
      return res.status(400).json({ error: 'Path is required' });
    }

    // Ignore admin/API/internal paths and Next.js prefetch probes
    if (
      path.startsWith('/dashboard') ||
      path.startsWith('/api') ||
      path.startsWith('/_next') ||
      req.headers['purpose'] === 'prefetch' ||
      req.headers['x-middleware-prefetch'] === '1'
    ) {
      return res.status(200).json({ success: true, skipped: true });
    }

    const userAgent = String(req.headers['user-agent'] || '');
    if (!userAgent || BOT_USER_AGENT_REGEX.test(userAgent)) {
      return res.status(200).json({ success: true, skipped: 'bot' });
    }

    const rawIp =
      (req.headers['x-forwarded-for'] as string)?.split(',')[0]?.trim() ||
      (req.headers['x-real-ip'] as string)?.trim() ||
      req.socket.remoteAddress ||
      null;

    // Fallback identifier when running on localhost where IP may be ::1 / 127.0.0.1
    const visitorKey =
      rawIp && rawIp !== '::1' && rawIp !== '127.0.0.1'
        ? rawIp.substring(0, 50)
        : typeof visitorId === 'string' && visitorId.trim()
          ? `vid:${visitorId.trim().substring(0, 44)}`
          : rawIp
            ? rawIp.substring(0, 50)
            : null;

    const country = safeDecodeHeader(
      (req.headers['x-vercel-ip-country'] as string) ||
        (req.headers['cf-ipcountry'] as string) ||
        null,
    );
    const city = safeDecodeHeader(
      (req.headers['x-vercel-ip-city'] as string) ||
        (req.headers['cf-ipcity'] as string) ||
        null,
    );

    const cleanPath = path.split('#')[0].substring(0, 500) || '/';
    const now = Date.now();
    const sessionCutoff = new Date(now - SESSION_WINDOW_MS);
    const duplicateCutoff = new Date(now - DUPLICATE_PAGEVIEW_MS);

    let isDuplicatePageview = false;
    let isNewVisitorSession = true;

    if (visitorKey) {
      const recentVisit = await prisma.visitors.findFirst({
        where: {
          ip: visitorKey,
          created_at: { gte: sessionCutoff },
        },
        orderBy: { created_at: 'desc' },
        select: { path: true, created_at: true },
      });

      if (recentVisit) {
        isNewVisitorSession = false;
        if (
          recentVisit.path === cleanPath &&
          recentVisit.created_at >= duplicateCutoff
        ) {
          isDuplicatePageview = true;
        }
      }
    }

    if (!isDuplicatePageview) {
      await prisma.visitors.create({
        data: {
          path: cleanPath,
          ip: visitorKey,
          country: country ? country.substring(0, 100) : null,
          city: city ? city.substring(0, 100) : null,
          user_agent: userAgent.substring(0, 500),
        },
      });
    }

    let currentTotalVisitors = 0;

    if (isNewVisitorSession) {
      const upserted = await prisma.contentmeta.upsert({
        where: { slug: SITE_VISITORS_SLUG },
        update: {
          views: { increment: 1 },
          updated_at: new Date(),
        },
        create: {
          slug: SITE_VISITORS_SLUG,
          type: 'site',
          views: 1,
        },
        select: { views: true },
      });
      currentTotalVisitors = upserted.views;
    } else {
      const existingMeta = await prisma.contentmeta.findUnique({
        where: { slug: SITE_VISITORS_SLUG },
        select: { views: true },
      });
      currentTotalVisitors = existingMeta?.views ?? 0;
    }

    // Send awaited Telegram alert on every new visitor session (or every pageview if opted in)
    const notifyEveryPageview =
      process.env.TELEGRAM_NOTIFY_ALL_PAGEVIEWS === 'true';

    if (isNewVisitorSession || (notifyEveryPageview && !isDuplicatePageview)) {
      await notifyNewVisit({
        path: cleanPath,
        country,
        city,
        userAgent,
        referrer: typeof referrer === 'string' ? referrer : null,
        visitorNumber: currentTotalVisitors,
      });
    }

    return res.status(200).json({
      success: true,
      isNewVisitorSession,
      count: currentTotalVisitors,
    });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Tracking error';
    return res.status(200).json({ success: false, error: message });
  }
}
