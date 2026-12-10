/**
 * Telegram Bot Service
 * Sends reliable, awaited notifications to Telegram from Next.js / Vercel Serverless routes.
 */

export interface TelegramMessageOptions {
  parse_mode?: 'HTML' | 'Markdown' | 'MarkdownV2';
  disable_web_page_preview?: boolean;
}

export interface TelegramSendResult {
  success: boolean;
  configured: boolean;
  error?: string;
}

export function getTelegramConfigStatus(): {
  configured: boolean;
  hasBotToken: boolean;
  hasChatId: boolean;
} {
  const token = process.env.TELEGRAM_BOT_TOKEN?.trim() || '';
  const chatId = process.env.TELEGRAM_CHAT_ID?.trim() || '';
  const hasBotToken =
    Boolean(token) && !token.toLowerCase().startsWith('your_');
  const hasChatId =
    Boolean(chatId) && !chatId.toLowerCase().startsWith('your_');

  return {
    configured: hasBotToken && hasChatId,
    hasBotToken,
    hasChatId,
  };
}

/**
 * Escapes HTML special characters for Telegram HTML parse_mode
 */
const escapeHtml = (text: string): string => {
  return String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
};

/**
 * Converts a 2-letter ISO country code to a flag emoji safely
 */
export const getCountryFlag = (countryCode?: string | null): string => {
  if (!countryCode) return '🌍';
  const clean = countryCode.trim().toUpperCase();
  if (!/^[A-Z]{2}$/.test(clean)) return '🌍';
  try {
    const codePoints = clean
      .split('')
      .map((char) => 127397 + char.charCodeAt(0));
    return String.fromCodePoint(...codePoints);
  } catch {
    return '🌍';
  }
};

/**
 * Formats a concise human-readable browser + OS label from User-Agent
 */
export const summarizeUserAgent = (ua?: string | null): string => {
  if (!ua) return 'Unknown Device';
  const browser = /Edg\//i.test(ua)
    ? 'Edge'
    : /OPR\/|Opera/i.test(ua)
      ? 'Opera'
      : /Chrome\//i.test(ua) && !/Chromium/i.test(ua)
        ? 'Chrome'
        : /Firefox\//i.test(ua)
          ? 'Firefox'
          : /Safari\//i.test(ua) && !/Chrome\//i.test(ua)
            ? 'Safari'
            : 'Browser';

  const os = /iPhone|iPad|iPod/i.test(ua)
    ? 'iOS'
    : /Android/i.test(ua)
      ? 'Android'
      : /Mac OS X|Macintosh/i.test(ua)
        ? 'macOS'
        : /Windows/i.test(ua)
          ? 'Windows'
          : /Linux/i.test(ua)
            ? 'Linux'
            : 'Device';

  return `${browser} on ${os}`;
};

const formatCambodiaTime = (): string => {
  try {
    return new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Phnom_Penh',
      dateStyle: 'medium',
      timeStyle: 'short',
    }).format(new Date());
  } catch {
    return new Date().toISOString();
  }
};

/**
 * Sends a message to Telegram with a bounded timeout so serverless functions
 * can safely await delivery before returning the HTTP response.
 */
export const sendTelegramMessage = async (
  text: string,
  options: TelegramMessageOptions = {},
): Promise<TelegramSendResult> => {
  const status = getTelegramConfigStatus();
  if (!status.configured) {
    return {
      success: false,
      configured: false,
      error:
        'TELEGRAM_BOT_TOKEN or TELEGRAM_CHAT_ID is missing in environment variables.',
    };
  }

  const botToken = process.env.TELEGRAM_BOT_TOKEN!.trim();
  const chatId = process.env.TELEGRAM_CHAT_ID!.trim();
  const threadId = process.env.TELEGRAM_TOPIC_ID?.trim();

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 4500);

  try {
    const url = `https://api.telegram.org/bot${botToken}/sendMessage`;
    const payload: Record<string, unknown> = {
      chat_id: chatId,
      text,
      parse_mode: options.parse_mode || 'HTML',
      disable_web_page_preview: options.disable_web_page_preview ?? true,
    };

    if (threadId && !Number.isNaN(Number(threadId))) {
      payload.message_thread_id = Number(threadId);
    }

    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });

    const data = await response.json().catch(() => ({}));

    if (!response.ok || !data?.ok) {
      return {
        success: false,
        configured: true,
        error: data?.description || `Telegram HTTP ${response.status}`,
      };
    }

    return { success: true, configured: true };
  } catch (error: unknown) {
    const errMsg =
      error instanceof Error ? error.message : 'Unknown Telegram network error';
    return {
      success: false,
      configured: true,
      error: errMsg,
    };
  } finally {
    clearTimeout(timeoutId);
  }
};

