import clsx from 'clsx';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import {
  BiChevronLeft as PrevIcon,
  BiChevronRight as NextIcon,
  BiStar as StarIcon,
} from 'react-icons/bi';
import { BsArrowUpRight as ReadIcon } from 'react-icons/bs';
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
    calculateReadingTime(currentFeatured?.content?.rendered) ?? 3;
  const tags = currentFeatured?.tags_list?.slice(0, 3) || [];

  return (
    <Card className='overflow-hidden rounded-2xl border border-neutral-200/80 shadow-md dark:border-neutral-800'>
      <div className='grid grid-cols-1 lg:grid-cols-12'>
        {/* Main Hero Visual & Overlay */}
        <div className='group relative min-h-[300px] overflow-hidden sm:min-h-[360px] lg:col-span-8 lg:min-h-[410px]'>
          <Image
            src={currentFeatured?.featured_image_url || defaultImage}
            alt={currentFeatured?.title?.rendered || 'Featured article'}
            fill
            className='object-cover transition-transform duration-700 group-hover:scale-105'
            priority
          />
          <div className='absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/75 to-neutral-900/25' />

          <div className='relative z-10 flex h-full flex-col justify-between p-5 sm:p-7 lg:p-8'>
            <div className='flex flex-wrap items-center justify-between gap-2'>
              <div className='flex flex-wrap items-center gap-2'>
                <span className='inline-flex items-center gap-1.5 rounded-full bg-amber-300/95 px-3 py-1 text-xs font-semibold text-neutral-950 shadow-sm'>
                  <StarIcon size={14} />
                  Featured Story
                </span>
                {tags.map((tag) => (
                  <span
                    key={tag.term_id}
                    className='rounded-full border border-white/20 bg-white/10 px-2.5 py-1 text-xs font-medium text-white/90 backdrop-blur-md'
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
                    className='flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-black/40 text-white backdrop-blur-md transition hover:bg-white hover:text-neutral-900'
                    aria-label='Previous featured post'
                  >
                    <PrevIcon size={20} />
                  </button>
                  <button
                    type='button'
                    onClick={nextFeatured}
                    className='flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-black/40 text-white backdrop-blur-md transition hover:bg-white hover:text-neutral-900'
                    aria-label='Next featured post'
                  >
                    <NextIcon size={20} />
                  </button>
                </div>
              )}
            </div>

            <div className='mt-8 space-y-3 text-white'>
              <Link href={`/blog/${currentFeatured?.slug}`}>
                <h2 className='line-clamp-2 cursor-pointer text-xl font-bold leading-snug tracking-tight transition-colors hover:text-sky-300 sm:text-2xl lg:text-[26px]'>
                  {currentFeatured?.title?.rendered}
                </h2>
              </Link>

              {currentFeatured?.excerpt?.rendered && (
                <p className='line-clamp-2 max-w-2xl text-xs leading-relaxed text-neutral-200/90 sm:text-sm'>
                  {formatExcerpt(currentFeatured.excerpt.rendered)}
                </p>
              )}

              <div className='flex flex-wrap items-center justify-between gap-3 pt-2'>
                <div className='flex flex-wrap items-center gap-4 text-xs text-neutral-300'>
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
                  className='inline-flex items-center gap-1.5 rounded-lg bg-white px-3.5 py-1.5 text-xs font-semibold text-neutral-900 shadow-sm transition hover:bg-sky-100'
                >
                  <span>Read Article</span>
                  <ReadIcon size={13} />
                </Link>
              </div>

              {/* Mobile dot indicators */}
              {featuredData.length > 1 && (
                <div className='flex items-center gap-1.5 pt-1 lg:hidden'>
                  {featuredData.map((item, idx) => (
                    <button
                      key={item.id}
                      type='button'
                      onClick={() => setCurrentFeaturedIndex(idx)}
                      aria-label={`Select featured article ${idx + 1}`}
                      className={clsx(
                        'h-1.5 rounded-full transition-all',
                        idx === currentFeaturedIndex
                          ? 'w-6 bg-sky-400'
                          : 'w-2 bg-white/40 hover:bg-white/70',
                      )}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Desktop Side Selector List */}
        <div className='hidden flex-col justify-between divide-y divide-neutral-200/80 border-l border-neutral-200/80 bg-neutral-50/70 dark:divide-neutral-800 dark:border-neutral-800 dark:bg-neutral-900/60 lg:col-span-4 lg:flex'>
          {featuredData.map((item, index) => {
            const isActive = index === currentFeaturedIndex;
            const itemReadTime =
              calculateReadingTime(item?.content?.rendered) ?? 3;
            return (
              <button
                key={item.id}
                type='button'
                onClick={() => setCurrentFeaturedIndex(index)}
                className={clsx(
                  'flex flex-1 items-center gap-3.5 p-4 text-left transition-colors',
                  isActive
                    ? 'bg-sky-50/90 dark:bg-sky-950/30'
                    : 'hover:bg-neutral-100/80 dark:hover:bg-neutral-800/50',
                )}
              >
                <div
                  className={clsx(
                    'relative h-14 w-20 flex-shrink-0 overflow-hidden rounded-lg border transition-all',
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
                <div className='min-w-0 flex-1 space-y-1'>
                  <p
                    className={clsx(
                      'line-clamp-2 text-xs font-semibold leading-snug',
                      isActive
                        ? 'text-sky-700 dark:text-sky-300'
                        : 'text-neutral-800 dark:text-neutral-200',
                    )}
                  >
                    {item?.title?.rendered}
                  </p>
                  <div className='flex items-center gap-2 text-[11px] text-neutral-500 dark:text-neutral-400'>
                    <span>{formatDate(item?.date)}</span>
                    <span>•</span>
                    <span>{itemReadTime} min</span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </Card>
  );
};

export default BlogFeaturedHero;
