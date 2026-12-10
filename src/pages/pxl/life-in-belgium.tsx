import { GetStaticProps, NextPage } from 'next';
import Link from 'next/link';
import { NextSeo } from 'next-seo';
import {
  HiAcademicCap,
  HiArrowRight,
  HiClock,
  HiCode,
  HiGlobeAlt,
  HiLightBulb,
  HiLocationMarker,
  HiSparkles,
  HiUserGroup,
} from 'react-icons/hi';

import BackButton from '@/common/components/elements/BackButton';
import Breakline from '@/common/components/elements/Breakline';
import Card from '@/common/components/elements/Card';
import Container from '@/common/components/elements/Container';
import Image from '@/common/components/elements/Image';
import PageHeading from '@/common/components/elements/PageHeading';
import SectionHeading from '@/common/components/elements/SectionHeading';
import SectionSubHeading from '@/common/components/elements/SectionSubHeading';
import { Tabs } from '@/common/components/elements/Tabs';

const PAGE_TITLE = 'Life & Education in Belgium';
const PAGE_DESCRIPTION =
  'Five transformative months in Hasselt, Belgium (Feb – Jun 2025) — studying Digital Education at Hogeschool PXL, observing Flemish classrooms, cycling every day, and bridging European pedagogy with Cambodia’s EdTech ecosystem.';

const QUICK_FACTS = [
  {
    label: 'Exchange Period',
    value: 'Feb – Jun 2025',
    detail: 'Winter-to-Spring Semester',
    icon: <HiClock className='h-5 w-5 text-sky-600 dark:text-sky-400' />,
    bg: 'bg-sky-50 dark:bg-sky-950/40',
  },
  {
    label: 'City & Campus',
    value: 'Hasselt, Belgium',
    detail: 'Hogeschool PXL (PXL-Education)',
    icon: (
      <HiLocationMarker className='h-5 w-5 text-amber-600 dark:text-amber-400' />
    ),
    bg: 'bg-amber-50 dark:bg-amber-950/40',
  },
  {
    label: 'Academic Track',
    value: 'Digital Education',
    detail: 'M.Ed. Exchange (RUPP × PXL)',
    icon: (
      <HiAcademicCap className='h-5 w-5 text-indigo-600 dark:text-indigo-400' />
    ),
    bg: 'bg-indigo-50 dark:bg-indigo-950/40',
  },
  {
    label: 'Dual Time Zones',
    value: '+5 / +6 Hours',
    detail: 'CET Hasselt ↔ ICT Phnom Penh',
    icon: <HiCode className='h-5 w-5 text-emerald-600 dark:text-emerald-400' />,
    bg: 'bg-emerald-50 dark:bg-emerald-950/40',
  },
];

const SEMESTER_TIMELINE = [
  {
    month: 'February 2025',
    title: 'Arrival in Flanders, Frosty Mornings & Campus Orientation',
    description:
      'Transitioned overnight from 34°C Phnom Penh to crisp Belgian winter mornings in Hasselt. Completed international student onboarding at Hogeschool PXL, picked up a daily commuter bicycle, and learned to navigate Dutch signage, campus platforms, and Limburg’s cycling boulevards.',
    tag: 'Adaptation & Onboarding',
  },
  {
    month: 'March 2025',
    title: 'Digital Education Seminars & PPD Coaching Session 1',
    description:
      'Immersed in PXL-Education’s practice-oriented seminars on digital didactics, formative assessment, and instructional design. Audited my own Executive Functions and mapped my teaching profile against the 10 Flemish Basic Competences using the GRROW coaching model.',
    tag: 'Academic Foundation',
  },
  {
    month: 'April 2025',
    title: 'Belgian Classroom Observations & Visual Pedagogy',
    description:
      'Observed live classroom teaching in Belgium, studying how Flemish educators manage transitions without raising their voices — using non-verbal signals, "Mime & Model" visual demonstrations, checks for understanding, and timed autonomous work.',
    tag: 'Field Observation',
  },
  {
    month: 'May 2025',
    title: 'Universal Design for Learning & European Cultural Journeys',
    description:
      'Connected Universal Design for Learning (UDL) principles directly to software UX architecture for SLP EdTech v3.0. Explored Leuven, Brussels, Ghent, Antwerp, and Bruges by train with fellow international classmates during Belgium’s bright spring evenings.',
    tag: 'Synthesis & Culture',
  },
  {
    month: 'June 2025',
    title: 'Final Reflections, PPD Session 2 & Returning to Cambodia',
    description:
      'Completed Coaching Session 2 and final Digital Education presentations at PXL, returning to the Royal University of Phnom Penh (graduating M.Ed. with Grade A) with concrete pedagogical patterns now powering slp.fedrupp.org across Cambodia.',
    tag: 'Impact & Handover',
  },
];

