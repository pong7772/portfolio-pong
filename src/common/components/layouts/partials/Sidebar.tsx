import { useEffect, useState } from 'react';

import { useVisitorCount } from '@/common/hooks/useVisitorCount';

import BackgroundAudioButton from '../../elements/BackgroundAudioButton';
import Breakline from '../../elements/Breakline';
import ThemeSwitcher from '../../elements/ThemeSwitcher';
import Navigation from '../../sidebar/Navigation';
import Profile from '../../sidebar/Profile';

const Sidebar = () => {
  const visitors = useVisitorCount();
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop =
        window.pageYOffset || document.documentElement.scrollTop;
      setIsScrolled(scrollTop > 0);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <div
      id='sidebar'
      className='sticky top-0 z-30 flex flex-col transition-all duration-300 md:space-y-4 md:py-4 lg:space-y-5 lg:py-5 xl:space-y-6 xl:py-6'
    >
      <Profile isScrolled={isScrolled} />

      <div className='hidden space-y-3 md:block'>
        <Navigation />
        <Breakline className='mx-1' />
        <div className='space-y-2.5 px-1'>
          <div className='px-3'>
            <span className='text-xs font-medium text-neutral-600 dark:text-neutral-400'>
              Theme
            </span>
          </div>
          <ThemeSwitcher />
          <div className='px-3 pt-2'>
            <div className='mb-1.5 text-xs text-neutral-600 dark:text-neutral-400'>
              Visitors
            </div>
            <div className='flex items-center justify-between gap-2'>
              <div className='rounded-md border border-neutral-200 bg-neutral-50 px-2.5 py-1 text-xs font-semibold text-neutral-700 shadow-sm transition-colors dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-300'>
                {visitors.toLocaleString()}
              </div>
              <BackgroundAudioButton />
            </div>
          </div>
          <Breakline className='mx-1' />
          <div className='px-3 pt-2'>
            <p className='text-[10px] leading-relaxed text-neutral-500'>
              © {new Date().getFullYear()} Copyright
            </p>
            <p className='mt-1 text-[10px] leading-relaxed text-neutral-500'>
              Built by{' '}
              <span className='font-medium text-neutral-700 dark:text-neutral-300'>
                Visothipong
              </span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
