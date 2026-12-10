import { motion } from 'framer-motion';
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
import { PPDPostItemProps } from '@/common/types/ppd';

interface PPDCardProps extends PPDPostItemProps {
  isExcerpt?: boolean;
}

const PPDCard = ({
  title,
  thumbnail_url,
  featured_image_url,
  date,
  slug,
  content,
  excerpt,
  total_views_count = 0,
  tags_list,
  isExcerpt = true,
}: PPDCardProps) => {
  const readingTimeMinutes = calculateReadingTime(content?.rendered) || 3;
  const tagList = tags_list || [];
  const coverImage =
    thumbnail_url || featured_image_url || '/images/placeholder.png';

  return (
    <Link
      href={`/pxl/personal-professional-development/${slug}`}
      className='block h-full w-full'
    >
      <Card className='group flex h-full flex-col overflow-hidden rounded-xl border border-neutral-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-indigo-400 hover:shadow-md dark:border-neutral-800 dark:bg-neutral-900 dark:hover:border-indigo-700'>
        {/* Clean Unobstructed Thumbnail (zero overlaid text or pills) */}
        <div className='relative aspect-[16/9] w-full overflow-hidden bg-neutral-100 dark:bg-neutral-800'>
          <Image
            src={coverImage}
            alt={
              title?.rendered || 'PPD Reflection by Roth Samnang Visothipong'
            }
            fill
            className='object-cover transition-transform duration-500 group-hover:scale-105'
          />
        </div>

        {/* Content Section */}
        <div className='flex flex-1 flex-col p-5'>
          {tagList.length > 0 && (
            <div className='mb-2.5 flex flex-wrap gap-1.5'>
              {tagList.slice(0, 2).map((tag) => (
                <span
                  key={tag?.term_id}
                  className='rounded-full bg-indigo-50 px-2.5 py-0.5 text-[11px] font-semibold text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300'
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

          {/* Title */}
          <h3 className='mb-2.5 line-clamp-2 text-base font-semibold leading-snug text-neutral-900 transition-colors group-hover:text-indigo-600 dark:text-neutral-100 dark:group-hover:text-indigo-400 sm:text-lg'>
            {title?.rendered}
          </h3>

          {/* Excerpt */}
          <div className='mb-4 min-h-[2.5rem]'>
            {isExcerpt && excerpt?.rendered && (
              <p className='line-clamp-2 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400'>
                {formatExcerpt(excerpt.rendered)}
              </p>
            )}
          </div>

          {/* Metadata */}
          <div className='mt-auto flex items-center justify-between border-t border-neutral-100 pt-3.5 dark:border-neutral-800'>
            <div className='flex items-center gap-3 text-xs text-neutral-500 dark:text-neutral-400'>
              <div className='flex items-center gap-1'>
                <DateIcon size={14} />
                <span>{formatDate(date)}</span>
              </div>
              <div className='flex items-center gap-1'>
                <ClockIcon size={14} />
                <span>{readingTimeMinutes} min</span>
              </div>
              {total_views_count > 0 && (
                <div className='flex items-center gap-1'>
                  <ViewIcon size={13} />
                  <span>{total_views_count.toLocaleString()}</span>
                </div>
              )}
            </div>

            <motion.div
              className='flex items-center gap-1 text-xs font-semibold text-indigo-600 dark:text-indigo-400'
              whileHover={{ x: 3 }}
              transition={{ type: 'spring', stiffness: 400, damping: 17 }}
            >
              <span>Read</span>
              <MoreIcon size={14} />
            </motion.div>
          </div>
        </div>
      </Card>
    </Link>
  );
};

export default PPDCard;
