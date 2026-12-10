import clsx from 'clsx';
import Link from 'next/link';
import { BsArrowRight as MoreIcon } from 'react-icons/bs';
import { FaRegEye as ViewIcon } from 'react-icons/fa';
import { HiOutlineClock as ClockIcon } from 'react-icons/hi';
import { TbCalendarBolt as DateIcon } from 'react-icons/tb';

import Card from '@/common/components/elements/Card';
import Image from '@/common/components/elements/Image';
import {
  calculateReadingTime,
  formatDate,
  formatExcerpt,
} from '@/common/helpers';
import { BlogItemProps } from '@/common/types/blog';

interface BlogCardProps extends BlogItemProps {
  isExcerpt?: boolean;
  view?: 'grid' | 'list';
}

const BlogCardNew = ({
  title,
  featured_image_url,
  date,
  slug,
  content,
  excerpt,
  total_views_count = 0,
  tags_list,
  isExcerpt = true,
  view = 'grid',
}: BlogCardProps) => {
  const readingTimeMinutes = calculateReadingTime(content?.rendered) || 3;
  const tagList = tags_list || [];
  const defaultImage = '/images/placeholder.png';
  const isList = view === 'list';

  return (
    <Link href={`/blog/${slug}`} className='block h-full'>
      <Card
        className={clsx(
          'group flex h-full overflow-hidden rounded-xl border border-neutral-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-sky-400 hover:shadow-md dark:border-neutral-800 dark:bg-neutral-900 dark:hover:border-sky-700/70',
          isList ? 'flex-col sm:flex-row' : 'flex-col',
        )}
      >
        {/* Clean Unobstructed Cover Image (no text/badges overlapping artwork) */}
        <div
          className={clsx(
            'relative overflow-hidden bg-neutral-100 dark:bg-neutral-800',
            isList
              ? 'aspect-[16/9] w-full sm:aspect-auto sm:w-64 sm:flex-shrink-0 md:w-72'
              : 'aspect-[16/9] w-full',
          )}
        >
          <Image
            src={featured_image_url || defaultImage}
            alt={title?.rendered || 'Article by Roth Samnang Visothipong'}
            fill
            className='object-cover transition-transform duration-500 group-hover:scale-105'
          />
        </div>

        {/* Content Body */}
        <div className='flex flex-1 flex-col justify-between p-5'>
          <div className='space-y-2.5'>
            {tagList.length > 0 && (
              <div className='flex flex-wrap items-center gap-1.5'>
                {tagList.slice(0, 2).map((tag) => (
                  <span
                    key={tag?.term_id}
                    className='rounded-full bg-sky-50 px-2.5 py-0.5 text-[11px] font-semibold text-sky-700 dark:bg-sky-950/60 dark:text-sky-300'
                  >
                    #{tag?.name}
                  </span>
                ))}
                {tagList.length > 2 && (
                  <span className='rounded-full bg-neutral-100 px-2 py-0.5 text-[11px] font-medium text-neutral-600 dark:bg-neutral-800 dark:text-neutral-400'>
                    +{tagList.length - 2}
                  </span>
                )}
              </div>
            )}

            <h3 className='line-clamp-2 text-base font-semibold leading-snug text-neutral-900 transition-colors group-hover:text-sky-600 dark:text-neutral-100 dark:group-hover:text-sky-400 sm:text-lg'>
              {title?.rendered}
            </h3>

            {isExcerpt && excerpt?.rendered && (
              <p className='line-clamp-2 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400'>
                {formatExcerpt(excerpt.rendered)}
              </p>
            )}
          </div>

          <div className='mt-4 space-y-3 border-t border-neutral-100 pt-3.5 dark:border-neutral-800/80'>
            <div className='flex flex-wrap items-center gap-3 text-xs text-neutral-500 dark:text-neutral-400'>
              <span className='flex items-center gap-1'>
                <DateIcon size={14} />
                {formatDate(date)}
              </span>
              <span>•</span>
              <span className='flex items-center gap-1'>
                <ClockIcon size={14} />
                {readingTimeMinutes} min
              </span>
              {total_views_count > 0 && (
                <>
                  <span>•</span>
                  <span className='flex items-center gap-1'>
                    <ViewIcon size={13} />
                    {total_views_count.toLocaleString()}
                  </span>
                </>
              )}
            </div>

            <div className='flex items-center justify-between'>
              <div className='flex items-center gap-2'>
                <div className='relative h-5 w-5 overflow-hidden rounded-full border border-neutral-200 dark:border-neutral-700'>
                  <Image
                    src='/images/pongpf.png'
                    alt='Roth Samnang Visothipong'
                    fill
                    className='object-cover'
                  />
                </div>
                <span className='text-xs font-medium text-neutral-700 dark:text-neutral-300'>
                  Roth Visothipong
                </span>
              </div>

              <span className='inline-flex items-center gap-1 text-xs font-semibold text-sky-600 transition-transform group-hover:translate-x-0.5 dark:text-sky-400'>
                Read
                <MoreIcon size={14} />
              </span>
            </div>
          </div>
        </div>
      </Card>
    </Link>
  );
};

export default BlogCardNew;
