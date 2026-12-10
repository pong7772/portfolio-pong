import type { NextApiRequest, NextApiResponse } from 'next';

import {
  getTelegramConfigStatus,
  sendTestTelegramAlert,
} from '@/services/telegram';

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse,
) {
  if (req.method === 'GET') {
    const status = getTelegramConfigStatus();
    return res.status(200).json({
      status: true,
      ...status,
    });
  }

  if (req.method === 'POST') {
    const result = await sendTestTelegramAlert();
    return res.status(result.success ? 200 : 400).json({
      status: result.success,
      ...result,
    });
  }

  res.setHeader('Allow', ['GET', 'POST']);
  return res.status(405).json({ status: false, error: 'Method not allowed' });
}
