import { motion } from 'framer-motion';
import { NextSeo } from 'next-seo';
import { useState } from 'react';
import { HiAcademicCap, HiBookOpen } from 'react-icons/hi';
import useSWR from 'swr';

import BackButton from '@/common/components/elements/BackButton';
import Breakline from '@/common/components/elements/Breakline';
import Container from '@/common/components/elements/Container';
import EmptyState from '@/common/components/elements/EmptyState';
import PageHeading from '@/common/components/elements/PageHeading';
import Pagination from '@/common/components/elements/Pagination';
import SectionHeading from '@/common/components/elements/SectionHeading';
import SectionSubHeading from '@/common/components/elements/SectionSubHeading';
import { PPDPostItemProps } from '@/common/types/ppd';
import PPDCard from '@/modules/ppd/components/PPDCard';
import SessionCard from '@/modules/ppd/components/SessionCard';
import { fetcher } from '@/services/fetcher';

const PAGE_TITLE = 'Personal and Professional Development';
const PAGE_DESCRIPTION =
  'My PPD Growth Portfolio at Hogeschool PXL (Hasselt, Belgium) — GRROW coaching sessions, Executive Functions self-assessments, Belgian classroom observations, and reflective essays.';

const PersonalProfessionalDevelopment = () => {
  const [page, setPage] = useState<number>(1);
  const perPage = 12;

  const { data, isValidating } = useSWR(
    `/api/ppd-posts?page=${page}&per_page=${perPage}`,
    fetcher,
    {
      revalidateOnFocus: false,
      refreshInterval: 0,
    },
  );

  const posts: PPDPostItemProps[] = data?.data?.posts || [];
  const totalPages = data?.data?.total_pages || 0;

  const handlePageChange = (newPage: number) => {
    setPage(newPage);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL || 'https://pongpofolio-s6n8.vercel.app';

  return (
    <>
      <NextSeo
        title={`${PAGE_TITLE} - Hogeschool PXL | Visothipong`}
        description={PAGE_DESCRIPTION}
        canonical={`${siteUrl}/pxl/personal-professional-development`}
        openGraph={{
          url: `${siteUrl}/pxl/personal-professional-development`,
          title: `${PAGE_TITLE} - Hogeschool PXL | Roth Samnang Visothipong`,
          description: PAGE_DESCRIPTION,
          type: 'website',
          siteName: 'Visothipong Portfolio',
        }}
        additionalMetaTags={[
          {
            name: 'keywords',
            content:
              'Personal and Professional Development, PPD, PXL, Hogeschool PXL, Coaching Session, GRROW Model, Executive Functions, Visothipong, រ័ត្ន សំណាងវិសុទ្ធិពង្ស, Belgium, Master of Education',
          },
        ]}
      />
      <Container data-aos='fade-up'>
        <BackButton url='/pxl' />
        <PageHeading title={PAGE_TITLE} description={PAGE_DESCRIPTION} />

        {/* Structured Coaching Sessions */}
        <section className='mt-6 space-y-4'>
          <SectionHeading
            title='PXL Coaching Sessions (GRROW Portfolio)'
            icon={<HiAcademicCap className='mr-1' />}
          />
          <SectionSubHeading>
            <p className='dark:text-neutral-400'>
              Formal preparation portfolios for Coaching Sessions 1 &amp; 2 at
              PXL-Education.
            </p>
          </SectionSubHeading>

          <div className='grid grid-cols-1 items-stretch gap-5 pt-1 sm:grid-cols-2'>
            <SessionCard
              title='Coaching Session 1 — Executive Functions & Teacher Competences'
              description='Self-assessment across Planning, Organization, Time Management, Working Memory & Metacognition, 10 Flemish Basic Competences, and GRROW learning goals.'
              author='Roth Samnang Visothipong'
              subtitle='Hogeschool PXL · Preparation for Coaching Session 1'
              href='/pxl/personal-professional-development/session-1'
            />
            <SessionCard
              title='Coaching Session 2 — Belgian Classroom Observation & "Mime & Model"'
              description='Field reflections from observing classroom teaching in Belgium: non-verbal cues, visual instruction, checking for understanding, and STEM lab action plan.'
              author='Roth Samnang Visothipong'
              subtitle='Hogeschool PXL · Preparation for Coaching Session 2'
              href='/pxl/personal-professional-development/session-2'
            />
          </div>
        </section>

        <Breakline className='my-10' />

        {/* Reflective PPD Posts from Database */}
        <section className='space-y-5'>
          <SectionHeading
            title='PPD Reflections & Academic Growth Journals'
            icon={<HiBookOpen className='mr-1' />}
          />
          <SectionSubHeading>
            <p className='dark:text-neutral-400'>
              In-depth reflections on Digital Education, Universal Design for
              Learning, intercultural teamwork, and educator growth in Belgium.
            </p>
          </SectionSubHeading>

          <div className='grid grid-cols-1 items-stretch gap-5 pt-2 sm:grid-cols-2 xl:grid-cols-3'>
            {!isValidating ? (
              posts.map((post: PPDPostItemProps) => (
                <motion.div
                  key={post.id}
                  className='flex h-full'
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.25 }}
                >
                  <PPDCard {...post} />
                </motion.div>
              ))
            ) : (
              <>
                {new Array(3).fill(0).map((_, index) => (
                  <div
                    key={index}
                    className='h-[360px] animate-pulse rounded-xl bg-neutral-200 dark:bg-neutral-800'
                  />
                ))}
              </>
            )}
          </div>

          {!isValidating && data?.status && totalPages > 1 && (
            <Pagination
              totalPages={totalPages}
              currentPage={page}
              onPageChange={handlePageChange}
            />
          )}

          {!isValidating && posts.length === 0 && (
            <EmptyState message='Reflections are being loaded.' />
          )}
        </section>
      </Container>
    </>
  );
};

export default PersonalProfessionalDevelopment;
