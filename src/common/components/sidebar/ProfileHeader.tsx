import clsx from 'clsx';
import Link from 'next/link';
import { MdVerified as VerifiedIcon } from 'react-icons/md';

import Image from '../elements/Image';

interface ProfileHeaderProps {
  expandMenu: boolean;
  imageSize: number;
  isScrolled?: boolean;
}

const ProfileHeader = ({ isScrolled }: ProfileHeaderProps) => {
  return (
    <div className='flex min-w-0 flex-1 items-center gap-2.5 md:w-full md:flex-col md:items-start md:gap-1 md:px-2'>
      <Link
        href='/'
        className={clsx(
          'relative flex-shrink-0 overflow-hidden rounded-full border border-neutral-200 dark:border-neutral-700 md:rounded-xl',
          isScrolled
            ? 'h-9 w-9 sm:h-10 sm:w-10 md:h-14 md:w-14'
            : 'h-9 w-9 sm:h-10 sm:w-10 md:h-[130px] md:w-[130px] lg:h-[150px] lg:w-[150px] xl:h-[170px] xl:w-[170px]',
        )}
      >
        <Image
          src='/images/pongpf.png'
          alt='Roth Samnang Visothipong'
          fill
          className='object-cover transition-transform duration-300 md:hover:scale-105'
          priority
          sizes='(max-width: 768px) 40px, (max-width: 1024px) 130px, 170px'
        />
      </Link>

      <div className='min-w-0 flex-1 md:mt-2'>
        <div className='flex items-center gap-1.5'>
          <Link href='/' className='min-w-0'>
            <h2 className='truncate text-sm font-semibold text-neutral-900 dark:text-neutral-100 sm:text-base md:text-lg xl:text-xl'>
              Roth Visothipong
            </h2>
          </Link>
          <VerifiedIcon
            size={15}
            className='flex-shrink-0 text-blue-500 dark:text-blue-400'
          />
        </div>
        <div className='truncate text-[11px] text-neutral-500 dark:text-neutral-400 sm:text-xs md:mt-0.5 md:text-sm'>
          @pong7772
        </div>
      </div>
    </div>
  );
};

export default ProfileHeader;
