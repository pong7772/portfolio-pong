import { motion } from 'framer-motion';
import InfiniteScroll from 'react-infinite-scroll-component';

import EmptyState from '@/common/components/elements/EmptyState';
import { ProjectsProps } from '@/common/types/projects';

import ProjectCard from './ProjectCard';

interface ProjectsComponentProps {
  projects: ProjectsProps['projects'];
  loadMore: () => void;
  hasMore: boolean;
}

const Projects = ({ projects, loadMore, hasMore }: ProjectsComponentProps) => {
  const filteredProjects = projects.filter((project) => project?.is_show);

  if (filteredProjects.length === 0) {
    return (
      <EmptyState message='No matching projects found. Try clearing your filter.' />
    );
  }

  return (
    <InfiniteScroll
      dataLength={filteredProjects.length}
      next={loadMore}
      hasMore={hasMore}
      loader={
        <p className='py-4 text-center text-sm text-neutral-500'>
          Loading more projects...
        </p>
      }
      style={{ overflow: 'hidden' }}
    >
      <div className='grid grid-cols-1 gap-5 px-0.5 pt-2 sm:grid-cols-2'>
        {filteredProjects.map((project, index) => (
          <motion.div
            key={project.slug || index}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, delay: index * 0.04 }}
            className='h-full'
          >
            <ProjectCard {...project} />
          </motion.div>
        ))}
      </div>
    </InfiniteScroll>
  );
};

export default Projects;
