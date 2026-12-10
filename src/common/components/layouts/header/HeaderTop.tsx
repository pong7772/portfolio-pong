import clsx from 'clsx';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { useContext } from 'react';
import { BiCommand as CommandIcon } from 'react-icons/bi';
import { MdVerified as VerifiedIcon } from 'react-icons/md';

import { MENU_ITEMS } from '@/common/constant/menu';
import { CommandPaletteContext } from '@/common/context/CommandPaletteContext';
import { useVisitorCount } from '@/common/hooks/useVisitorCount';

import BackgroundAudioButton from '../../elements/BackgroundAudioButton';
import Image from '../../elements/Image';
import ThemeToggleButton from '../../elements/ThemeToggleButton';
import Tooltip from '../../elements/Tooltip';
import Profile from '../../sidebar/Profile';

const HeaderTop = () => {
  const { setIsOpen } = useContext(CommandPaletteContext);
  const router = useRouter();
  const visitors = useVisitorCount();

  const menus = MENU_ITEMS.filter((item) => item.isShow);

  return (
    <header>
      <div className='mx-4 hidden items-center justify-between gap-4 border-b border-neutral-200/70 py-5 dark:border-neutral-800/80 sm:mx-6 md:flex lg:mx-8'>
        <Link href='/' className='group flex flex-shrink-0 items-center gap-3'>
          <div className='relative h-11 w-11 overflow-hidden rounded-full border-2 border-neutral-300 transition-transform duration-300 group-hover:scale-105 dark:border-neutral-700'>
            <Image
              src='/images/pongpf.png'
              alt='Roth Samnang Visothipong'
              fill
              className='object-cover'
              priority
            />
          </div>
          <div className='flex flex-col'>
            <div className='flex items-center gap-1.5'>
              <span className='text-base font-semibold text-neutral-900 dark:text-neutral-100'>
                Roth Visothipong
              </span>
              <Tooltip title='Verified'>
                <VerifiedIcon size={16} className='text-blue-500' />
              </Tooltip>
            </div>
            <span className='hidden text-xs text-neutral-500 dark:text-neutral-400 xl:inline'>
              Software Engineer &amp; Education Specialist
            </span>
          </div>
        </Link>

        <nav
          aria-label='Primary navigation'
          className='flex flex-wrap items-center justify-center gap-1 lg:gap-1.5'
        >
          {menus.map((menu) => {
            const isActive =
              menu.href === '/'
                ? router.pathname === '/'
                : router.pathname.startsWith(menu.href);
            return (
              <Link
                key={menu.href}
                href={menu.href}
                className={clsx(
                  'rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors lg:px-3 lg:text-sm',
                  isActive
                    ? 'bg-neutral-900 text-white dark:bg-neutral-100 dark:text-neutral-900'
                    : 'text-neutral-600 hover:bg-neutral-100 hover:text-neutral-900 dark:text-neutral-400 dark:hover:bg-neutral-800/70 dark:hover:text-neutral-100',
                )}
              >
                {menu.title}
              </Link>
            );
          })}
        </nav>

        <div className='flex flex-shrink-0 items-center gap-2.5'>
          <div
            title='Unique visitor sessions'
            className='hidden items-center gap-1 rounded-lg border border-neutral-200 bg-neutral-50 px-2.5 py-1.5 text-xs font-medium text-neutral-600 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-300 lg:flex'
          >
            <span>Visitors:</span>
            <span className='font-semibold text-neutral-900 dark:text-neutral-100'>
              {visitors.toLocaleString()}
            </span>
          </div>
          <button
            type='button'
            onClick={() => setIsOpen(true)}
            aria-label='Open command palette'
            className='flex items-center gap-1 rounded-lg border border-neutral-200 bg-neutral-50 px-2.5 py-1.5 text-xs text-neutral-600 transition hover:border-neutral-300 hover:text-neutral-900 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-300 dark:hover:border-neutral-700'
          >
            <CommandIcon size={15} />
            <span className='hidden lg:inline'>⌘K</span>
          </button>
          <ThemeToggleButton />
          <BackgroundAudioButton />
        </div>
      </div>

      <div className='block md:hidden'>
        <Profile />
      </div>
    </header>
  );
};

export default HeaderTop;
