import clsx from 'clsx';
import { useRouter } from 'next/router';
import {
  HiAcademicCap,
  HiBookOpen,
  HiGlobeAlt,
  HiLightBulb,
  HiSparkles,
  HiUser,
} from 'react-icons/hi';

interface SubjectFilterProps {
  selectedSubject: string | null;
  onSubjectSelect: (subject: string | null, tags?: string) => void;
}

export interface Subject {
  id: string;
  name: string;
  description: string;
  tags: string[];
  icon: JSX.Element;
  color: string;
}

export const BLOG_SUBJECTS: Subject[] = [
  {
    id: 'moeys-edtech',
    name: 'MoEYS & SLP EdTech',
    description: 'SLP EdTech (slp.fedrupp.org) & national systems',
    tags: ['moeys', 'slp', 'edtech', 'geip', 'other'],
    icon: <HiAcademicCap size={17} />,
    color: 'from-teal-600 to-sky-600',
  },
  {
    id: 'ai-research',
    name: 'AI & Education Research',
    description: 'Adaptive learning, PISA & AI in classrooms',
    tags: ['ai', 'education', 'cambodia'],
    icon: <HiLightBulb size={17} />,
    color: 'from-amber-500 to-orange-600',
  },
  {
    id: 'personal-development',
    name: 'Engineering & Leadership',
    description: 'Architecture, pedagogy & career insights',
    tags: ['personal', 'development', 'golang', 'flutter', 'nextjs'],
    icon: <HiUser size={17} />,
    color: 'from-violet-600 to-indigo-600',
  },
  {
    id: 'internationalist',
    name: 'The Internationalist',
    description: 'Hogeschool PXL & European Digital Education',
    tags: ['international', 'pxl', 'belgium'],
    icon: <HiGlobeAlt size={17} />,
    color: 'from-blue-600 to-indigo-600',
  },
  {
    id: 'about-myself',
    name: 'My Journey',
    description: 'Stories & reflections by Visothipong',
    tags: ['visothipong', 'រ័ត្ន សំណាងវិសុទ្ធិពង្ស', 'roth', 'pong'],
    icon: <HiBookOpen size={17} />,
    color: 'from-emerald-600 to-teal-600',
  },
];

const SubjectFilter = ({
  selectedSubject,
  onSubjectSelect,
}: SubjectFilterProps) => {
  const router = useRouter();

  const handleSelectAll = () => {
    onSubjectSelect(null, undefined);
    router.push(
      {
        pathname: '/blog',
        query: router.query.search ? { search: router.query.search } : {},
      },
      undefined,
      { shallow: true },
    );
  };

  const handleSubjectClick = (subject: Subject) => {
    if (selectedSubject === subject.id) {
      handleSelectAll();
    } else {
      onSubjectSelect(subject.id, subject.tags.join(','));
      router.push(
        {
          pathname: '/blog',
          query: {
            ...(router.query.search && { search: router.query.search }),
            subject: subject.id,
            tags: subject.tags.join(','),
          },
        },
        undefined,
        { shallow: true },
      );
    }
  };

  return (
    <div className='space-y-2.5'>
      <div className='flex items-center justify-between'>
        <span className='text-xs font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400'>
          Browse by Topic Collection
        </span>
      </div>

      <div className='flex flex-wrap gap-2'>
        <button
          type='button'
          onClick={handleSelectAll}
          className={clsx(
            'inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-all sm:text-sm',
            !selectedSubject
              ? 'border-transparent bg-neutral-900 text-white shadow-sm dark:bg-white dark:text-neutral-900'
              : 'border-neutral-200 bg-white text-neutral-700 hover:border-neutral-300 hover:bg-neutral-50 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-300 dark:hover:border-neutral-700',
          )}
        >
          <HiSparkles size={15} />
          <span>All Topics</span>
        </button>

        {BLOG_SUBJECTS.map((subject) => {
          const isSelected = selectedSubject === subject.id;
          return (
            <button
              key={subject.id}
              type='button'
              onClick={() => handleSubjectClick(subject)}
              title={subject.description}
              className={clsx(
                'inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-all sm:text-sm',
                isSelected
                  ? `border-transparent bg-gradient-to-r ${subject.color} text-white shadow-sm`
                  : 'border-neutral-200 bg-white text-neutral-700 hover:border-neutral-300 hover:bg-neutral-50 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-300 dark:hover:border-neutral-700',
              )}
            >
              {subject.icon}
              <span>{subject.name}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default SubjectFilter;
