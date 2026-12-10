import { useChat } from '@ai-sdk/react';
import { DefaultChatTransport } from 'ai';
import clsx from 'clsx';
import Link from 'next/link';
import {
  FormEvent,
  Fragment,
  ReactNode,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import {
  HiArrowUp,
  HiOutlineRefresh,
  HiSparkles,
  HiStop,
} from 'react-icons/hi';
import { MdVerified as VerifiedIcon } from 'react-icons/md';

import Image from '@/common/components/elements/Image';

interface PongAiChatProps {
  mode?: 'page' | 'widget';
  onNavigate?: () => void;
}

const STARTER_PROMPTS = [
  {
    label: 'Everything about Visothipong',
    prompt:
      'Tell me everything about Roth Samnang Visothipong — his background, work, and achievements.',
  },
  {
    label: 'SLP EdTech & MoEYS work',
    prompt:
      'What has Visothipong built for MoEYS and SLP EdTech (slp.fedrupp.org)?',
  },
  {
    label: 'Life & study in Belgium 🇧🇪',
    prompt:
      'Tell me about his life and Digital Education studies at Hogeschool PXL in Hasselt, Belgium.',
  },
  {
    label: 'Tech stack & architecture',
    prompt:
      'What is Visothipong’s technical stack across mobile, frontend, backend, and DevOps?',
  },
  {
    label: 'CV, degrees & career',
    prompt: 'Summarize Visothipong’s education, degrees, and career timeline.',
  },
  {
    label: 'សួរជាភាសាខ្មែរ 🇰🇭',
    prompt: 'សូមណែនាំអំពី រ័ត្ន សំណាងវិសុទ្ធិពង្ស និងស្នាដៃសំខាន់ៗរបស់គាត់។',
  },
];

function renderInlineFormatting(
  text: string,
  onNavigate?: () => void,
): ReactNode[] {
  const nodes: ReactNode[] = [];
  const tokenRegex =
    /(\[([^\]]+)\]\(([^)]+)\)|\*\*([^*]+)\*\*|\*([^*]+)\*|`([^`]+)`)/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let keyIdx = 0;

  while ((match = tokenRegex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(text.slice(lastIndex, match.index));
    }

    if (match[2] && match[3]) {
      const label = match[2];
      const href = match[3].trim();
      const isInternal = href.startsWith('/');
      if (isInternal) {
        nodes.push(
          <Link
            key={`link-${keyIdx++}`}
            href={href}
            onClick={onNavigate}
            className='font-semibold text-indigo-600 underline decoration-indigo-300 underline-offset-2 hover:text-indigo-500 dark:text-indigo-400 dark:decoration-indigo-700'
          >
            {label}
          </Link>,
        );
      } else {
        nodes.push(
          <a
            key={`ext-${keyIdx++}`}
            href={href}
            target='_blank'
            rel='noopener noreferrer'
            className='font-semibold text-sky-600 underline decoration-sky-300 underline-offset-2 hover:text-sky-500 dark:text-sky-400 dark:decoration-sky-700'
          >
            {label}
          </a>,
        );
      }
    } else if (match[4]) {
      nodes.push(
        <strong
          key={`b-${keyIdx++}`}
          className='font-semibold text-neutral-900 dark:text-neutral-100'
        >
          {match[4]}
        </strong>,
      );
    } else if (match[5]) {
      nodes.push(
        <em key={`i-${keyIdx++}`} className='italic'>
          {match[5]}
        </em>,
      );
    } else if (match[6]) {
      nodes.push(
        <code
          key={`c-${keyIdx++}`}
          className='rounded bg-neutral-200/80 px-1.5 py-0.5 font-mono text-xs text-neutral-800 dark:bg-neutral-800 dark:text-neutral-200'
        >
          {match[6]}
        </code>,
      );
    }

    lastIndex = tokenRegex.lastIndex;
  }

  if (lastIndex < text.length) {
    nodes.push(text.slice(lastIndex));
  }

  return nodes;
}

function FormattedAiMessage({
  text,
  onNavigate,
}: {
  text: string;
  onNavigate?: () => void;
}) {
  const lines = text.split('\n');
  const blocks: ReactNode[] = [];
  let listItems: { ordered: boolean; items: string[] } | null = null;

  const flushList = (keyPrefix: string) => {
    if (!listItems) return;
    if (listItems.ordered) {
      blocks.push(
        <ol
          key={`${keyPrefix}-ol`}
          className='my-2 list-decimal space-y-1.5 pl-5'
        >
          {listItems.items.map((item, idx) => (
            <li key={idx} className='leading-relaxed'>
              {renderInlineFormatting(item, onNavigate)}
            </li>
          ))}
        </ol>,
      );
    } else {
      blocks.push(
        <ul key={`${keyPrefix}-ul`} className='my-2 list-disc space-y-1.5 pl-5'>
          {listItems.items.map((item, idx) => (
            <li key={idx} className='leading-relaxed'>
              {renderInlineFormatting(item, onNavigate)}
            </li>
          ))}
        </ul>,
      );
    }
    listItems = null;
  };

  lines.forEach((rawLine, idx) => {
    const line = rawLine.trim();
    if (!line) {
      flushList(`line-${idx}`);
      return;
    }

    const headingMatch = line.match(/^(#{1,3})\s+(.+)$/);
    if (headingMatch) {
      flushList(`line-${idx}`);
      blocks.push(
        <h4
          key={`h-${idx}`}
          className='mt-3 text-sm font-bold text-neutral-900 first:mt-0 dark:text-neutral-100 sm:text-base'
        >
          {renderInlineFormatting(headingMatch[2], onNavigate)}
        </h4>,
      );
      return;
    }

    const bulletMatch = line.match(/^[-*]\s+(.+)$/);
    if (bulletMatch) {
      if (!listItems || listItems.ordered) {
        flushList(`line-${idx}`);
        listItems = { ordered: false, items: [] };
      }
      listItems.items.push(bulletMatch[1]);
      return;
    }

    const orderedMatch = line.match(/^\d+\.\s+(.+)$/);
    if (orderedMatch) {
      if (!listItems || !listItems.ordered) {
        flushList(`line-${idx}`);
        listItems = { ordered: true, items: [] };
      }
      listItems.items.push(orderedMatch[1]);
      return;
    }

    flushList(`line-${idx}`);
    blocks.push(
      <p key={`p-${idx}`} className='leading-relaxed'>
        {renderInlineFormatting(line, onNavigate)}
      </p>,
    );
  });

  flushList('final');

  return <div className='space-y-2'>{blocks}</div>;
}

const PongAiChat = ({ mode = 'page', onNavigate }: PongAiChatProps) => {
  const [input, setInput] = useState('');
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);

  const transport = useMemo(
    () => new DefaultChatTransport({ api: '/api/ai-chat' }),
    [],
  );

  const { messages, sendMessage, setMessages, status, stop, error } = useChat({
    transport,
  });

  const isBusy = status === 'submitted' || status === 'streaming';
  const isWidget = mode === 'widget';

  useEffect(() => {
    const el = scrollContainerRef.current;
    if (el) {
      el.scrollTop = el.scrollHeight;
    }
  }, [messages, status]);

  const handleSend = async (textToSend: string) => {
    const trimmed = textToSend.trim();
    if (!trimmed || isBusy) return;
    setInput('');
    await sendMessage({ text: trimmed });
  };

  const handleFormSubmit = async (e: FormEvent) => {
    e.preventDefault();
    await handleSend(input);
  };

  const handleReset = () => {
    if (isBusy) stop();
    setMessages([]);
  };

  return (
    <div
      className={clsx(
        'flex flex-col overflow-hidden bg-white dark:bg-neutral-900',
        isWidget
          ? 'h-[min(450px,70dvh)] sm:h-[510px]'
          : 'h-[min(600px,74dvh)] rounded-2xl border border-neutral-200 shadow-sm dark:border-neutral-800 sm:h-[680px]',
      )}
    >
      {/* Top Assistant Sub-header (Page Mode or Status Bar) */}
      {!isWidget && (
        <div className='flex items-center justify-between border-b border-neutral-200/80 bg-neutral-50/80 px-5 py-3.5 dark:border-neutral-800 dark:bg-neutral-900/80'>
          <div className='flex items-center gap-3'>
            <div className='relative h-10 w-10 overflow-hidden rounded-full border border-indigo-200 dark:border-indigo-800'>
              <Image
                src='/images/pongpf.png'
                alt='Roth Samnang Visothipong'
                fill
                className='object-cover'
              />
            </div>
            <div>
              <div className='flex items-center gap-1.5'>
                <span className='text-sm font-bold text-neutral-900 dark:text-neutral-100'>
                  Pong AI Assistant
                </span>
                <VerifiedIcon className='h-4 w-4 text-sky-500' />
                <span className='inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-semibold text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'>
                  <span className='h-1.5 w-1.5 rounded-full bg-emerald-500' />
                  Online
                </span>
              </div>
              <p className='text-xs text-neutral-500 dark:text-neutral-400'>
                Knows Visothipong&apos;s CV, SLP EdTech, Belgium exchange,
                projects &amp; blogs (EN / ខ្មែរ)
              </p>
            </div>
          </div>

          {messages.length > 0 && (
            <button
              type='button'
              onClick={handleReset}
              className='inline-flex items-center gap-1.5 rounded-lg border border-neutral-200 bg-white px-3 py-1.5 text-xs font-medium text-neutral-600 transition hover:bg-neutral-100 dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-300 dark:hover:bg-neutral-700'
            >
              <HiOutlineRefresh className='h-3.5 w-3.5' />
              <span>New Chat</span>
            </button>
          )}
        </div>
      )}

      {/* Messages Area */}
      <div
        ref={scrollContainerRef}
        className={clsx(
          'flex-1 space-y-4 overflow-y-auto scroll-smooth',
          isWidget ? 'p-3.5' : 'p-5 sm:p-6',
        )}
      >
        {messages.length === 0 ? (
          <div className='flex h-full flex-col justify-between gap-4'>
            <div className='rounded-xl border border-indigo-100 bg-gradient-to-br from-indigo-50/80 via-white to-sky-50/70 p-4 dark:border-indigo-900/50 dark:from-indigo-950/30 dark:via-neutral-900 dark:to-sky-950/20 sm:p-5'>
              <div className='flex items-start gap-3'>
                <div className='relative h-10 w-10 flex-shrink-0 overflow-hidden rounded-full border border-indigo-200 dark:border-indigo-700'>
                  <Image
                    src='/images/pongpf.png'
                    alt='Roth Samnang Visothipong'
                    fill
                    className='object-cover'
                  />
                </div>
                <div className='space-y-1.5'>
                  <div className='flex items-center gap-1.5'>
                    <HiSparkles className='h-4 w-4 text-indigo-600 dark:text-indigo-400' />
                    <h3 className='text-sm font-bold text-neutral-900 dark:text-neutral-100'>
                      Hi! Ask me anything about Visothipong
                    </h3>
                  </div>
                  <p className='text-xs leading-relaxed text-neutral-600 dark:text-neutral-300 sm:text-sm'>
                    I can tell you all about{' '}
                    <strong>Roth Samnang Visothipong</strong> (
                    <em>រ័ត្ន សំណាងវិសុទ្ធិពង្ស</em>) — his work leading{' '}
                    <strong>SLP EdTech (slp.fedrupp.org)</strong> for MoEYS
                    Cambodia, his <strong>Digital Education</strong> semester at{' '}
                    <strong>Hogeschool PXL in Belgium 🇧🇪</strong>, his software
                    engineering stack, CV, or how to collaborate with him.
                  </p>
                </div>
              </div>
            </div>

            <div className='space-y-2'>
              <p className='text-[11px] font-semibold uppercase tracking-wider text-neutral-400 dark:text-neutral-500'>
                Suggested questions
              </p>
              <div
                className={clsx(
                  'grid gap-2',
                  isWidget ? 'grid-cols-1' : 'grid-cols-1 sm:grid-cols-2',
                )}
              >
                {STARTER_PROMPTS.slice(0, isWidget ? 4 : 6).map((item) => (
                  <button
                    key={item.label}
                    type='button'
                    onClick={() => handleSend(item.prompt)}
                    className='flex items-center justify-between rounded-xl border border-neutral-200/90 bg-neutral-50/70 px-3.5 py-2.5 text-left text-xs font-medium text-neutral-700 transition hover:border-indigo-400 hover:bg-indigo-50/50 hover:text-indigo-700 dark:border-neutral-800 dark:bg-neutral-800/60 dark:text-neutral-200 dark:hover:border-indigo-700 dark:hover:bg-indigo-950/40 dark:hover:text-indigo-300'
                  >
                    <span className='line-clamp-1'>{item.label}</span>
                    <span className='ml-2 text-neutral-400'>→</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <>
            {messages.map((message) => {
              const isUser = message.role === 'user';
              const textParts = message.parts.filter(
                (
                  part,
                ): part is Extract<
                  (typeof message.parts)[number],
                  { type: 'text' }
                > => part.type === 'text',
              );

              if (textParts.length === 0 && isUser) return null;

              return (
                <div
                  key={message.id}
                  className={clsx(
                    'flex gap-2.5',
                    isUser ? 'justify-end' : 'justify-start',
                  )}
                >
                  {!isUser && (
                    <div className='relative mt-0.5 h-7 w-7 flex-shrink-0 overflow-hidden rounded-full border border-neutral-200 dark:border-neutral-700'>
                      <Image
                        src='/images/pongpf.png'
                        alt='Pong AI'
                        fill
                        className='object-cover'
                      />
                    </div>
                  )}

                  <div
                    className={clsx(
                      'max-w-[86%] rounded-2xl px-4 py-3 text-xs sm:text-sm',
                      isUser
                        ? 'rounded-br-sm bg-indigo-600 text-white shadow-sm'
                        : 'rounded-bl-sm border border-neutral-200/80 bg-neutral-50 text-neutral-800 dark:border-neutral-800 dark:bg-neutral-800/80 dark:text-neutral-200',
                    )}
                  >
                    {textParts.length > 0 ? (
                      textParts.map((part, idx) => (
                        <Fragment key={`${message.id}-part-${idx}`}>
                          {isUser ? (
                            <p className='whitespace-pre-wrap leading-relaxed'>
                              {part.text}
                            </p>
                          ) : (
                            <FormattedAiMessage
                              text={part.text}
                              onNavigate={onNavigate}
                            />
                          )}
                        </Fragment>
                      ))
                    ) : (
                      <div className='flex items-center gap-1.5 py-1 text-xs text-neutral-500'>
                        <span className='h-1.5 w-1.5 animate-bounce rounded-full bg-indigo-500' />
                        <span className='h-1.5 w-1.5 animate-bounce rounded-full bg-indigo-500 [animation-delay:120ms]' />
                        <span className='h-1.5 w-1.5 animate-bounce rounded-full bg-indigo-500 [animation-delay:240ms]' />
                      </div>
                    )}
                  </div>
                </div>
              );
            })}

            {status === 'submitted' && (
              <div className='flex items-center gap-2.5'>
                <div className='relative h-7 w-7 flex-shrink-0 overflow-hidden rounded-full border border-neutral-200 dark:border-neutral-700'>
                  <Image
                    src='/images/pongpf.png'
                    alt='Pong AI'
                    fill
                    className='object-cover'
                  />
                </div>
                <div className='rounded-2xl rounded-bl-sm border border-neutral-200/80 bg-neutral-50 px-4 py-3 dark:border-neutral-800 dark:bg-neutral-800/80'>
                  <div className='flex items-center gap-1.5'>
                    <span className='h-1.5 w-1.5 animate-bounce rounded-full bg-indigo-500' />
                    <span className='h-1.5 w-1.5 animate-bounce rounded-full bg-indigo-500 [animation-delay:120ms]' />
                    <span className='h-1.5 w-1.5 animate-bounce rounded-full bg-indigo-500 [animation-delay:240ms]' />
                  </div>
                </div>
              </div>
            )}
          </>
        )}

        {error && (
          <div className='rounded-xl border border-amber-200 bg-amber-50 px-4 py-2.5 text-xs text-amber-800 dark:border-amber-900/60 dark:bg-amber-950/40 dark:text-amber-300'>
            Connection interrupted — please try sending your question again.
          </div>
        )}
      </div>

      {/* Quick Reset Strip inside Widget when conversation is active */}
      {isWidget && messages.length > 0 && (
        <div className='flex items-center justify-between border-t border-neutral-100 bg-neutral-50/70 px-3.5 py-1.5 text-[11px] text-neutral-500 dark:border-neutral-800 dark:bg-neutral-900'>
          <span>Ask follow-up questions in English or ខ្មែរ</span>
          <button
            type='button'
            onClick={handleReset}
            className='inline-flex items-center gap-1 font-medium text-indigo-600 hover:underline dark:text-indigo-400'
          >
            <HiOutlineRefresh className='h-3 w-3' />
            <span>Reset</span>
          </button>
        </div>
      )}

      {/* Composer Form */}
      <form
        onSubmit={handleFormSubmit}
        className={clsx(
          'border-t border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-900',
          isWidget ? 'p-3' : 'p-4',
        )}
      >
        <div className='flex items-center gap-2'>
          <input
            type='text'
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder='Ask anything about Visothipong (EN / ខ្មែរ)...'
            aria-label='Ask anything about Visothipong'
            className='flex-1 rounded-xl border border-neutral-300 bg-neutral-50 px-3.5 py-2.5 text-base text-neutral-900 placeholder-neutral-400 transition focus:border-indigo-500 focus:bg-white focus:outline-none dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-100 dark:placeholder-neutral-500 dark:focus:border-indigo-500 sm:text-sm'
          />

          {isBusy ? (
            <button
              type='button'
              onClick={() => stop()}
              aria-label='Stop generating'
              className='flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-neutral-800 text-white transition hover:bg-neutral-700 dark:bg-neutral-200 dark:text-neutral-900'
            >
              <HiStop className='h-4 w-4' />
            </button>
          ) : (
            <button
              type='submit'
              disabled={!input.trim()}
              aria-label='Send message'
              className='flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-sm transition hover:bg-indigo-500 disabled:cursor-not-allowed disabled:opacity-40'
            >
              <HiArrowUp className='h-4 w-4' />
            </button>
          )}
        </div>
      </form>
    </div>
  );
};

export default PongAiChat;
