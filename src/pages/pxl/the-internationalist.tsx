import { GetStaticProps, NextPage } from 'next';
import Link from 'next/link';
import { NextSeo } from 'next-seo';
import {
  HiAcademicCap,
  HiArrowRight,
  HiBookOpen,
  HiGlobeAlt,
  HiScale,
  HiSparkles,
} from 'react-icons/hi';
import useSWR from 'swr';

import BackButton from '@/common/components/elements/BackButton';
import Breakline from '@/common/components/elements/Breakline';
import Card from '@/common/components/elements/Card';
import Container from '@/common/components/elements/Container';
import Image from '@/common/components/elements/Image';
import PageHeading from '@/common/components/elements/PageHeading';
import SectionHeading from '@/common/components/elements/SectionHeading';
import SectionSubHeading from '@/common/components/elements/SectionSubHeading';
import { BlogItemProps } from '@/common/types/blog';
import BlogCardNew from '@/modules/blog/components/BlogCardNew';
import { fetcher } from '@/services/fetcher';

const PAGE_TITLE = 'The Internationalist';
const PAGE_DESCRIPTION =
  'Comparative perspectives on Digital Education, teacher autonomy, and cross-cultural learning between Hogeschool PXL (Hasselt, Belgium) and Cambodia’s national education reform.';

const COMPARATIVE_DIMENSIONS = [
  {
    dimension: 'Classroom Pedagogy & Instruction',
    belgium:
      'Coaching-oriented seminars, inquiry-based group pods, Universal Design for Learning (UDL), and calm non-verbal classroom routines.',
    cambodia:
      'Rapidly transitioning from traditional teacher-centered lectures toward competency-based, blended STEM and self-learning models under MoEYS Model School Standards.',
    synthesis:
      'Embed UDL visual scaffolding and low-friction instructional routines directly inside SLP EdTech (slp.fedrupp.org) lesson flows.',
  },
  {
    dimension: 'Role of Educational Technology',
    belgium:
      'Mature school broadband and LMS adoption; EdTech is evaluated primarily on pedagogical value, accessibility, and data privacy (GDPR).',
    cambodia:
      'Mobile-first reality across 1,861 secondary schools; platforms must stay fast on budget smartphones, support offline-resilient UX, and render complex Khmer script cleanly.',
    synthesis:
      'Pair European pedagogical rigor with lightweight Go microservices, Flutter mobile apps, and QR-card student onboarding.',
  },
  {
    dimension: 'Teacher Professional Development',
    belgium:
      'Continuous reflective coaching (GRROW model), 10 Flemish Basic Competences, and high classroom autonomy for teachers.',
    cambodia:
      'National Teacher Upgrade Program (TUP), Leadership Upgrade Program (LUP), and cascading Training-of-Trainers (ToT) workshops.',
    synthesis:
      'Combine national digital competency tracking (geipdataadmin.fedrupp.org) with peer reflection and practical classroom coaching.',
  },
  {
    dimension: 'Assessment & Student Agency',
    belgium:
      'Strong emphasis on formative feedback, executive functions, metacognition, and self-regulated learning.',
    cambodia:
      'Scaling diagnostic, formative, and PISA-aligned competency assessments alongside remedial learning support.',
    synthesis:
      'Deliver instant item-level explanations and personalized remedial pathways so assessments empower students rather than just ranking them.',
  },
];

const INTERCULTURAL_PILLARS = [
  {
    title: 'Representing Cambodia in a European M.Ed. Cohort',
    description:
      'Sharing real case studies from Cambodia’s 100,000+ user SLP EdTech ecosystem with European lecturers and peers — showing how emerging-economy EdTech solves massive scale and mobile-first constraints creatively.',
  },
  {
    title: 'Multilingual & Cross-Cultural Collaboration',
    description:
      'Collaborating daily in English within Dutch-speaking Flanders alongside international exchange scholars, learning how cultural trust, direct constructive feedback, and flat hierarchies accelerate learning.',
  },
  {
    title: 'Global Research Mindset (RUPP × Hogeschool PXL)',
    description:
      'Bridging academic frameworks from PXL-Education back to the Faculty of Education at the Royal University of Phnom Penh, contributing to my Master of Education graduation with Grade A.',
  },
];

