import { HiMenu, HiX } from 'react-icons/hi';

interface MobileMenuButtonProps {
  expandMenu: boolean;
  setExpandMenu: (expand: boolean) => void;
}

const MobileMenuButton = ({
  expandMenu,
  setExpandMenu,
}: MobileMenuButtonProps) => {
  return (
    <button
      type='button'
      onClick={() => setExpandMenu(!expandMenu)}
      aria-label={expandMenu ? 'Close navigation menu' : 'Open navigation menu'}
      aria-expanded={expandMenu}
      className='flex h-9 w-9 items-center justify-center rounded-lg border border-neutral-200 bg-neutral-50 text-neutral-800 transition hover:bg-neutral-100 active:scale-95 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-100 dark:hover:bg-neutral-800 md:hidden'
    >
      {expandMenu ? <HiX size={20} /> : <HiMenu size={20} />}
    </button>
  );
};

export default MobileMenuButton;
