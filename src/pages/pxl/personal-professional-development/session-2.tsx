import {
  CheckSquare,
  ClipboardList,
  Copy,
  Eye,
  Lightbulb,
  Target,
  Upload,
} from 'lucide-react';
import { NextSeo } from 'next-seo';
import React from 'react';

import BackButton from '@/common/components/elements/BackButton';
import Container from '@/common/components/elements/Container';
import PageHeading from '@/common/components/elements/PageHeading';

const PAGE_TITLE = 'Coaching Session 2 — PPD Growth Portfolio';
const PAGE_DESCRIPTION =
  'Preparation for Coaching Session 2 at Hogeschool PXL — Belgian classroom observation reflections, the "Mime & Model" instructional routine, and GRROW action plan.';

export default function Session2() {
  const siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL || 'https://pongpofolio-s6n8.vercel.app';

  return (
    <>
      <NextSeo
        title={`${PAGE_TITLE} - Visothipong`}
        description={PAGE_DESCRIPTION}
        canonical={`${siteUrl}/pxl/personal-professional-development/session-2`}
      />
      <Container data-aos='fade-up'>
        <BackButton url='/pxl/personal-professional-development' />
        <PageHeading title={PAGE_TITLE} description={PAGE_DESCRIPTION} />

        <div className='mx-auto max-w-4xl pt-4'>
          {/* Header */}
          <header className='mb-10 text-center'>
            <h1 className='text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-100 sm:text-4xl'>
              PPD Growth Portfolio
            </h1>
            <p className='mt-3 text-xl font-semibold text-indigo-600 dark:text-indigo-400'>
              Roth Samnang Visothipong
            </p>
            <p className='mt-1.5 text-base text-slate-500 dark:text-slate-400'>
              Preparation for Coaching Session 2 · Hogeschool PXL, Belgium
            </p>
          </header>

          {/* Instructions Card */}
          <div className='mb-10 rounded-xl border border-indigo-100 bg-indigo-50/80 p-6 text-center shadow-sm dark:border-indigo-900/60 dark:bg-indigo-950/30'>
            <h2 className='mb-2 text-sm font-bold uppercase tracking-wide text-indigo-900 dark:text-indigo-200'>
              Coaching Portfolio Submission
            </h2>
            <p className='mb-6 font-medium text-indigo-800 dark:text-indigo-300'>
              Prepared for PXL-Education coaching dialogue (Blackboard &amp;
              OneNote portfolio).
            </p>
            <div className='flex flex-col justify-center gap-4 sm:flex-row'>
              <div className='flex items-center justify-center gap-2 rounded-lg border border-indigo-100 bg-white px-5 py-3 font-medium text-indigo-600 shadow-sm dark:border-indigo-800 dark:bg-neutral-900 dark:text-indigo-300'>
                <Upload size={18} />
                <span>1. Uploaded to BB folder</span>
              </div>
              <div className='flex items-center justify-center gap-2 rounded-lg border border-indigo-100 bg-white px-5 py-3 font-medium text-indigo-600 shadow-sm dark:border-indigo-800 dark:bg-neutral-900 dark:text-indigo-300'>
                <Copy size={18} />
                <span>2. Synced to OneNote</span>
              </div>
            </div>
          </div>

          {/* 1. REALITY */}
          <section className='mb-8 rounded-xl border border-slate-200/80 bg-white p-6 shadow-sm dark:border-neutral-800 dark:bg-neutral-900 sm:p-8'>
            <div className='mb-6 flex items-center gap-3 border-b border-slate-100 pb-4 dark:border-neutral-800'>
              <ClipboardList
                className='text-indigo-600 dark:text-indigo-400'
                size={26}
              />
              <h2 className='text-xl font-bold text-slate-800 dark:text-slate-100 sm:text-2xl'>
                1. Reality - Where are you today?
              </h2>
            </div>

            <div className='mb-8'>
              <p className='mb-2 font-medium italic text-slate-500 dark:text-slate-400'>
                Where do you currently stand in your competences (Organizer
                &amp; Supervisor)?
              </p>
              <div className='border-l-4 border-indigo-500 py-1 pl-5'>
                <p className='text-base leading-relaxed text-slate-700 dark:text-slate-300'>
                  Honestly, things didn&apos;t go exactly as planned. I aimed to
                  improve as an Organizer and Supervisor of Learning by watching
                  a STEM class, but I ended up observing a friend who teaches
                  English to primary kids instead. Surprisingly, it was really
                  helpful. I saw how incredibly clear and strict she has to be
                  with instructions. It made me realize that while I have
                  experience with older students, I&apos;m still just
                  &ldquo;Good, but not strong yet.&rdquo; I need to learn how to
                  mix that high school experience with the structured clarity I
                  saw in the primary classroom.
                </p>
              </div>
            </div>

            <div className='mb-8'>
              <p className='mb-2 font-medium italic text-slate-500 dark:text-slate-400'>
                What actions have you taken to work towards this learning goal?
              </p>
              <div className='border-l-4 border-indigo-500 py-1 pl-5'>
                <p className='text-base leading-relaxed text-slate-700 dark:text-slate-300'>
                  Since I couldn&apos;t find a stranger to observe, I used my
                  own network. I sat in on my friend&apos;s classes here in
                  Belgium. I didn&apos;t just watch passively, though; I spent
                  time comparing what she did with how I used to teach high
                  school back home, specifically looking for differences in how
                  we handle the class.
                </p>
              </div>
            </div>

            <div>
              <p className='mb-2 font-medium italic text-slate-500 dark:text-slate-400'>
                How did you experience the observations? Did you encounter
                yourself?
              </p>
              <div className='border-l-4 border-indigo-500 py-1 pl-5'>
                <p className='text-base leading-relaxed text-slate-700 dark:text-slate-300'>
                  It was a bit of an eye-opener. I&apos;ll admit, at first I
                  thought, &ldquo;What can primary English teach me about high
                  school Science?&rdquo; But I was wrong. Classroom management
                  is universal. I saw my friend use these little non-verbal cues
                  to get silence, and it worked instantly. It made me look at
                  myself and realize that in the past, I often assumed teenagers
                  understood me the first time. Watching the little kids made me
                  realize the value of breaking things down step-by-step—which
                  is actually super important for safety in a STEM lab.
                </p>
              </div>
            </div>
          </section>

          {/* STEP BY STEP EXAMPLE */}
          <section className='mb-8 rounded-xl bg-gradient-to-br from-indigo-600 to-indigo-800 p-6 text-white shadow-md sm:p-8'>
            <div className='mb-6 flex items-center gap-3 border-b border-indigo-400/50 pb-4'>
              <Eye className='text-indigo-200' size={26} />
              <h2 className='text-xl font-bold sm:text-2xl'>
                Observation Spotlight: The &ldquo;Mime &amp; Model&rdquo;
                Technique
              </h2>
            </div>

            <p className='mb-6 text-base text-indigo-100'>
              This is the specific step-by-step routine I observed in Belgium to
              transition smoothly from listening to active work — a pattern I am
              adapting for STEM labs and digital classroom onboarding.
            </p>

            <div className='space-y-6'>
              <div className='flex gap-4'>
                <div className='mt-0.5 flex-shrink-0'>
                  <div className='flex h-8 w-8 items-center justify-center rounded-full border border-indigo-300 bg-indigo-500 text-sm font-bold'>
                    1
                  </div>
                </div>
                <div>
                  <h3 className='mb-1 text-lg font-bold text-white'>
                    The Non-Verbal Signal
                  </h3>
                  <p className='text-sm leading-relaxed text-indigo-100 sm:text-base'>
                    She didn&apos;t shout. She just raised her hand and waited.
                    The students saw the signal, stopped talking, and raised
                    their hands too. The room went silent in 5 seconds without a
                    word spoken.
                  </p>
                </div>
              </div>

              <div className='flex gap-4'>
                <div className='mt-0.5 flex-shrink-0'>
                  <div className='flex h-8 w-8 items-center justify-center rounded-full border border-indigo-300 bg-indigo-500 text-sm font-bold'>
                    2
                  </div>
                </div>
                <div>
                  <h3 className='mb-1 text-lg font-bold text-white'>
                    Visual Instruction
                  </h3>
                  <p className='text-sm leading-relaxed text-indigo-100 sm:text-base'>
                    Instead of just saying &ldquo;Open your red book,&rdquo; she
                    held the red book high in the air. She pointed to the cover.
                    She mimed opening it. She pointed to the page number on the
                    board.
                  </p>
                </div>
              </div>

              <div className='flex gap-4'>
                <div className='mt-0.5 flex-shrink-0'>
                  <div className='flex h-8 w-8 items-center justify-center rounded-full border border-indigo-300 bg-indigo-500 text-sm font-bold'>
                    3
                  </div>
                </div>
                <div>
                  <h3 className='mb-1 text-lg font-bold text-white'>
                    Check for Understanding
                  </h3>
                  <p className='text-sm leading-relaxed text-indigo-100 sm:text-base'>
                    Before releasing them, she asked: &ldquo;Liam, what are we
                    taking out?&rdquo; Liam answered. She asked: &ldquo;Sarah,
                    what page?&rdquo; Sarah answered. This confirmed everyone
                    knew the plan.
                  </p>
                </div>
              </div>

              <div className='flex gap-4'>
                <div className='mt-0.5 flex-shrink-0'>
                  <div className='flex h-8 w-8 items-center justify-center rounded-full border border-indigo-300 bg-indigo-500 text-sm font-bold'>
                    4
                  </div>
                </div>
                <div>
                  <h3 className='mb-1 text-lg font-bold text-white'>
                    The &ldquo;Go&rdquo; Signal
                  </h3>
                  <p className='text-sm leading-relaxed text-indigo-100 sm:text-base'>
                    Only then did she say &ldquo;Go.&rdquo; She started a visual
                    timer on the screen. The students had a clear deadline to be
                    ready, which created focus instead of chaos.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* 2. GOAL */}
          <section className='mb-8 rounded-xl border border-slate-200/80 bg-white p-6 shadow-sm dark:border-neutral-800 dark:bg-neutral-900 sm:p-8'>
            <div className='mb-6 flex items-center gap-3 border-b border-slate-100 pb-4 dark:border-neutral-800'>
              <Target
                className='text-indigo-600 dark:text-indigo-400'
                size={26}
              />
              <h2 className='text-xl font-bold text-slate-800 dark:text-slate-100 sm:text-2xl'>
                2. Goal - What do you want to achieve?
              </h2>
            </div>

            <div className='mb-8'>
              <p className='mb-2 font-medium italic text-slate-500 dark:text-slate-400'>
                What new learning goals in terms of your teaching skills are
                coming up?
              </p>
              <div className='border-l-4 border-indigo-500 py-1 pl-5'>
                <p className='text-base leading-relaxed text-slate-700 dark:text-slate-300'>
                  My new goal is to figure out how to adapt those primary school
                  management tricks for teenagers without treating them like
                  babies. I want to give instructions that are crystal clear
                  (like my friend does), but with a tone that works for high
                  schoolers. I think this really hits on being a better Educator
                  and Organizer.
                </p>
              </div>
            </div>

            <div>
              <p className='mb-2 font-medium italic text-slate-500 dark:text-slate-400'>
                If no new learning goal: which quality can you continue to work
                on?
              </p>
              <div className='border-l-4 border-indigo-500 py-1 pl-5'>
                <p className='text-base leading-relaxed text-slate-700 dark:text-slate-300'>
                  I want to keep pushing myself as an Innovator. I&apos;m
                  thinking about taking some of the English teaching games I
                  saw—like vocabulary roleplay—and seeing if I can twist them to
                  explain complex science concepts. It would be a fun way to mix
                  things up.
                </p>
              </div>
            </div>
          </section>

          {/* 3. RESOURCES + OPTIONS */}
          <section className='mb-8 rounded-xl border border-slate-200/80 bg-white p-6 shadow-sm dark:border-neutral-800 dark:bg-neutral-900 sm:p-8'>
            <div className='mb-6 flex items-center gap-3 border-b border-slate-100 pb-4 dark:border-neutral-800'>
              <Lightbulb
                className='text-indigo-600 dark:text-indigo-400'
                size={26}
              />
              <h2 className='text-xl font-bold text-slate-800 dark:text-slate-100 sm:text-2xl'>
                3. Resources + Options
              </h2>
            </div>

            <div className='mb-8'>
              <p className='mb-2 font-medium italic text-slate-500 dark:text-slate-400'>
                What feedback, both positive and constructive, came back
                regularly?
              </p>
              <div className='border-l-4 border-indigo-500 py-1 pl-5'>
                <p className='text-base leading-relaxed text-slate-700 dark:text-slate-300'>
                  I was chatting with my friend after class, and she said
                  something that stuck with me: &ldquo;If the students are
                  confused, it&apos;s usually the teacher&apos;s fault for not
                  being clear.&rdquo; That hit hard. It made me reflect on my
                  own communication (Metacognition).
                </p>
              </div>
            </div>

            <div className='mb-8'>
              <p className='mb-2 font-medium italic text-slate-500 dark:text-slate-400'>
                Can you link this feedback to your own established learning
                objectives?
              </p>
              <div className='border-l-4 border-indigo-500 py-1 pl-5'>
                <p className='text-base leading-relaxed text-slate-700 dark:text-slate-300'>
                  Definitely. It goes right back to being a better Supervisor of
                  Learning. If I want to run a hands-on STEM lab, my
                  instructions need to be bulletproof so nobody breaks the
                  equipment or gets hurt.
                </p>
              </div>
            </div>

            <div>
              <p className='mb-2 font-medium italic text-slate-500 dark:text-slate-400'>
                Are there things you will take with you into the future?
              </p>
              <div className='border-l-4 border-indigo-500 py-1 pl-5'>
                <p className='text-base leading-relaxed text-slate-700 dark:text-slate-300'>
                  One simple thing: checking for understanding. My friend makes
                  the students repeat the instructions back to her before they
                  move. I&apos;m definitely stealing that for my future labs
                  before I let students touch the equipment.
                </p>
              </div>
            </div>
          </section>

          {/* 4. WILL DO */}
          <section className='mb-10 rounded-xl border border-slate-200/80 bg-white p-6 shadow-sm dark:border-neutral-800 dark:bg-neutral-900 sm:p-8'>
            <div className='mb-6 flex items-center gap-3 border-b border-slate-100 pb-4 dark:border-neutral-800'>
              <CheckSquare
                className='text-indigo-600 dark:text-indigo-400'
                size={26}
              />
              <h2 className='text-xl font-bold text-slate-800 dark:text-slate-100 sm:text-2xl'>
                4. Will Do - Action Plan
              </h2>
            </div>

            <div>
              <p className='mb-4 font-medium italic text-slate-500 dark:text-slate-400'>
                What concrete actions are you going to take now?
              </p>
              <ul className='space-y-4'>
                <li className='flex items-start rounded-lg border border-slate-100 bg-slate-50 p-4 dark:border-neutral-800 dark:bg-neutral-800/60'>
                  <span className='mr-4 flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-indigo-100 text-sm font-bold text-indigo-600 dark:bg-indigo-950 dark:text-indigo-300'>
                    1
                  </span>
                  <span className='text-base text-slate-700 dark:text-slate-300'>
                    <strong>By next week</strong>, I&apos;m going to sit down
                    with my friend and interview her about
                    &ldquo;transitions&rdquo;—that chaotic moment when you
                    switch from listening to doing. I want to get at least 3
                    concrete tips from her.
                  </span>
                </li>
                <li className='flex items-start rounded-lg border border-slate-100 bg-slate-50 p-4 dark:border-neutral-800 dark:bg-neutral-800/60'>
                  <span className='mr-4 flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-indigo-100 text-sm font-bold text-indigo-600 dark:bg-indigo-950 dark:text-indigo-300'>
                    2
                  </span>
                  <span className='text-base text-slate-700 dark:text-slate-300'>
                    <strong>Within two weeks</strong>, I&apos;m going to write
                    up a comparison list called &ldquo;Primary vs. Secondary
                    Management.&rdquo; I want to list the strategies I saw her
                    use, and then write a column next to it figuring out how
                    I&apos;d modify that for a high schooler.
                  </span>
                </li>
                <li className='flex items-start rounded-lg border border-slate-100 bg-slate-50 p-4 dark:border-neutral-800 dark:bg-neutral-800/60'>
                  <span className='mr-4 flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-indigo-100 text-sm font-bold text-indigo-600 dark:bg-indigo-950 dark:text-indigo-300'>
                    3
                  </span>
                  <span className='text-base text-slate-700 dark:text-slate-300'>
                    I&apos;m going to find a video of a really good High School
                    STEM teacher online and compare it to my real-life
                    observation. I want to see the difference in voice, tone,
                    and pacing.
                  </span>
                </li>
              </ul>
            </div>
          </section>

          {/* Print Button */}
          <div className='pb-8 text-center'>
            <button
              onClick={() => window.print()}
              className='mx-auto flex items-center justify-center gap-2 rounded-lg bg-indigo-600 px-8 py-3 text-sm font-bold text-white shadow-sm transition duration-300 hover:bg-indigo-500'
            >
              <Upload size={18} />
              Save / Print for Submission
            </button>
          </div>
        </div>
      </Container>
    </>
  );
}