const TheInternationalistPage: NextPage = () => {
  const siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL || 'https://pongpofolio-s6n8.vercel.app';
  const canonicalUrl = `${siteUrl}/pxl/the-internationalist`;

  const { data, isLoading } = useSWR(
    '/api/blog?page=1&per_page=6&tags=international,pxl,belgium',
    fetcher,
    {
      revalidateOnFocus: false,
    },
  );

  const articles: BlogItemProps[] = data?.data?.posts || [];

  return (
    <>
      <NextSeo
        title={`${PAGE_TITLE} - Hogeschool PXL | Visothipong`}
        description={PAGE_DESCRIPTION}
        canonical={canonicalUrl}
        openGraph={{
          url: canonicalUrl,
          title: `${PAGE_TITLE} - Comparative Education & Exchange Insights | Roth Samnang Visothipong`,
          description: PAGE_DESCRIPTION,
          type: 'website',
          siteName: 'Visothipong Portfolio',
          images: [
            {
              url: `${siteUrl}/images/pxl/cambodia-belgium-bridge.svg`,
              width: 1200,
              height: 675,
              alt: 'Bridging Cambodia and Belgium Digital Education',
            },
          ],
        }}
        additionalMetaTags={[
          {
            name: 'keywords',
            content:
              'The Internationalist, Hogeschool PXL, Comparative Education, Belgium Cambodia Education, Digital Education Exchange, Roth Samnang Visothipong, រ័ត្ន សំណាងវិសុទ្ធិពង្ស, RUPP, Hasselt',
          },
        ]}
      />

      <Container data-aos='fade-up'>
        <BackButton url='/pxl' />
        <PageHeading title={PAGE_TITLE} description={PAGE_DESCRIPTION} />

        {/* Hero Banner Card */}
        <Card className='mt-6 overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-sm dark:border-neutral-800 dark:bg-neutral-900'>
          <div className='grid lg:grid-cols-12'>
            <div className='relative aspect-[16/9] w-full bg-neutral-900 lg:col-span-6 lg:aspect-auto lg:min-h-[290px]'>
              <Image
                src='/images/pxl/cambodia-belgium-bridge.svg'
                alt='Knowledge bridge connecting Cambodia and Belgium Digital Education'
                fill
                className='object-cover'
                priority
              />
            </div>
            <div className='flex flex-col justify-center space-y-4 p-6 sm:p-8 lg:col-span-6'>
              <div className='flex flex-wrap items-center gap-2'>
                <span className='inline-flex items-center gap-1 rounded-full bg-purple-100 px-3 py-1 text-xs font-semibold text-purple-800 dark:bg-purple-900/40 dark:text-purple-300'>
                  <HiGlobeAlt className='h-3.5 w-3.5' />
                  Cross-Border Pedagogy
                </span>
                <span className='rounded-full bg-neutral-100 px-3 py-1 text-xs font-medium text-neutral-700 dark:bg-neutral-800 dark:text-neutral-300'>
                  RUPP Phnom Penh × PXL Hasselt
                </span>
              </div>

              <h2 className='text-2xl font-bold leading-snug text-neutral-900 dark:text-neutral-100'>
                Seeing Two Education Systems With Fresh Eyes
              </h2>

              <p className='text-sm leading-relaxed text-neutral-600 dark:text-neutral-300'>
                Studying abroad is not about copying one country&apos;s model
                and pasting it into another. At{' '}
                <strong>Hogeschool PXL in Belgium</strong>, looking at Flemish
                schools from the perspective of a Cambodian EdTech engineer
                helped me distinguish universal principles of human learning
                from local infrastructure choices — and bring the best of both
                worlds together.
              </p>

              <div className='flex flex-wrap gap-3 pt-1'>
                <Link
                  href='/pxl/life-in-belgium'
                  className='inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-indigo-500'
                >
                  <span>Life &amp; Study in Hasselt</span>
                  <HiArrowRight className='h-4 w-4' />
                </Link>
                <Link
                  href='/blog?subject=internationalist&tags=international,pxl,belgium'
                  className='inline-flex items-center gap-2 rounded-lg border border-neutral-300 px-4 py-2 text-xs font-semibold text-neutral-700 transition hover:bg-neutral-100 dark:border-neutral-700 dark:text-neutral-200 dark:hover:bg-neutral-800'
                >
                  <span>Filter All in Blog</span>
                  <HiArrowRight className='h-4 w-4' />
                </Link>
              </div>
            </div>
          </div>
        </Card>

        {/* Three Intercultural Pillars */}
        <div className='mt-6 grid gap-5 md:grid-cols-3'>
          {INTERCULTURAL_PILLARS.map((pillar) => (
            <Card
              key={pillar.title}
              className='rounded-xl border border-neutral-200/80 bg-white p-5 shadow-sm dark:border-neutral-800 dark:bg-neutral-900'
            >
              <div className='mb-3 flex h-9 w-9 items-center justify-center rounded-lg bg-purple-50 text-purple-600 dark:bg-purple-950/50 dark:text-purple-300'>
                <HiAcademicCap className='h-5 w-5' />
              </div>
              <h3 className='text-base font-semibold text-neutral-900 dark:text-neutral-100'>
                {pillar.title}
              </h3>
              <p className='mt-2 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400'>
                {pillar.description}
              </p>
            </Card>
          ))}
        </div>

        <Breakline className='my-10' />

        {/* Comparative Education Matrix */}
        <section className='space-y-5'>
          <SectionHeading
            title='Comparative Education Lens: Flanders (Belgium) ↔ Cambodia'
            icon={<HiScale className='mr-1' />}
          />
          <SectionSubHeading>
            <p className='dark:text-neutral-400'>
              Four core dimensions comparing European Digital Education practice
              at Hogeschool PXL with Cambodia&apos;s national digital
              transformation.
            </p>
          </SectionSubHeading>

          <div className='space-y-4 pt-2'>
            {COMPARATIVE_DIMENSIONS.map((row) => (
              <Card
                key={row.dimension}
                className='rounded-xl border border-neutral-200/80 bg-white p-6 shadow-sm dark:border-neutral-800 dark:bg-neutral-900'
              >
                <h3 className='text-lg font-bold text-neutral-900 dark:text-neutral-100'>
                  {row.dimension}
                </h3>
                <div className='mt-4 grid gap-4 md:grid-cols-3'>
                  <div className='rounded-lg bg-sky-50/70 p-4 dark:bg-sky-950/30'>
                    <p className='text-xs font-bold uppercase tracking-wider text-sky-700 dark:text-sky-300'>
                      🇧🇪 Flanders / Hogeschool PXL
                    </p>
                    <p className='mt-1.5 text-sm leading-relaxed text-neutral-700 dark:text-neutral-300'>
                      {row.belgium}
                    </p>
                  </div>
                  <div className='rounded-lg bg-amber-50/70 p-4 dark:bg-amber-950/30'>
                    <p className='text-xs font-bold uppercase tracking-wider text-amber-700 dark:text-amber-300'>
                      🇰🇭 Cambodia / MoEYS Schools
                    </p>
                    <p className='mt-1.5 text-sm leading-relaxed text-neutral-700 dark:text-neutral-300'>
                      {row.cambodia}
                    </p>
                  </div>
                  <div className='rounded-lg bg-emerald-50/70 p-4 dark:bg-emerald-950/30'>
                    <p className='text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-300'>
                      ✦ My Synthesis on SLP EdTech
                    </p>
                    <p className='mt-1.5 text-sm leading-relaxed text-neutral-700 dark:text-neutral-300'>
                      {row.synthesis}
                    </p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </section>

        <Breakline className='my-10' />

        {/* Dynamic Internationalist Essays from Blog */}
        <section className='space-y-5'>
          <div className='flex flex-col justify-between gap-2 sm:flex-row sm:items-end'>
            <div className='space-y-1'>
              <SectionHeading
                title='Internationalist Essays & Belgium Articles'
                icon={<HiBookOpen className='mr-1' />}
              />
              <SectionSubHeading>
                <p className='dark:text-neutral-400'>
                  Published essays tagged with{' '}
                  <code className='rounded bg-neutral-100 px-1.5 py-0.5 text-xs dark:bg-neutral-800'>
                    #belgium
                  </code>
                  ,{' '}
                  <code className='rounded bg-neutral-100 px-1.5 py-0.5 text-xs dark:bg-neutral-800'>
                    #pxl
                  </code>
                  , and{' '}
                  <code className='rounded bg-neutral-100 px-1.5 py-0.5 text-xs dark:bg-neutral-800'>
                    #international
                  </code>
                  .
                </p>
              </SectionSubHeading>
            </div>
            <Link
              href='/blog?subject=internationalist&tags=international,pxl,belgium'
              className='inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 hover:underline dark:text-indigo-400'
            >
              <span>View all in Blog</span>
              <HiArrowRight className='h-3.5 w-3.5' />
            </Link>
          </div>

          {isLoading ? (
            <div className='grid grid-cols-1 gap-5 pt-2 sm:grid-cols-2 lg:grid-cols-3'>
              {[1, 2, 3].map((item) => (
                <div
                  key={item}
                  className='h-[360px] animate-pulse rounded-xl bg-neutral-200 dark:bg-neutral-800'
                />
              ))}
            </div>
          ) : articles.length > 0 ? (
            <div className='grid grid-cols-1 gap-5 pt-2 sm:grid-cols-2 lg:grid-cols-3'>
              {articles.map((article) => (
                <BlogCardNew key={article.id} {...article} />
              ))}
            </div>
          ) : (
            <Card className='rounded-xl border border-neutral-200 bg-neutral-50 p-6 text-center dark:border-neutral-800 dark:bg-neutral-900'>
              <HiSparkles className='mx-auto h-6 w-6 text-indigo-500' />
              <p className='mt-2 text-sm text-neutral-600 dark:text-neutral-400'>
                Explore full essays on the{' '}
                <Link
                  href='/blog'
                  className='font-semibold text-indigo-600 underline dark:text-indigo-400'
                >
                  Blog page
                </Link>{' '}
                or visit my{' '}
                <Link
                  href='/pxl/personal-professional-development'
                  className='font-semibold text-indigo-600 underline dark:text-indigo-400'
                >
                  PPD Reflections
                </Link>
                .
              </p>
            </Card>
          )}
        </section>
      </Container>
    </>
  );
};

export default TheInternationalistPage;

export const getStaticProps: GetStaticProps = async () => {
  return {
    props: {},
    revalidate: 60,
  };
};