const IMPACT_BRIDGES = [
  {
    title: 'Visual, Low-Friction Onboarding ("Mime & Model" in UI)',
    belgiumInsight:
      'In Belgian classrooms, teachers never rely on long verbal explanations alone — they pair visual cues with quick checks for understanding before students begin.',
    cambodiaApplication:
      'Redesigned student and teacher flows on slp.fedrupp.org with visual step-by-step cues, QR-card sign-in, and clear Khmer progress indicators for first-time smartphone users.',
  },
  {
    title: 'Self-Regulated Learning Over Passive Content',
    belgiumInsight:
      'PXL’s Digital Education curriculum emphasizes executive functions, learner autonomy, and timely formative feedback rather than static lecture slides.',
    cambodiaApplication:
      'Expanded SLP EdTech v3.0 self-learning pathways with structured competency checkpoints, instant item-level rationales, and remedial recommendations.',
  },
  {
    title: 'Teacher Autonomy Supported by Actionable Analytics',
    belgiumInsight:
      'Flemish teachers enjoy strong pedagogical trust; digital tools succeed when they save preparation time and highlight which learners need support.',
    cambodiaApplication:
      'Built concise classroom mastery views and GEIP / Model School Standard dashboards that give school principals and teachers clear decisions instead of raw spreadsheets.',
  },
  {
    title: 'Reflective Coaching Culture in Technical Workshops',
    belgiumInsight:
      'PPD coaching sessions at PXL used structured reflection (Goal, Reality, Resources, Options, Will Do) to turn honest self-assessment into concrete action.',
    cambodiaApplication:
      'Integrated peer reflection and hands-on practice scenarios into our 16 nationwide Training-of-Trainers (ToT) workshops with MoEYS educators.',
  },
];

