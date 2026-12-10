import { GetStaticProps, NextPage } from 'next';
import Link from 'next/link';
import { NextSeo } from 'next-seo';
import {
  HiAcademicCap,
  HiArrowRight,
  HiBookOpen,
  HiCalendar,
  HiGlobeAlt,
  HiLightBulb,
  HiLocationMarker,
  HiSparkles,
} from 'react-icons/hi';
import useSWR from 'swr';

import Breakline from '@/common/components/elements/Breakline';
import Card from '@/common/components/elements/Card';
import Container from '@/common/components/elements/Container';
import Image from '@/common/components/elements/Image';
import PageHeading from '@/common/components/elements/PageHeading';
import SectionHeading from '@/common/components/elements/SectionHeading';
import SectionSubHeading from '@/common/components/elements/SectionSubHeading';
import { PPDPostItemProps } from '@/common/types/ppd';
import PPDCard from '@/modules/ppd/components/PPDCard';
import { fetcher } from '@/services/fetcher';

const PAGE_TITLE = 'Hogeschool PXL';
const PAGE_DESCRIPTION =
  'International exchange semester in Digital Education at PXL University of Applied Sciences and Arts (Hasselt, Belgium · Feb – Jun 2025) — Personal & Professional Development, comparative pedagogy, and student life in Flanders.';

const PXL_SECTIONS = [
  {
    title: 'Personal & Professional Development',
    description:
      'Coaching Sessions 1 & 2 (GRROW model, Executive Functions, 10 Flemish Teacher Competences) and reflective essays from PXL-Education.',
    href: '/pxl/personal-professional-development',
    cover: '/images/pxl/ppd-executive-functions.svg',
    badge: 'Coaching & Reflections',
    badgeColor:
      'bg-blue-100 text-blue-800 dark:bg-blue-900/40 dark:text-blue-300',
  },
  {
    title: 'The Internationalist',
    description:
      'Comparative perspectives bridging Flemish Digital Education and Universal Design for Learning with Cambodia’s national EdTech ecosystem.',
    href: '/pxl/the-internationalist',
    cover: '/images/pxl/cambodia-belgium-bridge.svg',
    badge: 'Comparative Education',
    badgeColor:
      'bg-purple-100 text-purple-800 dark:bg-purple-900/40 dark:text-purple-300',
  },
  {
    title: 'Life & Education in Belgium',
    description:
      'Daily life in Hasselt — cycling through winter and spring, Belgian school observations, campus community, and coding across two time zones.',
    href: '/pxl/life-in-belgium',
    cover: '/images/pxl/hasselt-campus-cycling.svg',
    badge: 'Hasselt · Feb – Jun 2025',
    badgeColor:
      'bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300',
  },
];

const ACADEMIC_MODULES = [
  {
    title: 'Digital Didactics & Universal Design for Learning (UDL)',
    detail:
      'Designing inclusive, multimodal digital learning environments that reduce cognitive friction and foster student self-regulation.',
  },
  {
    title: 'Personal & Professional Development (PPD Coaching)',
    detail:
      'Structured coaching dialogues benchmarking Executive Functions and the 10 Flemish Basic Competences of a Teacher.',
  },
  {
    title: 'Belgian Classroom Observations & Instructional Clarity',
    detail:
      'Field observations inside Belgian classrooms studying non-verbal signals, "Mime & Model" visual instructions, and calm transitions.',
  },
  {
    title: 'Comparative EdTech Research (RUPP × Hogeschool PXL)',
    detail:
      'Connecting European pedagogical frameworks back to Cambodia’s MoEYS SLP EdTech platform (slp.fedrupp.org) for 1,861 schools.',
  },
];

