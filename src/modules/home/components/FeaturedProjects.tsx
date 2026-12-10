import Link from 'next/link';
import { BsArrowRightShort as ViewAllIcon } from 'react-icons/bs';

import SectionHeading from '@/common/components/elements/SectionHeading';
import SectionSubHeading from '@/common/components/elements/SectionSubHeading';
import { ProjectItemProps } from '@/common/types/projects';
import ProjectCard from '@/modules/projects/components/ProjectCard';

interface FeaturedProjectsProps {
  projects: ProjectItemProps[];
}

const FeaturedProjects = ({ projects }: FeaturedProjectsProps) => {
  if (!projects || projects.length === 0) return null;

  return (
    <section className='space-y-5'>
      <div className='flex flex-col items-start justify-between gap-2 sm:flex-row sm:items-center'>
        <div className='space-y-1'>
          <SectionHeading title='Featured Projects & National Platforms' />
          <p className='text-xs text-neutral-600 dark:text-neutral-400 sm:text-sm'>
            Flagship production systems built for MoEYS, RUPP, and 1,861
            Cambodian schools
          </p>
        </div>
        <SectionSubHeading>
          <Link href='/projects'>
            <div className='flex cursor-pointer items-center gap-1 text-xs font-medium text-neutral-700 transition-all duration-300 hover:gap-2 hover:text-sky-600 dark:text-neutral-400 dark:hover:text-sky-400 sm:text-sm'>
              <span>View All Projects</span>
              <ViewAllIcon size={20} />
            </div>
          </Link>
        </SectionSubHeading>
      </div>

      <div className='grid grid-cols-1 gap-5 sm:grid-cols-2'>
        {projects.slice(0, 4).map((project) => (
          <ProjectCard key={project.slug} {...project} />
        ))}
      </div>
    </section>
  );
};

export default FeaturedProjects;
