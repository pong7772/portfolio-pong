import { HiSparkles } from 'react-icons/hi';

import useChatStore from '@/common/stores/useChatStore';

import ChatWidget from './ChatWidget';

const ChatButton = () => {
  const { isOpen, toggleChat } = useChatStore();

  return (
    <>
      <button
        type='button'
        onClick={toggleChat}
        aria-label='Ask Pong AI'
        className='group fixed bottom-4 right-3.5 z-30 flex items-center gap-1.5 rounded-full border border-indigo-400/40 bg-gradient-to-r from-indigo-600 to-sky-600 px-3.5 py-2.5 text-xs font-semibold text-white shadow-xl transition-all duration-300 hover:scale-[1.03] hover:from-indigo-500 hover:to-sky-500 sm:bottom-8 sm:right-6 sm:gap-2 sm:px-4 sm:py-3 sm:text-sm'
        data-umami-event='Toggle Pong AI Widget'
      >
        <HiSparkles className='h-4 w-4 animate-pulse text-amber-200 sm:h-5 sm:w-5' />
        <span>Ask Pong AI</span>
      </button>
      <ChatWidget isOpen={isOpen} toggleChat={toggleChat} />
    </>
  );
};

export default ChatButton;
