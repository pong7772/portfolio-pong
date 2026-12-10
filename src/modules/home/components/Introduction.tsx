import dynamic from 'next/dynamic';
import { useState } from 'react';
import { memo } from 'react';

import Image from '@/common/components/elements/Image';
import { Story } from '@/common/types/stories';

// Lazy load StoryModal - only load when needed
const StoryModal = dynamic(
  () => import('@/common/components/elements/StoryModal'),
  {
    ssr: false,
  },
);

interface IntroductionProps {
  stories?: Story[];
}

const Introduction = memo(({ stories = [] }: IntroductionProps) => {
  const [selectedStoryIndex, setSelectedStoryIndex] = useState<number | null>(
    null,
  );
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleStoryClick = (story: Story) => {
    const index = stories.findIndex((s) => s.id === story.id);
    setSelectedStoryIndex(index >= 0 ? index : 0);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedStoryIndex(null);
  };

  const handleStoryChange = (newIndex: number) => {
    setSelectedStoryIndex(newIndex);
  };

  const currentStory =
    selectedStoryIndex !== null ? stories[selectedStoryIndex] : null;

  return (
    <section className='bg-cover bg-no-repeat'>
      <div className='space-y-3 sm:space-y-4'>
        <div className='flex flex-wrap items-center gap-2 text-xl font-medium sm:text-2xl md:text-3xl lg:text-4xl'>
          <h1 className='break-words'>
            Hello, I&apos;m Roth Samnang Visothipong
          </h1>
          <div className='ml-1 animate-waving-hand'>👋</div>
        </div>
        <div className='space-y-3 sm:space-y-4'>
          <ul className='ml-4 flex list-disc flex-col gap-1.5 text-sm text-neutral-700 dark:text-neutral-400 sm:ml-5 sm:flex-row sm:flex-wrap sm:gap-4 sm:text-base md:gap-6 lg:gap-8 xl:gap-10'>
            <li className='break-words'>
              Software Engineer &amp; Education Specialist 🚀
            </li>
            <li className='break-words'>
              Based in Phnom Penh, Cambodia <span className='ml-1'>🇰🇭</span>
            </li>
            <li className='break-words'>
              M.Ed. (RUPP / PXL Belgium 🇧🇪) &amp; B.Sc. Software Engineering
            </li>
          </ul>
        </div>
      </div>

      {stories.length > 0 && (
        <div className='mt-6 sm:mt-8'>
          <div className='mb-3 sm:mb-4'>
            <h3 className='mt-2 text-xs uppercase tracking-widest text-neutral-500 dark:text-neutral-400 sm:text-sm'>
              Stories about Roth Visothipong
            </h3>
          </div>

          <div className='flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-smooth py-2 sm:gap-4 md:gap-5'>
            {stories.map((story) => (
              <button
                key={story.id}
                onClick={() => handleStoryClick(story)}
                className='group flex min-w-[72px] snap-start flex-col items-center sm:min-w-[84px] md:min-w-[96px]'
                aria-label={story.title}
              >
                <div className='relative h-16 w-16 rounded-full border-2 border-green-500 p-0.5 sm:h-20 sm:w-20 md:h-24 md:w-24 lg:h-28 lg:w-28'>
                  <div className='relative h-full w-full overflow-hidden rounded-full'>
                    <Image
                      src={story.image}
                      alt={story.title}
                      fill
                      className='object-cover transition-transform duration-300 group-hover:scale-105'
                      priority
                    />
                  </div>
                </div>
                <span className='mt-1.5 line-clamp-1 max-w-[72px] text-center text-[10px] text-neutral-700 dark:text-neutral-300 sm:mt-2 sm:max-w-[92px] sm:text-xs md:max-w-[112px] md:text-[13px]'>
                  {story.title}
                </span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* About Me Summary */}
      <div className='mt-6 sm:mt-8'>
        <div className='rounded-lg border border-neutral-200/60 bg-neutral-50/50 p-4 dark:border-neutral-800/60 dark:bg-neutral-900/30 sm:p-5'>
          <div className='mb-3 flex items-center gap-2'>
            <div className='flex h-8 w-8 items-center justify-center rounded-lg bg-green-100 dark:bg-green-900/20'>
              <span className='text-base'>👨‍💻</span>
            </div>
            <h2 className='text-base font-semibold text-neutral-800 dark:text-neutral-200 sm:text-lg'>
              About Me
            </h2>
          </div>
          <p className='text-sm leading-relaxed text-neutral-700 dark:text-neutral-300 sm:text-base'>
            Software Engineer and Education Specialist with full-stack
            experience since 2022 and 3+ years as{' '}
            <span className='font-semibold text-neutral-900 dark:text-neutral-100'>
              Lead Developer &amp; Project Coordinator
            </span>{' '}
            of national education systems for Cambodia&apos;s Ministry of
            Education, Youth and Sport (MoEYS / World Bank &amp; GPE GEIP). I
            lead the{' '}
            <a
              href='https://slp.fedrupp.org'
              target='_blank'
              rel='noopener noreferrer'
              className='font-semibold text-green-600 underline decoration-green-500/40 underline-offset-4 hover:decoration-green-500 dark:text-green-400'
            >
              MoEYS EdTech / SLP EdTech platform (slp.fedrupp.org)
            </a>{' '}
            — reaching{' '}
            <span className='font-semibold text-green-600 dark:text-green-400'>
              400,000+ installs, ~20,000 daily active students across 1,861
              schools, and 700,000+ students examined
            </span>{' '}
            — alongside national school, secondary education, and Model School
            Standard management systems. Holding a{' '}
            <span className='font-medium text-blue-600 dark:text-blue-400'>
              Master of Education (Grade A, RUPP &amp; PXL Belgium exchange)
            </span>{' '}
            and a B.Sc. in Software Engineering (100% Scholarship, KIT), I build
            scalable systems with{' '}
            <span className='font-mono text-xs'>
              Flutter / Next.js / Go / PostgreSQL / NestJS
            </span>
            .
          </p>
        </div>
      </div>

      <StoryModal
        story={currentStory}
        stories={stories}
        currentStoryIndex={selectedStoryIndex ?? 0}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        onStoryChange={handleStoryChange}
      />
    </section>
  );
});

Introduction.displayName = 'Introduction';

export default Introduction;
