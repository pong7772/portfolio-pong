import { motion } from 'framer-motion';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { FaRegEye as ViewIcon } from 'react-icons/fa';
import { FiCheck, FiShare2 } from 'react-icons/fi';
import { HiOutlineClock as ClockIcon } from 'react-icons/hi';

import Image from '@/common/components/elements/Image';
import { formatDate } from '@/common/helpers';

interface BlogHeaderProps {
  title: string;
  comments_count?: number;
  reading_time_minutes?: number;
  page_views_count?: number | null;
  published_at?: string;
}

const BlogHeader = ({
  title,
  page_views_count,
  published_at,
  reading_time_minutes,
}: BlogHeaderProps) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop =
        window.pageYOffset || document.documentElement.scrollTop;
      setIsScrolled(scrollTop > 260);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleShare = async () => {
    if (typeof window === 'undefined') return;
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <>
      {isScrolled && (
        <motion.div
          className='shadow-bottom top-0 z-10 mb-4 hidden border-b border-neutral-200 bg-light/95 py-3.5 backdrop-blur dark:border-neutral-800 dark:bg-dark/95 lg:sticky lg:block'
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
        >
          <div className='flex items-center justify-between gap-4'>
            <p className='line-clamp-1 text-base font-semibold text-neutral-800 dark:text-neutral-100'>
              {title}
            </p>
            <button
              type='button'
              onClick={handleShare}
              className='inline-flex flex-shrink-0 items-center gap-1.5 rounded-lg border border-neutral-200 px-3 py-1 text-xs font-medium text-neutral-700 hover:bg-neutral-100 dark:border-neutral-700 dark:text-neutral-300 dark:hover:bg-neutral-800'
            >
              {copied ? <FiCheck size={13} /> : <FiShare2 size={13} />}
              <span>{copied ? 'Copied' : 'Share'}</span>
            </button>
          </div>
        </motion.div>
      )}

      <motion.h1
        className='text-2xl font-bold leading-tight tracking-tight text-neutral-900 dark:text-neutral-50 sm:text-3xl lg:text-[34px]'
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25 }}
      >
        {title}
      </motion.h1>

      <div className='my-6 flex flex-col justify-between gap-4 border-y border-neutral-200/80 py-4 text-sm text-neutral-600 dark:border-neutral-800 dark:text-neutral-400 sm:flex-row sm:items-center'>
        <Link href='/about' className='group flex items-center gap-3'>
          <div className='relative h-10 w-10 overflow-hidden rounded-full border border-neutral-300 dark:border-neutral-700'>
            <Image
              src='/images/pongpf.png'
              alt='Roth Samnang Visothipong'
              fill
              className='object-cover'
            />
          </div>
          <div>
            <p className='text-sm font-semibold text-neutral-800 transition-colors group-hover:text-sky-600 dark:text-neutral-200 dark:group-hover:text-sky-400'>
              Roth Samnang Visothipong
            </p>
            <p className='text-xs text-neutral-500 dark:text-neutral-400'>
              Software Engineer &amp; Education Specialist
              {published_at ? ` · ${formatDate(published_at)}` : ''}
            </p>
          </div>
        </Link>

        <div className='flex flex-wrap items-center gap-4 text-xs sm:text-sm'>
          <span className='flex items-center gap-1.5 font-medium'>
            <ClockIcon size={16} />
            {reading_time_minutes || 3} min read
          </span>
          <span className='flex items-center gap-1.5 font-medium'>
            <ViewIcon size={15} />
            {page_views_count?.toLocaleString() || '1'} views
          </span>
          <button
            type='button'
            onClick={handleShare}
            className='inline-flex items-center gap-1.5 rounded-lg border border-neutral-200 bg-neutral-50 px-3 py-1.5 text-xs font-medium text-neutral-700 transition hover:border-sky-400 hover:text-sky-600 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-300 dark:hover:border-sky-500 dark:hover:text-sky-400'
          >
            {copied ? <FiCheck size={14} /> : <FiShare2 size={14} />}
            <span>{copied ? 'Link copied!' : 'Copy link'}</span>
          </button>
        </div>
      </div>
    </>
  );
};

export default BlogHeader;
