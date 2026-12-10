import { useState } from 'react';
import { FaTelegramPlane as TelegramIcon } from 'react-icons/fa';
import { FiGlobe as GlobeIcon } from 'react-icons/fi';
import { toast } from 'sonner';
import useSWR from 'swr';

import SectionHeading from '@/common/components/elements/SectionHeading';

interface Visitor {
  id: number;
  path: string;
  ip: string | null;
  country: string | null;
  city: string | null;
  user_agent: string | null;
  created_at: string;
}

interface VisitorsResponse {
  data: Visitor[];
  stats: {
    total: number;
    unique_visitors?: number;
    site_visitors?: number;
    unique_countries: number;
    top_countries: Array<{ country: string; count: number }>;
  };
  pagination: {
    total: number;
    limit: number;
    offset: number;
  };
}

interface TelegramStatusResponse {
  status: boolean;
  configured: boolean;
  hasBotToken: boolean;
  hasChatId: boolean;
}

const fetcher = async (url: string) => {
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error('Failed to fetch visitors');
  }
  const data = await res.json();
  if (!data.status) {
    throw new Error(data.error || 'Failed to fetch visitors');
  }
  return data;
};

const VisitorsManager = () => {
  const [limit] = useState(50);
  const [testingTelegram, setTestingTelegram] = useState(false);

  const { data, error } = useSWR<VisitorsResponse>(
    `/api/admin/visitors?limit=${limit}`,
    fetcher,
    {
      refreshInterval: 60000,
    },
  );

  const { data: telegramStatus } = useSWR<TelegramStatusResponse>(
    '/api/admin/telegram-test',
    (url: string) => fetch(url).then((r) => r.json()),
  );

  const handleSendTestAlert = async () => {
    setTestingTelegram(true);
    try {
      const res = await fetch('/api/admin/telegram-test', { method: 'POST' });
      const result = await res.json();
      if (res.ok && result.success) {
        toast.success('Test alert delivered to your Telegram!');
      } else {
        toast.error(
          result.error ||
            'Failed to send Telegram alert. Check TELEGRAM_BOT_TOKEN and TELEGRAM_CHAT_ID.',
        );
      }
    } catch {
      toast.error('Network error while testing Telegram alert.');
    } finally {
      setTestingTelegram(false);
    }
  };

  const getCountryFlag = (countryCode: string | null): string => {
    if (!countryCode || countryCode.length !== 2) return '🌍';
    try {
      const codePoints = countryCode
        .toUpperCase()
        .split('')
        .map((char) => 127397 + char.charCodeAt(0));
      return String.fromCodePoint(...codePoints);
    } catch {
      return '🌍';
    }
  };

  return (
    <section className='space-y-6'>
      <SectionHeading
        title='Visitor Tracking & Telegram Alerts'
        icon={<GlobeIcon className='mr-2' />}
      />

      {/* Telegram Alert Status & 1-Click Test Card */}
      <div className='flex flex-col justify-between gap-4 rounded-xl border border-neutral-200 bg-white p-4 dark:border-neutral-800 dark:bg-neutral-900 sm:flex-row sm:items-center'>
        <div className='flex items-start gap-3'>
          <div className='flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-sky-50 text-sky-600 dark:bg-sky-950/50 dark:text-sky-400'>
            <TelegramIcon className='h-5 w-5' />
          </div>
          <div>
            <div className='flex flex-wrap items-center gap-2'>
              <h3 className='text-sm font-semibold text-neutral-900 dark:text-neutral-100'>
                Telegram Bot Alert Integration
              </h3>
              {telegramStatus?.configured ? (
                <span className='rounded-full bg-emerald-100 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'>
                  Configured
                </span>
              ) : (
                <span className='rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-semibold text-amber-800 dark:bg-amber-950 dark:text-amber-300'>
                  Env Vars Needed
                </span>
              )}
            </div>
            <p className='mt-1 text-xs text-neutral-600 dark:text-neutral-400'>
              {telegramStatus?.configured
                ? 'Awaited serverless notifications active for new visitor sessions, Contact messages, Comments, and Guestbook.'
                : 'Set TELEGRAM_BOT_TOKEN and TELEGRAM_CHAT_ID in Vercel Environment Variables (and local .env) to receive live alerts.'}
            </p>
          </div>
        </div>

        <button
          type='button'
          onClick={handleSendTestAlert}
          disabled={testingTelegram}
          className='inline-flex flex-shrink-0 items-center justify-center gap-2 rounded-lg bg-sky-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-sky-500 disabled:cursor-not-allowed disabled:opacity-50'
        >
          <TelegramIcon className='h-3.5 w-3.5' />
          <span>{testingTelegram ? 'Sending...' : 'Send Test Alert'}</span>
        </button>
      </div>

      {/* Stats */}
      {data?.stats && (
        <div className='grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4'>
          <div className='rounded-lg border border-neutral-200 bg-white p-4 dark:border-neutral-800 dark:bg-neutral-900'>
            <div className='text-2xl font-bold text-neutral-800 dark:text-neutral-200'>
              {(
                data.stats.site_visitors ??
                data.stats.unique_visitors ??
                0
              ).toLocaleString()}
            </div>
            <div className='text-sm text-neutral-600 dark:text-neutral-400'>
              Visitor Sessions
            </div>
          </div>
          <div className='rounded-lg border border-neutral-200 bg-white p-4 dark:border-neutral-800 dark:bg-neutral-900'>
            <div className='text-2xl font-bold text-neutral-800 dark:text-neutral-200'>
              {(data.stats.total || 0).toLocaleString()}
            </div>
            <div className='text-sm text-neutral-600 dark:text-neutral-400'>
              Total Pageviews
            </div>
          </div>
          <div className='rounded-lg border border-neutral-200 bg-white p-4 dark:border-neutral-800 dark:bg-neutral-900'>
            <div className='text-2xl font-bold text-neutral-800 dark:text-neutral-200'>
              {data.stats.unique_countries || 0}
            </div>
            <div className='text-sm text-neutral-600 dark:text-neutral-400'>
              Countries
            </div>
          </div>
          <div className='rounded-lg border border-neutral-200 bg-white p-4 dark:border-neutral-800 dark:bg-neutral-900'>
            <div className='text-2xl font-bold text-neutral-800 dark:text-neutral-200'>
              {data.stats.top_countries && data.stats.top_countries.length > 0
                ? data.stats.top_countries[0].country
                : 'N/A'}
            </div>
            <div className='text-sm text-neutral-600 dark:text-neutral-400'>
              Top Country
            </div>
          </div>
        </div>
      )}

      {/* Top Countries */}
      {data?.stats?.top_countries && data.stats.top_countries.length > 0 && (
        <div className='rounded-lg border border-neutral-200 bg-white p-4 dark:border-neutral-800 dark:bg-neutral-900'>
          <h3 className='mb-3 text-sm font-semibold text-neutral-700 dark:text-neutral-300'>
            Top Countries
          </h3>
          <div className='space-y-2'>
            {data.stats.top_countries.map((country, idx) => (
              <div
                key={idx}
                className='flex items-center justify-between text-sm'
              >
                <span className='flex items-center gap-2'>
                  <span>{getCountryFlag(country.country)}</span>
                  <span className='text-neutral-700 dark:text-neutral-300'>
                    {country.country}
                  </span>
                </span>
                <span className='font-medium text-neutral-600 dark:text-neutral-400'>
                  {country.count.toLocaleString()}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Visitors Table */}
      <div className='overflow-x-auto rounded-lg border border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-900'>
        <table className='w-full'>
          <thead className='border-b border-neutral-200 bg-neutral-50 dark:border-neutral-700 dark:bg-neutral-800/50'>
            <tr>
              <th className='px-4 py-3 text-left text-xs font-semibold uppercase text-neutral-600 dark:text-neutral-400'>
                Path
              </th>
              <th className='px-4 py-3 text-left text-xs font-semibold uppercase text-neutral-600 dark:text-neutral-400'>
                Location
              </th>
              <th className='px-4 py-3 text-left text-xs font-semibold uppercase text-neutral-600 dark:text-neutral-400'>
                Time
              </th>
            </tr>
          </thead>
          <tbody className='divide-y divide-neutral-200 dark:divide-neutral-700'>
            {error ? (
              <tr>
                <td colSpan={3} className='px-4 py-8 text-center'>
                  <GlobeIcon className='mx-auto mb-4 text-4xl text-red-400' />
                  <p className='text-sm font-medium text-red-600 dark:text-red-400'>
                    Error loading visitors
                  </p>
                  <p className='mt-2 text-xs text-neutral-500 dark:text-neutral-400'>
                    {error.message || 'Please try again later'}
                  </p>
                </td>
              </tr>
            ) : !data ? (
              <tr>
                <td colSpan={3} className='px-4 py-8 text-center'>
                  <div className='inline-block h-8 w-8 animate-spin rounded-full border-4 border-neutral-300 border-t-blue-500' />
                  <p className='mt-4 text-sm text-neutral-600 dark:text-neutral-400'>
                    Loading visitors...
                  </p>
                </td>
              </tr>
            ) : !data.data || data.data.length === 0 ? (
              <tr>
                <td colSpan={3} className='px-4 py-8 text-center'>
                  <GlobeIcon className='mx-auto mb-4 text-4xl text-neutral-400' />
                  <p className='text-neutral-600 dark:text-neutral-400'>
                    No visitors yet
                  </p>
                </td>
              </tr>
            ) : (
              data.data.map((visitor) => (
                <tr
                  key={visitor.id}
                  className='transition-colors hover:bg-neutral-50 dark:hover:bg-neutral-800/50'
                >
                  <td className='px-4 py-3'>
                    <code className='rounded bg-neutral-100 px-2 py-1 text-xs text-neutral-800 dark:bg-neutral-800 dark:text-neutral-200'>
                      {visitor.path.length > 50
                        ? `${visitor.path.substring(0, 50)}...`
                        : visitor.path}
                    </code>
                  </td>
                  <td className='px-4 py-3 text-sm text-neutral-700 dark:text-neutral-300'>
                    {visitor.country ? (
                      <span className='flex items-center gap-2'>
                        <span>{getCountryFlag(visitor.country)}</span>
                        <span>
                          {visitor.country}
                          {visitor.city ? `, ${visitor.city}` : ''}
                        </span>
                      </span>
                    ) : (
                      <span className='text-neutral-500 dark:text-neutral-400'>
                        Unknown
                      </span>
                    )}
                  </td>
                  <td className='px-4 py-3 text-xs text-neutral-600 dark:text-neutral-400'>
                    {new Date(visitor.created_at).toLocaleString()}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
};

export default VisitorsManager;