const LifeInBelgiumPage: NextPage = () => {
  const siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL || 'https://pongpofolio-s6n8.vercel.app';
  const canonicalUrl = `${siteUrl}/pxl/life-in-belgium`;

  const chapterTabs = [
    {
      label: 'Education at PXL',
      children: (
        <div className='space-y-6'>
          <div className='grid gap-6 lg:grid-cols-12 lg:items-center'>
            <div className='lg:col-span-5'>
              <div className='relative aspect-[16/9] w-full overflow-hidden rounded-xl border border-neutral-200 bg-neutral-900 dark:border-neutral-800'>
                <Image
                  src='/images/pxl/digital-education-seminar.svg'
                  alt='Digital Education interactive seminar studio at Hogeschool PXL'
                  fill
                  className='object-cover'
                />
              </div>
            </div>
            <div className='space-y-3 lg:col-span-7'>
              <span className='inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300'>
                <HiAcademicCap className='h-4 w-4' />
                PXL-Education · Hasselt
              </span>
              <h3 className='text-xl font-bold text-neutral-900 dark:text-neutral-100'>
                Practice-Oriented Digital Education in Flanders
              </h3>
              <p className='text-sm leading-relaxed text-neutral-600 dark:text-neutral-300'>
                Coming from a software engineering background (B.Eng.) into my
                Master of Education (M.Ed.) exchange from the{' '}
                <strong>Royal University of Phnom Penh</strong>, studying at{' '}
                <strong>
                  PXL University of Applied Sciences and Arts (Hogeschool PXL)
                </strong>{' '}
                reshuffled how I think about learning. Instead of treating
                educational technology as a software checklist, lecturers at PXL
                framed every digital tool around a pedagogical question:{' '}
                <em>
                  &ldquo;How does this Choice support cognitive clarity,
                  inclusion, and active student thinking?&rdquo;
                </em>
              </p>
              <p className='text-sm leading-relaxed text-neutral-600 dark:text-neutral-300'>
                Classes were intimate, dialogue-driven workshops. Lecturers
                acted as coaches rather than distant authorities — encouraging
                us to debate, prototype lesson interventions, and openly examine
                where a classroom activity fell short.
              </p>
            </div>
          </div>

          <div className='grid gap-4 md:grid-cols-3'>
            <div className='rounded-xl border border-neutral-200/80 bg-neutral-50/70 p-5 dark:border-neutral-800 dark:bg-neutral-900/60'>
              <h4 className='font-semibold text-neutral-900 dark:text-neutral-100'>
                Universal Design for Learning (UDL)
              </h4>
              <p className='mt-2 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400'>
                Designing multiple means of engagement, representation, and
                expression so diverse learners succeed without needing special
                workarounds.
              </p>
            </div>
            <div className='rounded-xl border border-neutral-200/80 bg-neutral-50/70 p-5 dark:border-neutral-800 dark:bg-neutral-900/60'>
              <h4 className='font-semibold text-neutral-900 dark:text-neutral-100'>
                10 Flemish Teacher Competences
              </h4>
              <p className='mt-2 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400'>
                Benchmarking growth across Supervisor of Learning, Educator,
                Content Expert, Organizer, Innovator &amp; Researcher, and
                Collaborative Partner.
              </p>
            </div>
            <div className='rounded-xl border border-neutral-200/80 bg-neutral-50/70 p-5 dark:border-neutral-800 dark:bg-neutral-900/60'>
              <h4 className='font-semibold text-neutral-900 dark:text-neutral-100'>
                Live Belgian School Observations
              </h4>
              <p className='mt-2 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400'>
                Observing calm non-verbal classroom management, visual
                scaffolding, and structured transitions inside real classrooms
                in Belgium.
              </p>
            </div>
          </div>
        </div>
      ),
    },
    {
      label: 'Daily Life in Hasselt',
      children: (
        <div className='space-y-6'>
          <div className='grid gap-6 lg:grid-cols-12 lg:items-center'>
            <div className='lg:col-span-5'>
              <div className='relative aspect-[16/9] w-full overflow-hidden rounded-xl border border-neutral-200 bg-neutral-900 dark:border-neutral-800'>
                <Image
                  src='/images/pxl/european-student-journey.svg'
                  alt='European student rail and cycling network centered in Hasselt, Belgium'
                  fill
                  className='object-cover'
                />
              </div>
            </div>
            <div className='space-y-3 lg:col-span-7'>
              <span className='inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-700 dark:bg-amber-950/60 dark:text-amber-300'>
                <HiGlobeAlt className='h-4 w-4' />
                Limburg · Flanders · Europe
              </span>
              <h3 className='text-xl font-bold text-neutral-900 dark:text-neutral-100'>
                Cycling, Seasons &amp; Community in a Belgian University Town
              </h3>
              <p className='text-sm leading-relaxed text-neutral-600 dark:text-neutral-300'>
                Hasselt — the capital of Belgium&apos;s Limburg province —
                turned out to be an ideal city to live and study in. Compact,
                safe, and built around cyclists and pedestrians, everything from
                the PXL campus buildings and library to supermarkets and the
                historic Grote Markt was fifteen minutes away on two wheels.
              </p>
              <p className='text-sm leading-relaxed text-neutral-600 dark:text-neutral-300'>
                Living through the seasonal shift from crisp February mornings
                (my first real winter commute!) into golden May and June
                evenings — when daylight stretched past 9:30 PM — gave daily
                student life a rhythm completely different from Phnom Penh.
              </p>
            </div>
          </div>

          <div className='grid gap-4 md:grid-cols-3'>
            <div className='rounded-xl border border-neutral-200/80 bg-neutral-50/70 p-5 dark:border-neutral-800 dark:bg-neutral-900/60'>
              <h4 className='font-semibold text-neutral-900 dark:text-neutral-100'>
                Cycling Culture &amp; Canal Paths
              </h4>
              <p className='mt-2 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400'>
                Commuting in rain jackets and winter gloves in February, then
                riding under blooming trees along Hasselt&apos;s Groene
                Boulevard and Albert Canal in spring.
              </p>
            </div>
            <div className='rounded-xl border border-neutral-200/80 bg-neutral-50/70 p-5 dark:border-neutral-800 dark:bg-neutral-900/60'>
              <h4 className='font-semibold text-neutral-900 dark:text-neutral-100'>
                Football, Coffee &amp; Campus Meals
              </h4>
              <p className='mt-2 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400'>
                Sharing stories at PXL&apos;s famous student restaurant, playing
                casual football to recharge, and discovering Belgian waffles,
                fries, and cozy study cafés.
              </p>
            </div>
            <div className='rounded-xl border border-neutral-200/80 bg-neutral-50/70 p-5 dark:border-neutral-800 dark:bg-neutral-900/60'>
              <h4 className='font-semibold text-neutral-900 dark:text-neutral-100'>
                Weekend Rail Trips Across Belgium
              </h4>
              <p className='mt-2 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400'>
                Exploring Brussels, Leuven, Ghent, Antwerp, and Bruges on
                weekend youth train tickets — experiencing Europe&apos;s
                multilingual heritage firsthand.
              </p>
            </div>
          </div>
        </div>
      ),
    },
    {
      label: 'Engineering Across 2 Time Zones',
      children: (
        <div className='space-y-6'>
          <div className='grid gap-6 lg:grid-cols-12 lg:items-center'>
            <div className='lg:col-span-5'>
              <div className='relative aspect-[16/9] w-full overflow-hidden rounded-xl border border-neutral-200 bg-neutral-900 dark:border-neutral-800'>
                <Image
                  src='/images/pxl/two-timezones-coding.svg'
                  alt='Dual timezone workflow between Hasselt CET and Phnom Penh ICT'
                  fill
                  className='object-cover'
                />
              </div>
            </div>
            <div className='space-y-3 lg:col-span-7'>
              <span className='inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300'>
                <HiCode className='h-4 w-4' />
                7:00 AM Hasselt = 1:00 PM Phnom Penh
              </span>
              <h3 className='text-xl font-bold text-neutral-900 dark:text-neutral-100'>
                Studying Full-Time in Belgium While Shipping National EdTech in
                Cambodia
              </h3>
              <p className='text-sm leading-relaxed text-neutral-600 dark:text-neutral-300'>
                Throughout my exchange semester in Belgium, my responsibilities
                supporting Cambodia&apos;s{' '}
                <a
                  href='https://slp.fedrupp.org'
                  target='_blank'
                  rel='noopener noreferrer'
                  className='font-semibold text-indigo-600 underline decoration-indigo-300 underline-offset-4 hover:text-indigo-500 dark:text-indigo-400'
                >
                  MoEYS EdTech / SLP platform (slp.fedrupp.org)
                </a>{' '}
                continued. Because Cambodia sits 5 to 6 hours ahead of Belgium,
                early mornings in Hasselt aligned with early afternoon in Phnom
                Penh.
              </p>
              <p className='text-sm leading-relaxed text-neutral-600 dark:text-neutral-300'>
                That overlap created a rare feedback loop: I reviewed Go
                microservice releases, Next.js dashboards, and Flutter mobile
                updates over morning coffee before cycling to PXL — then spent
                the afternoon debating digital pedagogy with European educators
                and testing how those exact ideas could improve our next sprint.
              </p>
            </div>
          </div>

          <div className='grid gap-4 md:grid-cols-3'>
            <div className='rounded-xl border border-neutral-200/80 bg-neutral-50/70 p-5 dark:border-neutral-800 dark:bg-neutral-900/60'>
              <h4 className='font-semibold text-neutral-900 dark:text-neutral-100'>
                Disciplined Executive Functioning
              </h4>
              <p className='mt-2 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400'>
                Time-blocking deep engineering reviews in the morning, PXL
                classes midday, and quiet reading or campus walks in the
                evening.
              </p>
            </div>
            <div className='rounded-xl border border-neutral-200/80 bg-neutral-50/70 p-5 dark:border-neutral-800 dark:bg-neutral-900/60'>
              <h4 className='font-semibold text-neutral-900 dark:text-neutral-100'>
                Async-First Team Documentation
              </h4>
              <p className='mt-2 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400'>
                Working 9,500 km away sharpened my API specs, architecture
                notes, and PR reviews so teammates in Phnom Penh never waited on
                time zones.
              </p>
            </div>
            <div className='rounded-xl border border-neutral-200/80 bg-neutral-50/70 p-5 dark:border-neutral-800 dark:bg-neutral-900/60'>
              <h4 className='font-semibold text-neutral-900 dark:text-neutral-100'>
                Immediate Research-to-Production Loop
              </h4>
              <p className='mt-2 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400'>
                Pedagogical principles learned at PXL directly shaped the
                architecture of SLP EdTech v3.0 when I returned to lead the team
                in August 2025.
              </p>
            </div>
          </div>
        </div>
      ),
    },
  ];

  return (
    <>
      <NextSeo
        title={`${PAGE_TITLE} - Hogeschool PXL | Visothipong`}
        description={PAGE_DESCRIPTION}
        canonical={canonicalUrl}
        openGraph={{
          url: canonicalUrl,
          title: `${PAGE_TITLE} - Hogeschool PXL | Roth Samnang Visothipong`,
          description: PAGE_DESCRIPTION,
          type: 'article',
          siteName: 'Visothipong Portfolio',
          images: [
            {
              url: `${siteUrl}/images/pxl/hasselt-campus-cycling.svg`,
              width: 1200,
              height: 675,
              alt: 'Life and Digital Education at Hogeschool PXL in Hasselt, Belgium',
            },
          ],
        }}
        additionalMetaTags={[
          {
            name: 'keywords',
            content:
              'Life in Belgium, Hasselt, Hogeschool PXL, PXL University of Applied Sciences and Arts, Digital Education, Roth Samnang Visothipong, រ័ត្ន សំណាងវិសុទ្ធិពង្ស, RUPP Master of Education, Cambodian Student in Belgium, Flanders Education',
          },
        ]}
      />

      <Container data-aos='fade-up'>
        <BackButton url='/pxl' />
        <PageHeading title={PAGE_TITLE} description={PAGE_DESCRIPTION} />

        {/* Hero Split Card */}
        <Card className='mt-6 overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-sm dark:border-neutral-800 dark:bg-neutral-900'>
          <div className='grid lg:grid-cols-12'>
            <div className='relative aspect-[16/9] w-full bg-neutral-900 lg:col-span-6 lg:aspect-auto lg:min-h-[300px]'>
              <Image
                src='/images/pxl/hasselt-campus-cycling.svg'
                alt='Hasselt Belgian townhouses, bicycle lane, and Hogeschool PXL pavilion'
                fill
                className='object-cover'
                priority
              />
            </div>
            <div className='flex flex-col justify-center space-y-4 p-6 sm:p-8 lg:col-span-6'>
              <div className='flex flex-wrap items-center gap-2'>
                <span className='rounded-full bg-indigo-100 px-3 py-1 text-xs font-semibold text-indigo-800 dark:bg-indigo-900/40 dark:text-indigo-300'>
                  M.Ed. International Exchange
                </span>
                <span className='rounded-full bg-neutral-100 px-3 py-1 text-xs font-medium text-neutral-700 dark:bg-neutral-800 dark:text-neutral-300'>
                  Hasselt, Flanders 🇧🇪 ↔ Phnom Penh 🇰🇭
                </span>
              </div>

              <h2 className='text-2xl font-bold leading-snug text-neutral-900 dark:text-neutral-100'>
                Where Software Engineering Met Flemish Classroom Pedagogy
              </h2>

              <p className='text-sm leading-relaxed text-neutral-600 dark:text-neutral-300'>
                From February to June 2025, I spent an international exchange
                semester at{' '}
                <strong>
                  PXL University of Applied Sciences and Arts (Hogeschool PXL)
                </strong>{' '}
                in Hasselt, Belgium, specializing in{' '}
                <strong>Digital Education</strong> as part of my Master of
                Education at the Royal University of Phnom Penh. Living in
                Flanders taught me as much outside the lecture hall as inside it
                — from cycling through frosty mornings to seeing how trust-based
                schools empower both teachers and students.
              </p>

              <div className='flex flex-wrap gap-3 pt-1'>
                <Link
                  href='/pxl/personal-professional-development'
                  className='inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-indigo-500'
                >
                  <span>Explore PPD Portfolio</span>
                  <HiArrowRight className='h-4 w-4' />
                </Link>
                <Link
                  href='/pxl/the-internationalist'
                  className='inline-flex items-center gap-2 rounded-lg border border-neutral-300 px-4 py-2 text-xs font-semibold text-neutral-700 transition hover:bg-neutral-100 dark:border-neutral-700 dark:text-neutral-200 dark:hover:bg-neutral-800'
                >
                  <span>Read Comparative Essays</span>
                  <HiArrowRight className='h-4 w-4' />
                </Link>
              </div>
            </div>
          </div>
        </Card>

        {/* Quick Facts Strip */}
        <div className='mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4'>
          {QUICK_FACTS.map((fact) => (
            <Card
              key={fact.label}
              className='rounded-xl border border-neutral-200/80 bg-white p-4 shadow-sm dark:border-neutral-800 dark:bg-neutral-900'
            >
              <div className='flex items-start gap-3'>
                <div
                  className={`flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg ${fact.bg}`}
                >
                  {fact.icon}
                </div>
                <div>
                  <p className='text-xs font-medium text-neutral-500 dark:text-neutral-400'>
                    {fact.label}
                  </p>
                  <p className='mt-0.5 text-base font-bold text-neutral-900 dark:text-neutral-100'>
                    {fact.value}
                  </p>
                  <p className='text-xs text-neutral-500 dark:text-neutral-400'>
                    {fact.detail}
                  </p>
                </div>
              </div>
            </Card>
          ))}
        </div>

        <Breakline className='my-10' />

        {/* Deep-Dive Chapters (Tabs) */}
        <section className='space-y-4'>
          <SectionHeading
            title='Three Dimensions of My Semester in Belgium'
            icon={<HiSparkles className='mr-1' />}
          />
          <SectionSubHeading>
            <p className='dark:text-neutral-400'>
              Switch tabs to explore academic seminars at PXL-Education, daily
              student life in Hasselt, and working across two time zones.
            </p>
          </SectionSubHeading>

          <div className='pt-2'>
            <Tabs tabs={chapterTabs} />
          </div>
        </section>

        <Breakline className='my-10' />

        {/* Month-by-Month Timeline */}
        <section className='space-y-5'>
          <SectionHeading
            title='Semester Timeline (February – June 2025)'
            icon={<HiClock className='mr-1' />}
          />
          <SectionSubHeading>
            <p className='dark:text-neutral-400'>
              How five months in Flanders unfolded from winter arrival to final
              portfolio synthesis.
            </p>
          </SectionSubHeading>

          <div className='space-y-4 pt-2'>
            {SEMESTER_TIMELINE.map((item, idx) => (
              <Card
                key={item.month}
                className='rounded-xl border border-neutral-200/80 bg-white p-5 shadow-sm transition-colors hover:border-indigo-300 dark:border-neutral-800 dark:bg-neutral-900 dark:hover:border-indigo-800'
              >
                <div className='flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between'>
                  <div className='flex items-start gap-4'>
                    <div className='flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-indigo-100 text-sm font-bold text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300'>
                      {idx + 1}
                    </div>
                    <div className='space-y-1.5'>
                      <div className='flex flex-wrap items-center gap-2'>
                        <span className='text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400'>
                          {item.month}
                        </span>
                        <span className='rounded-full bg-neutral-100 px-2.5 py-0.5 text-[11px] font-medium text-neutral-600 dark:bg-neutral-800 dark:text-neutral-300'>
                          {item.tag}
                        </span>
                      </div>
                      <h3 className='text-base font-semibold text-neutral-900 dark:text-neutral-100'>
                        {item.title}
                      </h3>
                      <p className='text-sm leading-relaxed text-neutral-600 dark:text-neutral-400'>
                        {item.description}
                      </p>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </section>

        <Breakline className='my-10' />

        {/* Bridging Belgium Back to Cambodia */}
        <section className='space-y-5'>
          <SectionHeading
            title='What I Brought Back to Cambodia’s EdTech Ecosystem'
            icon={<HiLightBulb className='mr-1' />}
          />
          <SectionSubHeading>
            <p className='dark:text-neutral-400'>
              Translating Flemish pedagogical principles into national-scale
              engineering on{' '}
              <a
                href='https://slp.fedrupp.org'
                target='_blank'
                rel='noopener noreferrer'
                className='font-medium text-indigo-600 hover:underline dark:text-indigo-400'
              >
                slp.fedrupp.org
              </a>
              .
            </p>
          </SectionSubHeading>

          <div className='grid gap-5 pt-2 md:grid-cols-2'>
            {IMPACT_BRIDGES.map((bridge) => (
              <Card
                key={bridge.title}
                className='flex flex-col justify-between rounded-xl border border-neutral-200/80 bg-white p-6 shadow-sm dark:border-neutral-800 dark:bg-neutral-900'
              >
                <div className='space-y-4'>
                  <h3 className='text-lg font-semibold text-neutral-900 dark:text-neutral-100'>
                    {bridge.title}
                  </h3>
                  <div className='rounded-lg border-l-4 border-sky-500 bg-sky-50/60 p-3.5 dark:bg-sky-950/30'>
                    <p className='text-[11px] font-bold uppercase tracking-wider text-sky-700 dark:text-sky-300'>
                      Observed in Belgium (Hogeschool PXL)
                    </p>
                    <p className='mt-1 text-sm leading-relaxed text-neutral-700 dark:text-neutral-300'>
                      {bridge.belgiumInsight}
                    </p>
                  </div>
                  <div className='rounded-lg border-l-4 border-emerald-500 bg-emerald-50/60 p-3.5 dark:bg-emerald-950/30'>
                    <p className='text-[11px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-300'>
                      Applied in Cambodia (MoEYS / SLP EdTech)
                    </p>
                    <p className='mt-1 text-sm leading-relaxed text-neutral-700 dark:text-neutral-300'>
                      {bridge.cambodiaApplication}
                    </p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </section>

        {/* Bottom Navigation Banner */}
        <Card className='mt-10 rounded-2xl border border-neutral-200 bg-neutral-50 p-6 dark:border-neutral-800 dark:bg-neutral-900/80 sm:p-8'>
          <div className='flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center'>
            <div className='space-y-1'>
              <div className='flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-400'>
                <HiUserGroup className='h-4 w-4' />
                <span>Continue Exploring Hogeschool PXL</span>
              </div>
              <h3 className='text-lg font-bold text-neutral-900 dark:text-neutral-100'>
                Read My Coaching Portfolios &amp; Internationalist Reflections
              </h3>
              <p className='text-sm text-neutral-600 dark:text-neutral-400'>
                Dive into full PPD reflection posts, Coaching Sessions 1 &amp;
                2, or comparative essays on Belgian and Cambodian education.
              </p>
            </div>
            <div className='flex flex-wrap gap-3'>
              <Link
                href='/pxl/personal-professional-development'
                className='inline-flex items-center gap-1.5 rounded-lg bg-neutral-900 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-neutral-700 dark:bg-white dark:text-neutral-900 dark:hover:bg-neutral-200'
              >
                <span>PPD Growth Portfolio</span>
                <HiArrowRight className='h-4 w-4' />
              </Link>
              <Link
                href='/pxl/the-internationalist'
                className='inline-flex items-center gap-1.5 rounded-lg border border-neutral-300 bg-white px-4 py-2.5 text-xs font-semibold text-neutral-800 transition hover:bg-neutral-100 dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-100 dark:hover:bg-neutral-700'
              >
                <span>The Internationalist</span>
                <HiArrowRight className='h-4 w-4' />
              </Link>
            </div>
          </div>
        </Card>
      </Container>
    </>
  );
};

export default LifeInBelgiumPage;

export const getStaticProps: GetStaticProps = async () => {
  return {
    props: {},
    revalidate: 60,
  };
};
