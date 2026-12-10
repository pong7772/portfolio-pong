import { Dialog, Transition } from '@headlessui/react';
import { Fragment, useState } from 'react';

import PongAiChat from '@/modules/assistant/components/PongAiChat';

import Chat from './Chat';
import ChatWidgetHeader from './ChatWidgetHeader';

interface ChatWidgetProps {
  isOpen: boolean;
  toggleChat: () => void;
}

const ChatWidget = ({ isOpen, toggleChat }: ChatWidgetProps) => {
  const [activeTab, setActiveTab] = useState<'ai' | 'guestbook'>('ai');

  return (
    <Transition
      show={isOpen}
      enter='transition duration-150 ease-out'
      enterFrom='transform scale-95 opacity-0'
      enterTo='transform scale-100 opacity-100'
      leave='transition duration-100 ease-in'
      leaveFrom='transform scale-100 opacity-100'
      leaveTo='transform scale-95 opacity-0'
      as={Fragment}
    >
      <Dialog
        as='div'
        className='fixed inset-x-3 bottom-3 z-40 sm:inset-x-auto sm:bottom-14 sm:right-6'
        onClose={toggleChat}
      >
        <Dialog.Panel className='w-full overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-2xl ring-1 ring-black/5 dark:border-neutral-800 dark:bg-neutral-900 sm:w-[410px]'>
          <ChatWidgetHeader activeTab={activeTab} onTabChange={setActiveTab} />
          {activeTab === 'ai' ? (
            <PongAiChat mode='widget' onNavigate={toggleChat} />
          ) : (
            <Chat isWidget={true} />
          )}
        </Dialog.Panel>
      </Dialog>
    </Transition>
  );
};

export default ChatWidget;
