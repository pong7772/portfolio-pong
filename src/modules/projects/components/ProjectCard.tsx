import Link from 'next/link';
import { AiFillPushpin as PinIcon } from 'react-icons/ai';
import { HiOutlineArrowSmRight as ViewIcon } from 'react-icons/hi';

import Card from '@/common/components/elements/Card';
import Image from '@/common/components/elements/Image';
import Tooltip from '@/common/components/elements/Tooltip';
import { STACKS } from '@/common/constant/stacks';
import { ProjectItemProps } from '@/common/types/projects';

const ProjectCard = ({
  title,
  slug,
  description,
  image,
  link_demo,
  stacks,
  is_featured,
}: ProjectItemProps) => {
  let demoHostname = '';
  if (link_demo) {
    try {
      demoHostname = new URL(link_demo).hostname.replace(/^www\./, '');
    } catch {
      demoHostname = '';
    }
  }

  let stacksArray: string[] = [];
  try {
    stacksArray = JSON.parse(stacks);
  } catch {
    stacksArray = stacks ? stacks.split(',').map((s) => s.trim()) : [];
  }

  return (
    <Link href={`/projects/${slug}`} className='block h-full'>
      <Card className='group relative flex h-full cursor-pointer flex-col overflow-hidden rounded-xl border border-neutral-200/80 bg-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-teal-400 hover:shadow-md dark:border-neutral-800 dark:bg-neutral-900/70 dark:hover:border-teal-700/70'>
        {is_featured && (
          <div className='absolute right-0 top-0 z-[2] flex items-center gap-1 rounded-bl-xl rounded-tr-xl bg-lime-300 px-2.5 py-1 text-xs font-semibold text-emerald-950 shadow-sm'>
            <PinIcon size={14} />
            <span>Featured</span>
          </div>
        )}

        <div className='relative aspect-[16/9] w-full overflow-hidden bg-neutral-100 dark:bg-neutral-800'>
          <Image
            src={image}
            fill
            alt={title}
            className='object-cover object-left transition-transform duration-500 group-hover:scale-105'
          />
          <div className='absolute inset-0 flex items-center justify-center gap-1 bg-neutral-950/75 text-sm font-medium text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100'>
            <span>View Case Study</span>
            <ViewIcon size={20} />
          </div>
        </div>

        <div className='flex flex-1 flex-col justify-between space-y-3 p-5'>
          <div className='space-y-2'>
            <h3 className='line-clamp-2 text-base font-semibold leading-snug text-neutral-800 transition-colors group-hover:text-teal-600 dark:text-neutral-100 dark:group-hover:text-teal-400 sm:text-lg'>
              {title}
            </h3>

            {demoHostname && (
              <div>
                <span className='inline-flex items-center gap-1.5 rounded-full bg-teal-50 px-2.5 py-0.5 text-xs font-medium text-teal-700 dark:bg-teal-950/60 dark:text-teal-300'>
                  <span className='h-1.5 w-1.5 rounded-full bg-teal-500' />
                  {demoHostname}
                </span>
              </div>
            )}

            <p className='line-clamp-3 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400'>
              {description}
            </p>
          </div>

          <div className='flex flex-wrap items-center gap-2.5 border-t border-neutral-100 pt-3.5 dark:border-neutral-800/80'>
            {stacksArray?.map((stack: string, index: number) => (
              <div key={index}>
                <Tooltip title={stack}>
                  {STACKS[stack] || (
                    <span className='rounded bg-neutral-100 px-2 py-0.5 text-[11px] font-medium text-neutral-600 dark:bg-neutral-800 dark:text-neutral-300'>
                      {stack}
                    </span>
                  )}
                </Tooltip>
              </div>
            ))}
          </div>
        </div>
      </Card>
    </Link>
  );
};

export default ProjectCard;
