import Link from 'next/link';
import { AiFillFire as NewIcon } from 'react-icons/ai';
import { BiLabel as LevelIcon } from 'react-icons/bi';
import { HiOutlineArrowSmRight as ViewIcon } from 'react-icons/hi';
import { MdLibraryBooks as LessonIcon } from 'react-icons/md';
import useSWR from 'swr';

import Card from '@/common/components/elements/Card';
import Image from '@/common/components/elements/Image';
import { ContentProps } from '@/common/types/learn';
import { fetcher } from '@/services/fetcher';

const LearnCard = ({
  title,
  slug,
  description,
  image,
  is_new,
  level,
}: ContentProps) => {
  const { data } = useSWR(`/api/learn?slug=${slug}`, fetcher);

  const lessonCount = data?.count ?? 0;

  return (
    <Link href={`/learn/${slug}`} className='block h-full'>
      <Card className='group relative flex h-full cursor-pointer flex-col overflow-hidden rounded-xl border border-neutral-200/80 bg-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-sky-400 hover:shadow-md dark:border-neutral-800 dark:bg-neutral-900/70 dark:hover:border-sky-700/70'>
        {is_new && (
          <div className='absolute right-0 top-0 z-[2] flex items-center gap-1 rounded-bl-xl rounded-tr-xl bg-amber-300 px-2.5 py-1 text-xs font-semibold text-neutral-950 shadow-sm'>
            <NewIcon size={14} />
            <span>New Course</span>
          </div>
        )}

        <div className='relative aspect-[16/9] w-full overflow-hidden bg-neutral-100 dark:bg-neutral-800'>
          <Image
            src={image}
            fill
            alt={title}
            className='object-cover transition-transform duration-500 group-hover:scale-105'
          />
          <div className='absolute inset-0 flex items-center justify-center gap-1 bg-neutral-950/75 text-sm font-medium text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100'>
            <span>Start Learning</span>
            <ViewIcon size={20} />
          </div>
        </div>

        <div className='flex flex-1 flex-col justify-between space-y-4 p-5'>
          <div className='space-y-2'>
            <h3 className='text-base font-semibold leading-snug text-neutral-800 transition-colors group-hover:text-sky-600 dark:text-neutral-100 dark:group-hover:text-sky-400 sm:text-lg'>
              {title}
            </h3>
            <p className='line-clamp-2 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400'>
              {description}
            </p>
          </div>

          <div className='flex items-center justify-between border-t border-neutral-100 pt-3.5 text-xs text-neutral-600 dark:border-neutral-800/80 dark:text-neutral-400'>
            <span className='flex items-center gap-1.5 font-medium'>
              <LessonIcon
                size={15}
                className='text-sky-600 dark:text-sky-400'
              />
              {`${lessonCount} ${Number(lessonCount) === 1 ? 'Lesson' : 'Lessons'}`}
            </span>
            <span className='inline-flex items-center gap-1 rounded-full bg-neutral-100 px-2.5 py-0.5 font-medium text-neutral-700 dark:bg-neutral-800 dark:text-neutral-300'>
              <LevelIcon size={14} />
              {level}
            </span>
          </div>
        </div>
      </Card>
    </Link>
  );
};

export default LearnCard;
