import dynamic from 'next/dynamic';
import Link from 'next/link';
import { memo, useState } from 'react';
import {
  FiArrowUpRight,
  FiBookOpen,
  FiFileText,
  FiFolder,
} from 'react-icons/fi';
import { HiSparkles } from 'react-icons/hi';

import Card from '@/common/components/elements/Card';
import Image from '@/common/components/elements/Image';
import { Story } from '@/common/types/stories';

const StoryModal = dynamic(
  () => import('@/common/components/elements/StoryModal'),
  {
    ssr: false,
  },
);

interface IntroductionProps {
  stories?: Story[];
}

const IMPACT_STATS = [
  {
    value: '400,000+',
    label: 'SLP EdTech Installs',
    sub: 'Android, iOS & Web',
  },
  {
    value: '700,000+',
    label: 'Students Examined',
    sub: 'PISA, Bac II & National',
  },
  {
    value: '1,861',
    label: 'Secondary Schools',
    sub: '~20,000 Daily Active Users',
  },
  {
    value: 'M.Ed. & B.Sc.',
    label: 'Grade A Graduate',
    sub: 'RUPP · PXL Belgium · KIT',
  },
];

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
    <section className='space-y-6 bg-cover bg-no-repeat'>
      <div className='space-y-3 sm:space-y-4'>
        <div className='inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50/80 px-3 py-1 text-xs font-medium text-emerald-800 dark:border-emerald-800/60 dark:bg-emerald-950/40 dark:text-emerald-300'>
          <span className='h-2 w-2 animate-pulse rounded-full bg-emerald-500' />
          <span>Lead Developer · MoEYS &amp; SLP EdTech (slp.fedrupp.org)</span>
        </div>

        <div className='flex flex-wrap items-center gap-2 text-2xl font-bold tracking-tight text-neutral-900 dark:text-neutral-50 sm:text-3xl lg:text-4xl'>
          <h1 className='break-words'>
            Hello, I&apos;m Roth Samnang Visothipong
          </h1>
          <div className='ml-1 animate-waving-hand'>👋</div>
        </div>

        <p className='text-xs font-medium text-neutral-500 dark:text-neutral-400 sm:text-sm'>
          រ័ត្ន សំណាងវិសុទ្ធិពង្ស &nbsp;·&nbsp; Software Engineer &amp;
          Education Specialist &nbsp;·&nbsp; Phnom Penh, Cambodia 🇰🇭
        </p>

        <div className='flex flex-wrap gap-2.5 pt-1'>
          <Link
            href='/projects'
            className='inline-flex items-center gap-1.5 rounded-lg bg-neutral-900 px-4 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-neutral-800 dark:bg-white dark:text-neutral-900 dark:hover:bg-neutral-200 sm:text-sm'
          >
            <FiFolder size={15} />
            <span>Explore Projects</span>
          </Link>
          <Link
            href='/blog'
            className='inline-flex items-center gap-1.5 rounded-lg border border-neutral-300 bg-white px-4 py-2 text-xs font-semibold text-neutral-700 transition hover:border-neutral-400 hover:bg-neutral-50 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-200 dark:hover:border-neutral-600 sm:text-sm'
          >
            <FiBookOpen size={15} />
            <span>Read Blog</span>
          </Link>
          <Link
            href='/about'
            className='inline-flex items-center gap-1.5 rounded-lg border border-neutral-300 bg-white px-4 py-2 text-xs font-semibold text-neutral-700 transition hover:border-neutral-400 hover:bg-neutral-50 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-200 dark:hover:border-neutral-600 sm:text-sm'
          >
            <FiFileText size={15} />
            <span>About &amp; CV</span>
          </Link>
          <Link
            href='/assistant'
            className='inline-flex items-center gap-1.5 rounded-lg border border-indigo-200 bg-indigo-50 px-3.5 py-2 text-xs font-semibold text-indigo-700 transition hover:border-indigo-300 hover:bg-indigo-100 dark:border-indigo-800/70 dark:bg-indigo-950/40 dark:text-indigo-300 sm:text-sm'
          >
            <HiSparkles size={15} />
            <span>Ask Pong AI</span>
          </Link>
          <a
            href='https://slp.fedrupp.org'
            target='_blank'
            rel='noopener noreferrer'
            className='inline-flex items-center gap-1 rounded-lg border border-sky-200 bg-sky-50 px-3.5 py-2 text-xs font-semibold text-sky-700 transition hover:border-sky-300 hover:bg-sky-100 dark:border-sky-800/70 dark:bg-sky-950/40 dark:text-sky-300 sm:text-sm'
          >
            <span>slp.fedrupp.org</span>
            <FiArrowUpRight size={15} />
          </a>
        </div>
      </div>

      {stories.length > 0 && (
        <div>
          <div className='mb-3'>
            <h2 className='text-xs font-semibold uppercase tracking-widest text-neutral-500 dark:text-neutral-400'>
              Highlights &amp; Stories
            </h2>
          </div>

          <div className='flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-smooth py-2 sm:gap-4'>
            {stories.map((story) => (
              <button
                key={story.id}
                onClick={() => handleStoryClick(story)}
                className='group flex min-w-[72px] snap-start flex-col items-center sm:min-w-[84px]'
                aria-label={story.title}
              >
                <div className='relative h-16 w-16 rounded-full border-2 border-emerald-500 p-0.5 sm:h-20 sm:w-20'>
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
                <span className='mt-1.5 line-clamp-1 max-w-[76px] text-center text-[11px] text-neutral-700 dark:text-neutral-300 sm:max-w-[92px] sm:text-xs'>
                  {story.title}
                </span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Impact Metrics Strip */}
      <div className='grid grid-cols-2 gap-3 lg:grid-cols-4'>
        {IMPACT_STATS.map((stat) => (
          <Card
            key={stat.label}
            className='border border-neutral-200/80 bg-white p-4 dark:border-neutral-800 dark:bg-neutral-900/50'
          >
            <p className='text-lg font-bold text-neutral-900 dark:text-neutral-50 sm:text-xl'>
              {stat.value}
            </p>
            <p className='mt-0.5 text-xs font-semibold text-sky-700 dark:text-sky-400 sm:text-sm'>
              {stat.label}
            </p>
            <p className='mt-0.5 text-[11px] text-neutral-500 dark:text-neutral-400'>
              {stat.sub}
            </p>
          </Card>
        ))}
      </div>

      {/* Professional Summary Card */}
      <Card className='border border-neutral-200/80 bg-neutral-50/70 p-5 dark:border-neutral-800 dark:bg-neutral-900/40 sm:p-6'>
        <div className='mb-2.5 flex items-center gap-2'>
          <span className='flex h-7 w-7 items-center justify-center rounded-lg bg-sky-100 text-sm dark:bg-sky-900/30'>
            👨‍💻
          </span>
          <h2 className='text-base font-semibold text-neutral-800 dark:text-neutral-100'>
            Executive Summary
          </h2>
        </div>
        <p className='text-sm leading-relaxed text-neutral-700 dark:text-neutral-300 sm:text-[15px] sm:leading-7'>
          Software Engineer and Education Specialist with professional
          full-stack experience since 2022 and more than three years as{' '}
          <strong className='font-semibold text-neutral-900 dark:text-neutral-100'>
            Lead Developer &amp; Project Coordinator
          </strong>{' '}
          of national education platforms for Cambodia&apos;s Ministry of
          Education, Youth and Sport (MoEYS / World Bank &amp; GPE GEIP). I
          architect and lead{' '}
          <a
            href='https://slp.fedrupp.org'
            target='_blank'
            rel='noopener noreferrer'
            className='font-semibold text-sky-600 underline decoration-sky-500/40 underline-offset-4 hover:decoration-sky-500 dark:text-sky-400'
          >
            SLP EdTech (slp.fedrupp.org)
          </a>
          , the GEIP Data Management System, Secondary Education DMS, and Model
          School Standard System using{' '}
          <span className='rounded bg-neutral-200/70 px-1.5 py-0.5 font-mono text-xs dark:bg-neutral-800'>
            Flutter · Next.js · Go · PostgreSQL · NestJS · Docker
          </span>
          .
        </p>
      </Card>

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
