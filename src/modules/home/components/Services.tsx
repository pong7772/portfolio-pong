import Router from 'next/router';
import { BiRocket as RocketIcon } from 'react-icons/bi';
import { FiCpu, FiDatabase, FiLayers } from 'react-icons/fi';

import Button from '@/common/components/elements/Button';
import Card from '@/common/components/elements/Card';
import SectionHeading from '@/common/components/elements/SectionHeading';

const FOCUS_AREAS = [
  {
    icon: <FiLayers size={20} className='text-sky-600 dark:text-sky-400' />,
    title: 'National EdTech & Assessment Platforms',
    description:
      'Self-learning mobile/web apps (SLP EdTech), PISA & Bac II examination engines, SCORM/xAPI/H5P interactive courseware, and offline-first sync.',
  },
  {
    icon: <FiDatabase size={20} className='text-teal-600 dark:text-teal-400' />,
    title: 'School & Training Management (SMS / TMS)',
    description:
      'Enrolment, attendance, QR-card school onboarding, Model School Standard assessments, TUP/LUP teacher training records, and EMIS/HRMIS integration.',
  },
  {
    icon: <FiCpu size={20} className='text-indigo-600 dark:text-indigo-400' />,
    title: 'Full-Stack Mobile, Web & Microservices',
    description:
      'High-concurrency systems built with Flutter, Next.js, Go (Golang), NestJS, and PostgreSQL — containerized with Docker, SSO, and automated CI/CD.',
  },
];

const Services = () => {
  return (
    <section className='space-y-6'>
      <div className='space-y-2'>
        <SectionHeading title='What I Build & Advise On' />
        <p className='text-sm leading-relaxed text-neutral-600 dark:text-neutral-400 sm:text-base'>
          Partnering with ministries, universities, development projects, and
          engineering teams to deliver resilient digital platforms.
        </p>
      </div>

      <div className='grid grid-cols-1 gap-4 md:grid-cols-3'>
        {FOCUS_AREAS.map((area) => (
          <Card
            key={area.title}
            className='flex flex-col justify-between space-y-3 border border-neutral-200/80 bg-white p-5 dark:border-neutral-800 dark:bg-neutral-900/50'
          >
            <div className='space-y-2.5'>
              <div className='flex h-10 w-10 items-center justify-center rounded-lg bg-neutral-100 dark:bg-neutral-800'>
                {area.icon}
              </div>
              <h3 className='text-base font-semibold text-neutral-800 dark:text-neutral-100'>
                {area.title}
              </h3>
              <p className='text-xs leading-relaxed text-neutral-600 dark:text-neutral-400 sm:text-sm'>
                {area.description}
              </p>
            </div>
          </Card>
        ))}
      </div>

      <Card className='space-y-4 rounded-2xl border border-neutral-200/80 bg-gradient-to-br from-neutral-50 via-white to-sky-50/60 p-6 dark:border-neutral-800 dark:from-neutral-900 dark:via-neutral-900 dark:to-sky-950/30 sm:p-8'>
        <div className='flex items-center gap-2.5'>
          <RocketIcon size={24} className='text-sky-600 dark:text-sky-400' />
          <h3 className='text-lg font-semibold text-neutral-900 dark:text-neutral-100 sm:text-xl'>
            Let&apos;s build impactful systems together
          </h3>
        </div>
        <p className='max-w-2xl text-sm leading-relaxed text-neutral-700 dark:text-neutral-300 sm:text-base'>
          Open to EdTech architecture consulting, school &amp; training
          management systems, full-stack product engineering, and academic
          research collaboration.
        </p>
        <div className='flex flex-wrap gap-3 pt-1'>
          <Button
            data-umami-event='Click Contact Button'
            onClick={() => Router.push('/contact')}
          >
            Get in Touch
          </Button>
        </div>
      </Card>
    </section>
  );
};

export default Services;
