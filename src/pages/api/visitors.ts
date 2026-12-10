import type { NextApiRequest, NextApiResponse } from 'next';

import prisma from '@/common/libs/prisma';

type VisitorsResponse =
  | {
      count: number;
      totalPageviews?: number;
      uniqueIps?: number;
    }
  | { error: string };

export const SITE_VISITORS_SLUG = 'site_total_visitors';

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<VisitorsResponse>,
) {
  res.setHeader('Cache-Control', 'no-store, max-age=0');

  if (req.method === 'GET') {
    try {
      const [metaRecord, totalPageviews, distinctIpGroups] = await Promise.all([
        prisma.contentmeta.findUnique({
          where: { slug: SITE_VISITORS_SLUG },
          select: { views: true },
        }),
        prisma.visitors.count(),
        prisma.visitors
          .groupBy({
            by: ['ip'],
            where: { ip: { not: null } },
          })
          .catch(() => []),
      ]);

      const uniqueIps = distinctIpGroups.length;
      // Preserve historical visitor counter while guaranteeing it is at least uniqueIps
      const count = Math.max(metaRecord?.views ?? 0, uniqueIps);

      return res.status(200).json({
        count,
        totalPageviews,
        uniqueIps,
      });
    } catch {
      return res.status(500).json({ error: 'Failed to fetch visitors count' });
    }
  }

  res.setHeader('Allow', ['GET']);
  return res.status(405).json({ error: 'Method Not Allowed' });
}
