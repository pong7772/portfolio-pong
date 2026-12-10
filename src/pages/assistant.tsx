import { NextPage } from 'next';
import Link from 'next/link';
import { NextSeo } from 'next-seo';
import { HiAcademicCap, HiCode, HiGlobeAlt, HiMail } from 'react-icons/hi';

import Card from '@/common/components/elements/Card';
import Container from '@/common/components/elements/Container';
import PageHeading from '@/common/components/elements/PageHeading';
import PongAiChat from '@/modules/assistant/components/PongAiChat';

const PAGE_TITLE = 'Ask Pong AI';
const PAGE_DESCRIPTION =
  'Chat with Pong AI — an interactive conversational assistant that knows everything about Roth Samnang Visothipong’s CV, MoEYS / SLP EdTech platforms, Digital Education semester in Belgium, projects, and technical stack.';

const KNOWLEDGE_TOPICS = [
  {
    title: 'MoEYS & SLP EdTech',
    detail: '400k+ installs, 1,861 schools & 700k+ students examined',
    href: '/projects',
    icon: <HiCode className='h-4 w-4 text-sky-600 dark:text-sky-400' />,
  },
  {
    title: 'Belgium Exchange (PXL)',
    detail: 'Feb – Jun 2025 Digital Education & life in Hasselt',
    href: '/pxl/life-in-belgium',
    icon: (
      <HiGlobeAlt className='h-4 w-4 text-indigo-600 dark:text-indigo-400' />
    ),
  },
  {
    title: 'M.Ed. & Software Eng.',
    detail: 'Grade A graduate from RUPP & KIT (100% Scholarship)',
    href: '/about',
    icon: (
      <HiAcademicCap className='h-4 w-4 text-emerald-600 dark:text-emerald-400' />
    ),
  },
  {
    title: 'Direct Contact & CV',
    detail: 'Collaborations, engineering leadership & workshops',
    href: '/contact',
    icon: <HiMail className='h-4 w-4 text-amber-600 dark:text-amber-400' />,
  },
];

const AssistantPage: NextPage = () => {
  const siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL || 'https://pongpofolio-s6n8.vercel.app';
  const canonicalUrl = `${siteUrl}/assistant`;

  return (
    <>
      <NextSeo
        title={`${PAGE_TITLE} — Personal AI Chatbot | Roth Samnang Visothipong`}
        description={PAGE_DESCRIPTION}
        canonical={canonicalUrl}
        openGraph={{
          url: canonicalUrl,
          title: `${PAGE_TITLE} — Chat About Roth Samnang Visothipong (រ័ត្ន សំណាងវិសុទ្ធិពង្ស)`,
          description: PAGE_DESCRIPTION,
          type: 'website',
          siteName: 'Visothipong Portfolio',
        }}
        additionalMetaTags={[
          {
            name: 'keywords',
            content:
              'Pong AI, Ask Visothipong AI, Roth Samnang Visothipong Chatbot, រ័ត្ន សំណាងវិសុទ្ធិពង្ស, Portfolio AI Assistant, SLP EdTech, Hogeschool PXL Belgium',
          },
        ]}
      />

      <Container data-aos='fade-up'>
        <PageHeading title={PAGE_TITLE} description={PAGE_DESCRIPTION} />

        <div className='mt-4'>
          <PongAiChat mode='page' />
        </div>

        {/* Grounded Knowledge Sources Strip */}
        <div className='mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4'>
          {KNOWLEDGE_TOPICS.map((topic) => (
            <Link key={topic.title} href={topic.href} className='block h-full'>
              <Card className='h-full rounded-xl border border-neutral-200/80 bg-white p-4 transition hover:border-indigo-400 dark:border-neutral-800 dark:bg-neutral-900 dark:hover:border-indigo-700'>
                <div className='flex items-center gap-2'>
                  {topic.icon}
                  <h3 className='text-xs font-bold text-neutral-900 dark:text-neutral-100 sm:text-sm'>
                    {topic.title}
                  </h3>
                </div>
                <p className='mt-1 text-xs text-neutral-500 dark:text-neutral-400'>
                  {topic.detail}
                </p>
              </Card>
            </Link>
          ))}
        </div>
      </Container>
    </>
  );
};

export default AssistantPage;
