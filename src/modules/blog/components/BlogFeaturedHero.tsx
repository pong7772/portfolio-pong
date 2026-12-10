import clsx from 'clsx';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import {
  BiChevronLeft as PrevIcon,
  BiChevronRight as NextIcon,
  BiStar as StarIcon,
} from 'react-icons/bi';
import { BsArrowRight as ReadIcon } from 'react-icons/bs';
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
import { BlogFeaturedProps } from '@/common/types/blog';

const BlogFeaturedHero = ({ data }: BlogFeaturedProps) => {
  const [currentFeaturedIndex, setCurrentFeaturedIndex] = useState<number>(0);

  const featuredData = (data || []).slice(0, 4);
  const currentFeatured = featuredData[currentFeaturedIndex] || featuredData[0];
  const defaultImage = '/images/placeholder.png';

  const nextFeatured = () => {
    setCurrentFeaturedIndex((prevIndex) =>
      prevIndex === featuredData.length - 1 ? 0 : prevIndex + 1,
    );
  };

  const prevFeatured = () => {
    setCurrentFeaturedIndex((prevIndex) =>
      prevIndex === 0 ? featuredData.length - 1 : prevIndex - 1,
    );
  };

  useEffect(() => {
    if (featuredData.length <= 1) return undefined;
    const intervalId = setInterval(() => {
      setCurrentFeaturedIndex((prevIndex) =>
        prevIndex === featuredData.length - 1 ? 0 : prevIndex + 1,
      );
    }, 6500);

    return () => clearInterval(intervalId);
  }, [featuredData.length]);

  if (!featuredData.length || !currentFeatured) {
    return null;
  }

  const readingTime =
    calculateReadingTime(currentFeatured?.content?.rendered) || 3;
  const tags = currentFeatured?.tags_list?.slice(0, 3) || [];

  return (
    <Card className='overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-sm dark:border-neutral-800 dark:bg-neutral-900'>
      {/* Overlap-Proof Side-by-Side Split Hero */}
      <div className='grid grid-cols-1 lg:grid-cols-12'>
        {/* Left: Clean Unobstructed Visual Cover */}
        <Link
          href={`/blog/${currentFeatured?.slug}`}
          className='group relative block aspect-[16/9] w-full overflow-hidden bg-neutral-100 dark:bg-neutral-800 lg:col-span-6 lg:aspect-auto lg:min-h-[320px]'
        >
          <Image
            src={currentFeatured?.featured_image_url || defaultImage}
            alt={currentFeatured?.title?.rendered || 'Featured article'}
            fill
            className='object-cover transition-transform duration-700 group-hover:scale-105'
            priority
          />
        </Link>

        {/* Right: Dedicated Editorial Content Panel (Zero text over image) */}
        <div className='flex flex-col justify-between p-5 sm:p-7 lg:col-span-6 lg:p-8'>
          <div className='space-y-3.5'>
            <div className='flex flex-wrap items-center justify-between gap-2'>
              <div className='flex flex-wrap items-center gap-2'>
                <span className='inline-flex items-center gap-1 rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-900 dark:bg-amber-400/20 dark:text-amber-300'>
                  <StarIcon size={14} />
                  Featured
                </span>
                {tags.map((tag) => (
                  <span
                    key={tag.term_id}
                    className='rounded-full bg-neutral-100 px-2.5 py-1 text-xs font-medium text-neutral-700 dark:bg-neutral-800 dark:text-neutral-300'
                  >
                    #{tag.name}
                  </span>
                ))}
              </div>

              {featuredData.length > 1 && (
                <div className='flex items-center gap-1.5'>
                  <button
                    type='button'
                    onClick={prevFeatured}
                    className='flex h-8 w-8 items-center justify-center rounded-lg border border-neutral-200 bg-white text-neutral-700 transition hover:border-neutral-300 hover:bg-neutral-100 dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-200 dark:hover:bg-neutral-700'
                    aria-label='Previous featured post'
                  >
                    <PrevIcon size={20} />
                  </button>
                  <button
                    type='button'
                    onClick={nextFeatured}
                    className='flex h-8 w-8 items-center justify-center rounded-lg border border-neutral-200 bg-white text-neutral-700 transition hover:border-neutral-300 hover:bg-neutral-100 dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-200 dark:hover:bg-neutral-700'
                    aria-label='Next featured post'
                  >
                    <NextIcon size={20} />
                  </button>
                </div>
              )}
            </div>

            <Link href={`/blog/${currentFeatured?.slug}`} className='block'>
              <h2 className='line-clamp-3 text-xl font-bold leading-snug tracking-tight text-neutral-900 transition-colors hover:text-sky-600 dark:text-neutral-50 dark:hover:text-sky-400 sm:text-2xl'>
                {currentFeatured?.title?.rendered}
              </h2>
            </Link>

            {currentFeatured?.excerpt?.rendered && (
              <p className='line-clamp-3 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400'>
                {formatExcerpt(currentFeatured.excerpt.rendered)}
              </p>
            )}
          </div>

          <div className='mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-neutral-200/80 pt-4 dark:border-neutral-800'>
            <div className='flex flex-wrap items-center gap-3.5 text-xs text-neutral-500 dark:text-neutral-400'>
              <span className='flex items-center gap-1.5'>
                <DateIcon size={15} />
                {formatDate(currentFeatured?.date)}
              </span>
              <span className='flex items-center gap-1.5'>
                <ClockIcon size={15} />
                {readingTime} min read
              </span>
              <span className='flex items-center gap-1.5'>
                <ViewIcon size={14} />
                {(
                  currentFeatured?.total_views_count ?? 0
                ).toLocaleString()}{' '}
                views
              </span>
            </div>

            <Link
              href={`/blog/${currentFeatured?.slug}`}
              className='inline-flex items-center gap-1.5 rounded-lg bg-neutral-900 px-4 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-sky-600 dark:bg-white dark:text-neutral-900 dark:hover:bg-sky-300'
            >
              <span>Read Article</span>
              <ReadIcon size={14} />
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom Featured Story Selector Strip */}
      {featuredData.length > 1 && (
        <div className='grid grid-cols-2 divide-x divide-y divide-neutral-200/80 border-t border-neutral-200/80 bg-neutral-50/80 dark:divide-neutral-800 dark:border-neutral-800 dark:bg-neutral-900/60 sm:grid-cols-4 sm:divide-y-0'>
          {featuredData.map((item, index) => {
            const isActive = index === currentFeaturedIndex;
            return (
              <button
                key={item.id}
                type='button'
                onClick={() => setCurrentFeaturedIndex(index)}
                className={clsx(
                  'flex items-center gap-3 p-3.5 text-left transition-colors',
                  isActive
                    ? 'dark:bg-sky-950/35 bg-sky-50/90'
                    : 'hover:bg-neutral-100/80 dark:hover:bg-neutral-800/50',
                )}
              >
                <div
                  className={clsx(
                    'relative h-10 w-14 flex-shrink-0 overflow-hidden rounded-md border',
                    isActive
                      ? 'border-sky-500 ring-2 ring-sky-500/30'
                      : 'border-neutral-200 dark:border-neutral-700',
                  )}
                >
                  <Image
                    src={item.featured_image_url || defaultImage}
                    alt={item?.title?.rendered}
                    fill
                    className='object-cover'
                  />
                </div>
                <p
                  className={clsx(
                    'line-clamp-2 text-xs font-medium leading-snug',
                    isActive
                      ? 'font-semibold text-sky-700 dark:text-sky-300'
                      : 'text-neutral-700 dark:text-neutral-300',
                  )}
                >
                  {item?.title?.rendered}
                </p>
              </button>
            );
          })}
        </div>
      )}
    </Card>
  );
};

export default BlogFeaturedHero;
