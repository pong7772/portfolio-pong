import { FaJava } from 'react-icons/fa';
import {
  SiAmazonaws,
  SiAndroid,
  SiAntdesign,
  SiDart,
  SiDocker,
  SiExpress,
  SiFigma,
  SiFirebase,
  SiFlutter,
  SiGithub,
  SiGitlab,
  SiGo,
  SiJavascript,
  SiJenkins,
  SiKotlin,
  SiMongodb,
  SiNestjs,
  SiNextdotjs,
  SiNodedotjs,
  SiNuxtdotjs,
  SiPostgresql,
  SiPrisma,
  SiPython,
  SiReact,
  SiRedux,
  SiSpringboot,
  SiTailwindcss,
  SiTypescript,
  SiVuedotjs,
} from 'react-icons/si';

import SectionHeading from '@/common/components/elements/SectionHeading';

interface SkillCategory {
  title: string;
  description?: string;
  skills: Array<{
    name: string;
    icon?: JSX.Element;
    isExpert?: boolean;
  }>;
}

const SkillsSection = () => {
  const skillCategories: SkillCategory[] = [
    {
      title: '🚀 Core Full-Stack & Mobile Engineering',
      description:
        'Technologies powering national platforms with 400,000+ installs and 700,000+ examined students',
      skills: [
        {
          name: 'Flutter (Android & iOS)',
          icon: <SiFlutter size={24} className='text-sky-400' />,
          isExpert: true,
        },
        {
          name: 'Next.js',
          icon: <SiNextdotjs size={24} />,
          isExpert: true,
        },
        {
          name: 'Go (Golang)',
          icon: <SiGo size={24} className='text-cyan-500' />,
          isExpert: true,
        },
        {
          name: 'PostgreSQL',
          icon: <SiPostgresql size={24} className='text-blue-600' />,
          isExpert: true,
        },
        {
          name: 'Dart',
          icon: <SiDart size={24} className='text-blue-500' />,
        },
        {
          name: 'TypeScript',
          icon: <SiTypescript size={24} className='text-blue-400' />,
        },
        {
          name: 'JavaScript',
          icon: <SiJavascript size={24} className='text-yellow-400' />,
        },
        {
          name: 'NestJS',
          icon: <SiNestjs size={24} className='text-red-500' />,
        },
        {
          name: 'React.js',
          icon: <SiReact size={24} className='text-sky-500' />,
        },
        {
          name: 'React Native',
          icon: <SiReact size={24} className='text-cyan-400' />,
        },
        {
          name: 'Vue.js',
          icon: <SiVuedotjs size={24} className='text-green-500' />,
        },
        {
          name: 'Nuxt.js',
          icon: <SiNuxtdotjs size={24} className='text-green-400' />,
        },
        {
          name: 'Kotlin',
          icon: <SiKotlin size={24} className='text-purple-500' />,
        },
        {
          name: 'Android SDK',
          icon: <SiAndroid size={24} className='text-green-500' />,
        },
        {
          name: 'Node.js',
          icon: <SiNodedotjs size={24} className='text-green-600' />,
        },
        {
          name: 'Express.js',
          icon: <SiExpress size={24} />,
        },
        {
          name: 'Java',
          icon: <FaJava size={24} className='text-orange-500' />,
        },
        {
          name: 'Spring Boot',
          icon: <SiSpringboot size={24} className='text-green-600' />,
        },
        {
          name: 'Python',
          icon: <SiPython size={24} className='text-yellow-500' />,
        },
        {
          name: 'Prisma ORM',
          icon: <SiPrisma size={24} className='text-emerald-500' />,
        },
        {
          name: 'MongoDB',
          icon: <SiMongodb size={24} className='text-green-500' />,
        },
        {
          name: 'Firebase',
          icon: <SiFirebase size={24} className='text-yellow-500' />,
        },
        {
          name: 'Tailwind CSS',
          icon: <SiTailwindcss size={24} className='text-cyan-400' />,
        },
        {
          name: 'Redux / Vuex',
          icon: <SiRedux size={24} className='text-purple-500' />,
        },
        {
          name: 'Ant Design',
          icon: <SiAntdesign size={24} className='text-blue-500' />,
        },
      ],
    },
    {
      title: '🛠️ Architecture, DevOps, Security & Integration',
      skills: [
        {
          name: 'Docker',
          icon: <SiDocker size={24} className='text-blue-500' />,
        },
        {
          name: 'Git & GitHub',
          icon: <SiGithub size={24} />,
        },
        {
          name: 'GitLab CI/CD',
          icon: <SiGitlab size={24} className='text-orange-500' />,
        },
        {
          name: 'Jenkins',
          icon: <SiJenkins size={24} className='text-red-500' />,
        },
        {
          name: 'AWS (Amplify, S3)',
          icon: <SiAmazonaws size={24} className='text-orange-500' />,
        },
        {
          name: 'Figma',
          icon: <SiFigma size={24} className='text-pink-500' />,
        },
        {
          name: 'Microservices & Distributed Systems',
        },
        {
          name: 'Single Sign-On (SSO)',
        },
        {
          name: 'EMIS / HRMIS Identifier Integration',
        },
        {
          name: 'Bloc Pattern & MVC',
        },
        {
          name: 'Agile/Scrum & TDD',
        },
      ],
    },
    {
      title: '🎓 Education Sector, E-Learning Standards & AI',
      skills: [
        {
          name: 'Model School Standard Systems',
        },
        {
          name: 'TUP & LUP Teacher Training Systems',
        },
        {
          name: 'PISA & National Examination Platforms',
        },
        {
          name: 'SCORM, xAPI & H5P',
        },
        {
          name: 'Adaptive & Remedial Learning',
        },
        {
          name: 'Gamification & Learning Analytics',
        },
        {
          name: 'Education Data Management & Research',
        },
        {
          name: 'Artificial Intelligence (AI) in Education',
        },
      ],
    },
  ];

  return (
    <section className='space-y-8'>
      <div className='space-y-2'>
        <SectionHeading title='Skills & Expertise' />
        <p className='text-sm text-neutral-600 dark:text-neutral-400'>
          Software engineering, national education systems, and e-learning
          technologies
        </p>
      </div>

      <div className='space-y-8'>
        {skillCategories.map((category, categoryIndex) => (
          <div
            key={categoryIndex}
            className='rounded-xl border border-neutral-200 bg-white p-6 shadow-sm dark:border-neutral-800 dark:bg-neutral-900/50'
          >
            <div className='mb-4'>
              <h3 className='text-lg font-semibold text-neutral-800 dark:text-neutral-200'>
                {category.title}
              </h3>
              {category.description && (
                <p className='mt-1 text-sm text-neutral-600 dark:text-neutral-400'>
                  {category.description}
                </p>
              )}
            </div>

            <div className='flex flex-wrap gap-3'>
              {category.skills.map((skill, skillIndex) => (
                <div
                  key={skillIndex}
                  className='group flex items-center gap-2 rounded-lg border border-neutral-200 bg-neutral-50 px-4 py-2.5 transition-all hover:border-blue-300 hover:bg-blue-50 hover:shadow-sm dark:border-neutral-700 dark:bg-neutral-800/50 dark:hover:border-blue-600 dark:hover:bg-blue-900/20'
                >
                  {skill.icon ? (
                    <div className='flex-shrink-0'>{skill.icon}</div>
                  ) : (
                    <div className='h-6 w-6 flex-shrink-0 rounded bg-gradient-to-br from-blue-400 to-purple-500 opacity-60 group-hover:opacity-100' />
                  )}
                  <span className='text-sm font-medium text-neutral-700 dark:text-neutral-300'>
                    {skill.name}
                  </span>
                  {skill.isExpert && (
                    <span className='ml-1 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 px-2 py-0.5 text-[10px] font-semibold text-white'>
                      Expert
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Key Highlights */}
      <div className='rounded-xl border border-neutral-200 bg-gradient-to-br from-neutral-50 to-neutral-100 p-6 dark:border-neutral-800 dark:from-neutral-900/50 dark:to-neutral-800/50'>
        <h3 className='mb-3 text-base font-semibold text-neutral-800 dark:text-neutral-200'>
          🌟 Key Highlights &amp; Impact
        </h3>
        <ul className='space-y-2 text-sm text-neutral-700 dark:text-neutral-300'>
          <li className='flex items-start gap-2'>
            <span className='mt-1 text-green-500'>✓</span>
            <span>
              <strong>National EdTech Scale:</strong> Lead developer of MoEYS
              EdTech (SLP EdTech v3.0) — 400,000+ installs, ~20,000 daily active
              students in 1,861 schools, and 700,000+ students examined
            </span>
          </li>
          <li className='flex items-start gap-2'>
            <span className='mt-1 text-green-500'>✓</span>
            <span>
              <strong>Education Systems Leadership:</strong> Built GEIP Data
              Management, Secondary Education DMS, and Model School Standard
              systems integrated with MoEYS EMIS &amp; HRMIS
            </span>
          </li>
          <li className='flex items-start gap-2'>
            <span className='mt-1 text-green-500'>✓</span>
            <span>
              <strong>Academic Excellence:</strong> Master of Education (M.Ed.,
              Grade A, RUPP + PXL Belgium Exchange) &amp; B.Sc. in Software
              Engineering (Grade A, 100% Full Scholarship, KIT)
            </span>
          </li>
        </ul>
      </div>
    </section>
  );
};

export default SkillsSection;