/**
 * Sends a notification when a new visitor session starts
 */
export const notifyNewVisit = async (params: {
  path: string;
  country?: string | null;
  city?: string | null;
  userAgent?: string | null;
  referrer?: string | null;
  visitorNumber?: number;
}): Promise<TelegramSendResult> => {
  const siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL || 'https://pongpofolio-s6n8.vercel.app';
  const cleanPath = params.path.startsWith('/')
    ? params.path
    : `/${params.path}`;
  const fullUrl = `${siteUrl.replace(/\/$/, '')}${cleanPath}`;

  const location = params.country
    ? `${getCountryFlag(params.country)} ${escapeHtml(params.country)}${
        params.city ? `, ${escapeHtml(params.city)}` : ''
      }`
    : '🌍 Local / Unknown';

  const device = summarizeUserAgent(params.userAgent);
  const countBadge =
    typeof params.visitorNumber === 'number' && params.visitorNumber > 0
      ? ` (#${params.visitorNumber.toLocaleString()})`
      : '';

  const lines = [
    `👁️ <b>New Portfolio Visitor${countBadge}</b>`,
    '',
    `📍 <b>Page:</b> <a href="${escapeHtml(fullUrl)}">${escapeHtml(cleanPath)}</a>`,
    `🌎 <b>Location:</b> ${location}`,
    `💻 <b>Device:</b> ${escapeHtml(device)}`,
  ];

  if (params.referrer && !params.referrer.includes(siteUrl)) {
    lines.push(
      `🔗 <b>Referrer:</b> ${escapeHtml(params.referrer.substring(0, 120))}`,
    );
  }

  lines.push(`🕒 <b>Time (ICT):</b> ${escapeHtml(formatCambodiaTime())}`);

  return sendTelegramMessage(lines.join('\n'));
};

/**
 * Formats and sends a contact form notification
 */
export const notifyNewContact = async (
  name: string,
  email: string,
  message: string,
): Promise<TelegramSendResult> => {
  const text = [
    `📧 <b>New Contact Form Message</b>`,
    '',
    `👤 <b>Name:</b> ${escapeHtml(name)}`,
    `📮 <b>Email:</b> ${escapeHtml(email)}`,
    `🕒 <b>Time (ICT):</b> ${escapeHtml(formatCambodiaTime())}`,
    `💬 <b>Message:</b>`,
    `${escapeHtml(message.substring(0, 700))}${message.length > 700 ? '...' : ''}`,
  ].join('\n');

  return sendTelegramMessage(text);
};

/**
 * Formats and sends a comment notification
 */
export const notifyNewComment = async (
  name: string,
  slug: string,
  type: string,
  message: string,
): Promise<TelegramSendResult> => {
  const typeLabel =
    type === 'blog' ? '📝 Blog' : type === 'ppd' ? '🎓 PXL PPD' : '📚 Learning';
  const text = [
    `💬 <b>New Portfolio Comment</b>`,
    '',
    `📂 <b>Section:</b> ${typeLabel}`,
    `🔗 <b>Post:</b> ${escapeHtml(slug)}`,
    `👤 <b>Author:</b> ${escapeHtml(name)}`,
    `💭 <b>Comment:</b>`,
    `${escapeHtml(message.substring(0, 400))}${message.length > 400 ? '...' : ''}`,
  ].join('\n');

  return sendTelegramMessage(text);
};

/**
 * Formats and sends a community chat / guestbook notification
 */
export const notifyNewGuestbook = async (
  name: string,
  email: string,
  message: string,
): Promise<TelegramSendResult> => {
  const text = [
    `✍️ <b>New Guestbook / Community Chat Entry</b>`,
    '',
    `👤 <b>Name:</b> ${escapeHtml(name)}`,
    `📮 <b>Email:</b> ${escapeHtml(email)}`,
    `💬 <b>Message:</b>`,
    `${escapeHtml(message.substring(0, 400))}${message.length > 400 ? '...' : ''}`,
  ].join('\n');

  return sendTelegramMessage(text);
};

/**
 * Sends a verification ping from the Dashboard
 */
export const sendTestTelegramAlert = async (): Promise<TelegramSendResult> => {
  const siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL || 'https://pongpofolio-s6n8.vercel.app';
  const text = [
    `✅ <b>Telegram Alerts Connected!</b>`,
    '',
    `🚀 <b>Site:</b> ${escapeHtml(siteUrl)}`,
    `👤 <b>Owner:</b> Roth Samnang Visothipong`,
    `🕒 <b>Verified at (ICT):</b> ${escapeHtml(formatCambodiaTime())}`,
    '',
    `Visitor session alerts, Contact form messages, Comments, and Guestbook notifications are active.`,
  ].join('\n');

  return sendTelegramMessage(text);
};
