import clsx from 'clsx';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { useContext, useState } from 'react';
import { BsArrowRightShort as ExternalLinkIcon } from 'react-icons/bs';

import { MenuContext } from '@/common/context/MenuContext';
import { MenuItemProps } from '@/common/types/menu';

const MenuItem = ({
  title,
  href,
  icon,
  onClick,
  className = '',
  children,
  hideIcon = false,
}: MenuItemProps) => {
  const { hideNavbar } = useContext(MenuContext);
  const [isHovered, setIsHovered] = useState(false);
  const isExternalUrl = href?.includes('http');
  const isHashLink = href === '#';
  const router = useRouter();

  const isActiveRoute =
    href === '/'
      ? router.pathname === '/'
      : Boolean(href && href !== '#' && router.pathname.startsWith(href));

  const activeClasses = clsx(
    'group flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-sm transition-all duration-200 active:scale-[0.99] md:py-2',
    isActiveRoute
      ? 'bg-neutral-200/90 font-semibold text-neutral-900 dark:bg-neutral-800 dark:!text-neutral-100'
      : 'text-neutral-700 hover:bg-neutral-100 hover:text-neutral-900 active:bg-neutral-200 dark:text-neutral-400 dark:hover:bg-neutral-800/60 dark:hover:!text-neutral-200',
  );

  const handleClick = () => {
    hideNavbar();
    if (onClick) onClick();
  };

  const itemComponent = () => (
    <div
      className={`${activeClasses} ${className}`}
      onClick={handleClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {!hideIcon && (
        <div
          className={clsx(
            'flex-shrink-0 transition-transform duration-300 group-hover:-rotate-12',
            isActiveRoute && 'text-neutral-900 dark:text-neutral-100',
          )}
        >
          {icon}
        </div>
      )}
      <div className='flex-grow truncate'>{title}</div>
      {children && <>{children}</>}
      {isActiveRoute && (
        <ExternalLinkIcon
          size={18}
          className='ml-1 flex-shrink-0 text-neutral-500'
        />
      )}
      {isExternalUrl && isHovered && (
        <ExternalLinkIcon
          size={18}
          className='-rotate-45 text-neutral-500 lg:transition-all lg:duration-300'
        />
      )}
    </div>
  );

  return isHashLink ? (
    <div className='cursor-pointer'>{itemComponent()}</div>
  ) : (
    <Link
      href={href}
      target={isExternalUrl ? '_blank' : undefined}
      onClick={handleClick}
    >
      {itemComponent()}
    </Link>
  );
};

export default MenuItem;
