import clsx from 'clsx';
import Router from 'next/router';
import { signOut, useSession } from 'next-auth/react';
import { BiMinus as MinimizeIcon } from 'react-icons/bi';
import { HiOutlineLogout as SignOutIcon, HiSparkles } from 'react-icons/hi';
import { LuMaximize2 as MaximizeIcon } from 'react-icons/lu';
import { MdClose as CloseIcon } from 'react-icons/md';
import { PiChatCircleDotsBold as GuestbookIcon } from 'react-icons/pi';

import useChatStore from '@/common/stores/useChatStore';

interface ChatWidgetHeaderProps {
  activeTab: 'ai' | 'guestbook';
  onTabChange: (tab: 'ai' | 'guestbook') => void;
}

const ChatWidgetHeader = ({
  activeTab,
  onTabChange,
}: ChatWidgetHeaderProps) => {
  const { data: session } = useSession();
  const { toggleChat } = useChatStore();

  const handleMaximize = () => {
    toggleChat();
    Router.push(activeTab === 'ai' ? '/assistant' : '/guestbook');
  };

  return (
    <div className='flex items-center justify-between border-b border-neutral-200 bg-neutral-50/90 px-4 py-3 dark:border-neutral-800 dark:bg-neutral-900'>
      <div className='flex items-center gap-3'>
        <div className='flex gap-1.5'>
          <button
            type='button'
            onClick={toggleChat}
            aria-label='Close chat widget'
            className='group flex h-3.5 w-3.5 items-center justify-center rounded-full bg-red-500 text-black'
          >
            <CloseIcon size={11} className='hidden group-hover:flex' />
          </button>
          <button
            type='button'
            onClick={toggleChat}
            aria-label='Minimize chat widget'
            className='group flex h-3.5 w-3.5 items-center justify-center rounded-full bg-amber-400 text-black'
          >
            <MinimizeIcon size={11} className='hidden group-hover:flex' />
          </button>
          <button
            type='button'
            onClick={handleMaximize}
            aria-label='Open full page'
            className='group flex h-3.5 w-3.5 items-center justify-center rounded-full bg-emerald-500 text-black'
          >
            <MaximizeIcon
              size={9}
              className='hidden rotate-90 group-hover:flex'
            />
          </button>
        </div>

        {/* Mode Switcher Pills */}
        <div className='flex items-center rounded-lg bg-neutral-200/70 p-0.5 dark:bg-neutral-800'>
          <button
            type='button'
            onClick={() => onTabChange('ai')}
            className={clsx(
              'inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-xs font-semibold transition',
              activeTab === 'ai'
                ? 'bg-white text-indigo-600 shadow-sm dark:bg-neutral-900 dark:text-indigo-400'
                : 'text-neutral-600 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-200',
            )}
          >
            <HiSparkles className='h-3.5 w-3.5' />
            <span>Pong AI</span>
          </button>
          <button
            type='button'
            onClick={() => onTabChange('guestbook')}
            className={clsx(
              'inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-xs font-semibold transition',
              activeTab === 'guestbook'
                ? 'bg-white text-neutral-900 shadow-sm dark:bg-neutral-900 dark:text-neutral-100'
                : 'text-neutral-600 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-200',
            )}
          >
            <GuestbookIcon className='h-3.5 w-3.5' />
            <span>Guestbook</span>
          </button>
        </div>
      </div>

      {activeTab === 'guestbook' && session ? (
        <SignOutIcon
          onClick={() => signOut()}
          size={20}
          className='cursor-pointer text-red-400'
        />
      ) : (
        <button
          type='button'
          onClick={handleMaximize}
          className='text-[11px] font-semibold text-indigo-600 hover:underline dark:text-indigo-400'
        >
          Full view ↗
        </button>
      )}
    </div>
  );
};

export default ChatWidgetHeader;
