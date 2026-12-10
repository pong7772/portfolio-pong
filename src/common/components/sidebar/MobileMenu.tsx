import { motion } from 'framer-motion';
import { FC } from 'react';

import Navigation from './Navigation';

interface MobileMenuProps {
  visitors?: number;
}

const MobileMenu: FC<MobileMenuProps> = ({ visitors = 0 }) => {
  return (
    <motion.div
      className='flex max-h-[calc(100dvh-96px)] flex-col overflow-y-auto overflow-x-hidden pb-2'
      initial={{ opacity: 0, y: -6 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -6 }}
      transition={{ duration: 0.2, ease: 'easeOut' }}
    >
      <Navigation />

      <div className='mt-3 flex items-center justify-between rounded-xl border border-neutral-200/80 bg-neutral-50 px-3.5 py-2.5 text-xs dark:border-neutral-800 dark:bg-neutral-900'>
        <span className='font-medium text-neutral-500 dark:text-neutral-400'>
          Visitor Sessions
        </span>
        <span className='font-semibold text-neutral-900 dark:text-neutral-100'>
          {visitors.toLocaleString()}
        </span>
      </div>
    </motion.div>
  );
};

export default MobileMenu;
