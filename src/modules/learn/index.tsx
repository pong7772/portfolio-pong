import { motion } from 'framer-motion';

import { ContentProps } from '@/common/types/learn';

import LearnCard from './components/LearnCard';

interface LearnModuleProps {
  contents: ContentProps[];
}

const LearnModule = ({ contents }: LearnModuleProps) => {
  return (
    <div className='grid grid-cols-1 gap-5 pt-2 sm:grid-cols-2'>
      {contents?.map((content, index) => (
        <motion.div
          key={content.slug || index}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25, delay: index * 0.05 }}
          className='h-full'
        >
          <LearnCard {...content} />
        </motion.div>
      ))}
    </div>
  );
};

export default LearnModule;