const PxlPage: NextPage = () => {
  const siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL || 'https://pongpofolio-s6n8.vercel.app';
  const canonicalUrl = `${siteUrl}/pxl`;

  const { data: ppdData, isLoading: isLoadingPPD } = useSWR(
    '/api/ppd-posts?page=1&per_page=3',
    fetcher,
    {
      revalidateOnFocus: false,
    },
  );

  const featuredPPDPosts: PPDPostItemProps[] = ppdData?.data?.posts || [];

  return (
    <>
      <NextSeo
        title={`${PAGE_TITLE} — Belgium Exchange & Digital Education | Visothipong`}
        description={PAGE_DESCRIPTION}
        canonical={canonicalUrl}
        openGraph={{
          url: canonicalUrl,
          title: `${PAGE_TITLE} — Digital Education & Life in Belgium | Roth Samnang Visothipong`,
          description: PAGE_DESCRIPTION,
          type: 'website',
          siteName: 'Visothipong Portfolio',
          images: [
            {
              url: `${siteUrl}/images/pxl/hasselt-campus-cycling.svg`,
              width: 1200,
              height: 675,
              alt: 'Hogeschool PXL Digital Education Exchange in Hasselt, Belgium',
            },
          ],
        }}
        additionalMetaTags={[
          {
            name: 'keywords',
            content:
              'Hogeschool PXL, PXL University of Applied Sciences and Arts, Hasselt Belgium, Digital Education Exchange, Roth Samnang Visothipong, រ័ត្ន សំណាងវិសុទ្ធិពង្ស, Personal and Professional Development, Master of Education RUPP, Cambodian Student in Belgium',
          },
        ]}
      />

      <Container data-aos='fade-up'>
        <PageHeading title={PAGE_TITLE} description={PAGE_DESCRIPTION} />

        {/* Exchange Overview Hero Card */}
        <Card className='mt-6 rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm dark:border-neutral-800 dark:bg-neutral-900 sm:p-8'>
          <div className='flex flex-col justify-between gap-6 lg:flex-row lg:items-center'>
            <div className='space-y-4 lg:max-w-2xl'>
              <div className='flex flex-wrap items-center gap-2'>
                <span className='inline-flex items-center gap-1.5 rounded-full bg-indigo-100 px-3 py-1 text-xs font-semibold text-indigo-800 dark:bg-indigo-900/40 dark:text-indigo-300'>
                  <HiAcademicCap className='h-4 w-4' />
                  M.Ed. International Exchange (Grade A)
                </span>
                <span className='inline-flex items-center gap-1 rounded-full bg-neutral-100 px-3 py-1 text-xs font-medium text-neutral-700 dark:bg-neutral-800 dark:text-neutral-300'>
                  <HiCalendar className='h-3.5 w-3.5' />
                  Feb – Jun 2025
                </span>
                <span className='inline-flex items-center gap-1 rounded-full bg-neutral-100 px-3 py-1 text-xs font-medium text-neutral-700 dark:bg-neutral-800 dark:text-neutral-300'>
                  <HiLocationMarker className='h-3.5 w-3.5' />
                  Hasselt, Limburg, Belgium 🇧🇪
                </span>
              </div>

              <h2 className='text-2xl font-bold leading-snug text-neutral-900 dark:text-neutral-100'>
                PXL University of Applied Sciences and Arts — Digital Education
              </h2>

              <p className='text-sm leading-relaxed text-neutral-600 dark:text-neutral-300'>
                As part of my <strong>Master of Education (M.Ed.)</strong> at
                the{' '}
                <strong>
                  Faculty of Education, Royal University of Phnom Penh (RUPP)
                </strong>
                , I spent the Spring 2025 semester at{' '}
                <strong>Hogeschool PXL (PXL-Education)</strong> in Hasselt,
                Belgium. There, I studied Flemish digital pedagogy, Universal
                Design for Learning, and reflective teacher coaching — while
                experiencing daily European student life on two wheels and
                bringing those pedagogical insights back to{' '}
                <a
                  href='https://slp.fedrupp.org'
                  target='_blank'
                  rel='noopener noreferrer'
                  className='font-semibold text-indigo-600 underline decoration-indigo-300 underline-offset-4 hover:text-indigo-500 dark:text-indigo-400'
                >
                  slp.fedrupp.org
                </a>
                .
              </p>
            </div>

            {/* Partner Institution Logos Card */}
            <div className='flex flex-row items-center gap-4 self-start rounded-xl border border-neutral-200/80 bg-neutral-50 px-5 py-4 dark:border-neutral-800 dark:bg-neutral-800/60 lg:self-center'>
              <div className='flex flex-col items-center text-center'>
                <div className='relative h-14 w-14 overflow-hidden rounded-xl border border-neutral-200 bg-white p-1.5 dark:border-neutral-700'>
                  <Image
                    src='/images/education/pxl.png'
                    alt='Hogeschool PXL Logo'
                    fill
                    className='object-contain p-1'
                  />
                </div>
                <span className='mt-1.5 text-[11px] font-semibold text-neutral-700 dark:text-neutral-300'>
                  Hogeschool PXL
                </span>
                <span className='text-[10px] text-neutral-500'>
                  Hasselt, Belgium
                </span>
              </div>

              <div className='text-xs font-bold text-neutral-400'>×</div>

              <div className='flex flex-col items-center text-center'>
                <div className='relative h-14 w-14 overflow-hidden rounded-xl border border-neutral-200 bg-white p-1.5 dark:border-neutral-700'>
                  <Image
                    src='/images/education/rupp.svg'
                    alt='Royal University of Phnom Penh Logo'
                    fill
                    className='object-contain p-1'
                  />
                </div>
                <span className='mt-1.5 text-[11px] font-semibold text-neutral-700 dark:text-neutral-300'>
                  RUPP (FoEd)
                </span>
                <span className='text-[10px] text-neutral-500'>
                  Phnom Penh, Cambodia
                </span>
              </div>
            </div>
          </div>
        </Card>

        {/* Three Main Hub Pillars (All Available & Richly Illustrated) */}
        <div className='mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3'>
          {PXL_SECTIONS.map((section) => (
            <Link
              key={section.href}
              href={section.href}
              className='group block h-full'
            >
              <Card className='flex h-full flex-col overflow-hidden rounded-xl border border-neutral-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-indigo-400 hover:shadow-md dark:border-neutral-800 dark:bg-neutral-900 dark:hover:border-indigo-700'>
                <div className='relative aspect-[16/9] w-full overflow-hidden bg-neutral-900'>
                  <Image
                    src={section.cover}
                    alt={section.title}
                    fill
                    className='object-cover transition-transform duration-500 group-hover:scale-105'
                  />
                </div>
                <div className='flex flex-1 flex-col justify-between p-6'>
                  <div>
                    <span
                      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${section.badgeColor}`}
                    >
                      {section.badge}
                    </span>
                    <h3 className='mt-3 text-xl font-semibold text-neutral-900 transition-colors group-hover:text-indigo-600 dark:text-neutral-100 dark:group-hover:text-indigo-400'>
                      {section.title}
                    </h3>
                    <p className='mt-2 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400'>
                      {section.description}
                    </p>
                  </div>

                  <div className='mt-5 flex items-center justify-between border-t border-neutral-100 pt-4 dark:border-neutral-800'>
                    <span className='inline-flex items-center rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-medium text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-400'>
                      Available
                    </span>
                    <span className='inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 transition-transform group-hover:translate-x-0.5 dark:text-indigo-400'>
                      Explore
                      <HiArrowRight className='h-4 w-4' />
                    </span>
                  </div>
                </div>
              </Card>
            </Link>
          ))}
        </div>

        <Breakline className='my-10' />

        {/* Academic Focus & Belgian Experience Snapshot */}
        <section className='space-y-5'>
          <SectionHeading
            title='What I Studied & Experienced at Hogeschool PXL'
            icon={<HiLightBulb className='mr-1' />}
          />
          <SectionSubHeading>
            <p className='dark:text-neutral-400'>
              Core Digital Education coursework, classroom observations, and
              cross-cultural learning in Flanders.
            </p>
          </SectionSubHeading>

          <div className='grid gap-4 pt-2 md:grid-cols-2'>
            {ACADEMIC_MODULES.map((mod, idx) => (
              <Card
                key={mod.title}
                className='rounded-xl border border-neutral-200/80 bg-white p-5 shadow-sm dark:border-neutral-800 dark:bg-neutral-900'
              >
                <div className='flex items-start gap-3.5'>
                  <div className='flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg bg-indigo-50 text-xs font-bold text-indigo-600 dark:bg-indigo-950/60 dark:text-indigo-300'>
                    0{idx + 1}
                  </div>
                  <div>
                    <h3 className='text-base font-semibold text-neutral-900 dark:text-neutral-100'>
                      {mod.title}
                    </h3>
                    <p className='mt-1.5 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400'>
                      {mod.detail}
                    </p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </section>

        <Breakline className='my-10' />

        {/* Featured PPD Reflections Preview */}
        <section className='space-y-5'>
          <div className='flex flex-col justify-between gap-2 sm:flex-row sm:items-end'>
            <div className='space-y-1'>
              <SectionHeading
                title='Featured PPD & Belgium Reflections'
                icon={<HiBookOpen className='mr-1' />}
              />
              <SectionSubHeading>
                <p className='dark:text-neutral-400'>
                  Recent reflections from my Personal &amp; Professional
                  Development portfolio at PXL.
                </p>
              </SectionSubHeading>
            </div>
            <Link
              href='/pxl/personal-professional-development'
              className='inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 hover:underline dark:text-indigo-400'
            >
              <span>View all sessions &amp; posts</span>
              <HiArrowRight className='h-3.5 w-3.5' />
            </Link>
          </div>

          {isLoadingPPD ? (
            <div className='grid grid-cols-1 gap-5 pt-2 sm:grid-cols-2 lg:grid-cols-3'>
              {[1, 2, 3].map((n) => (
                <div
                  key={n}
                  className='h-[360px] animate-pulse rounded-xl bg-neutral-200 dark:bg-neutral-800'
                />
              ))}
            </div>
          ) : featuredPPDPosts.length > 0 ? (
            <div className='grid grid-cols-1 items-stretch gap-5 pt-2 sm:grid-cols-2 lg:grid-cols-3'>
              {featuredPPDPosts.map((post) => (
                <div key={post.id} className='flex h-full'>
                  <PPDCard {...post} />
                </div>
              ))}
            </div>
          ) : (
            <div className='grid gap-4 pt-2 sm:grid-cols-2'>
              <Link
                href='/pxl/personal-professional-development/session-1'
                className='rounded-xl border border-neutral-200 bg-white p-5 transition hover:border-indigo-400 dark:border-neutral-800 dark:bg-neutral-900'
              >
                <span className='text-xs font-semibold text-indigo-600 dark:text-indigo-400'>
                  Coaching Session 1
                </span>
                <h3 className='mt-1 font-semibold text-neutral-900 dark:text-neutral-100'>
                  Executive Functions &amp; 10 Basic Teacher Competences
                </h3>
              </Link>
              <Link
                href='/pxl/personal-professional-development/session-2'
                className='rounded-xl border border-neutral-200 bg-white p-5 transition hover:border-indigo-400 dark:border-neutral-800 dark:bg-neutral-900'
              >
                <span className='text-xs font-semibold text-indigo-600 dark:text-indigo-400'>
                  Coaching Session 2
                </span>
                <h3 className='mt-1 font-semibold text-neutral-900 dark:text-neutral-100'>
                  Belgian Classroom Observation &amp; &ldquo;Mime &amp;
                  Model&rdquo; Routine
                </h3>
              </Link>
            </div>
          )}
        </section>

        {/* Bottom Cross-Links Callout */}
        <Card className='mt-10 rounded-2xl border border-neutral-200 bg-neutral-50 p-6 dark:border-neutral-800 dark:bg-neutral-900/80'>
          <div className='flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center'>
            <div className='flex items-start gap-3'>
              <div className='mt-0.5 flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg bg-indigo-100 text-indigo-600 dark:bg-indigo-950 dark:text-indigo-300'>
                <HiGlobeAlt className='h-5 w-5' />
              </div>
              <div>
                <h3 className='text-base font-bold text-neutral-900 dark:text-neutral-100'>
                  Want the full story of daily life and studying in Hasselt?
                </h3>
                <p className='text-sm text-neutral-600 dark:text-neutral-400'>
                  Read my complete chapter-by-chapter reflection on Belgian
                  academic culture, cycling in Limburg, and bridging lessons to
                  Cambodia.
                </p>
              </div>
            </div>
            <Link
              href='/pxl/life-in-belgium'
              className='inline-flex flex-shrink-0 items-center gap-1.5 rounded-lg bg-indigo-600 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-indigo-500'
            >
              <HiSparkles className='h-4 w-4' />
              <span>Read Life in Belgium</span>
            </Link>
          </div>
        </Card>
      </Container>
    </>
  );
};

export default PxlPage;

export const getStaticProps: GetStaticProps = async () => {
  return {
    props: {},
    revalidate: 60,
  };
};
