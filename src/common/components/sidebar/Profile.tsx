import clsx from 'clsx';
import { AnimatePresence, motion } from 'framer-motion';
import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';

import { MenuContext } from '@/common/context/MenuContext';
import { useVisitorCount } from '@/common/hooks/useVisitorCount';

import MobileMenu from './MobileMenu';
import MobileMenuButton from './MobileMenuButton';
import ProfileHeader from './ProfileHeader';
import BackgroundAudioButton from '../elements/BackgroundAudioButton';
import ThemeToggleButton from '../elements/ThemeToggleButton';

interface ProfileProps {
  isScrolled?: boolean;
}

const Profile = ({ isScrolled = false }: ProfileProps) => {
  const router = useRouter();
  const visitors = useVisitorCount();
  const [expandMenu, setExpandMenu] = useState<boolean>(false);

  const hideNavbar = () => {
    setExpandMenu(false);
  };

  // Close mobile menu automatically on route transition
  useEffect(() => {
    setExpandMenu(false);
  }, [router.asPath]);

  useEffect(() => {
    if (expandMenu) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [expandMenu]);

  return (
    <MenuContext.Provider value={{ hideNavbar }}>
      {/* Mobile Backdrop Overlay */}
      <AnimatePresence>
        {expandMenu && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={hideNavbar}
            className='fixed inset-0 z-30 bg-black/40 backdrop-blur-[2px] md:hidden'
            aria-hidden='true'
          />
        )}
      </AnimatePresence>

      <div
        className={clsx(
          'fixed inset-x-0 top-0 z-40 w-full border-b border-neutral-200/80 bg-white/95 px-3.5 py-2.5 shadow-sm backdrop-blur-md dark:border-neutral-800 dark:bg-neutral-950/95 sm:px-5 md:relative md:inset-auto md:z-10 md:border-none md:!bg-transparent md:p-0 md:shadow-none md:backdrop-blur-none',
        )}
      >
        <div className='flex items-center justify-between gap-2 md:flex-col md:items-start md:space-y-3'>
          <ProfileHeader
            expandMenu={expandMenu}
            imageSize={isScrolled ? 48 : 140}
            isScrolled={isScrolled}
          />

          {/* Mobile Action Controls — always horizontal, clean & aligned */}
          <div className='flex flex-shrink-0 items-center gap-2 md:hidden'>
            <BackgroundAudioButton />
            <ThemeToggleButton />
            <MobileMenuButton
              expandMenu={expandMenu}
              setExpandMenu={setExpandMenu}
            />
          </div>
        </div>

        {/* Mobile Dropdown Drawer */}
        <AnimatePresence>
          {expandMenu && (
            <motion.div
              className='mt-2.5 border-t border-neutral-200/80 pt-3 dark:border-neutral-800 md:hidden'
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.22, ease: 'easeInOut' }}
            >
              <MobileMenu visitors={visitors} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MenuContext.Provider>
  );
};

export default Profile;
