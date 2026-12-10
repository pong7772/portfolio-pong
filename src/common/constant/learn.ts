import { ContentProps } from '../types/learn';

export const LEARN_CONTENTS: ContentProps[] = [
  {
    id: 1,
    title: 'Flutter & Offline-First Mobile Apps',
    slug: 'flutter-mobile-dev',
    description:
      'Architect scalable Android & iOS apps with Flutter, BLoC pattern, Khmer typography, QR-card authentication, and offline SQLite sync.',
    image: '/images/learn/flutter-mobile-dev.svg',
    is_new: true,
    level: 'Intermediate',
    is_show: true,
  },
  {
    id: 2,
    title: 'Go (Golang) Microservices & High Concurrency',
    slug: 'golang-microservices',
    description:
      'Build fast, resilient backend services with Go, worker pools, PostgreSQL connection pooling, and multi-stage Docker deployments.',
    image: '/images/learn/golang-microservices.svg',
    is_new: true,
    level: 'Intermediate',
    is_show: true,
  },
  {
    id: 3,
    title: 'Full-Stack Next.js, TypeScript & Prisma',
    slug: 'nextjs-fullstack',
    description:
      'Design modern full-stack web dashboards and portals with Next.js SSR/ISR, Prisma Postgres, SSO authentication, and technical SEO.',
    image: '/images/learn/nextjs-fullstack.svg',
    is_new: true,
    level: 'All Levels',
    is_show: true,
  },
  {
    id: 4,
    title: 'EdTech Systems, Standards & AI in Education',
    slug: 'edtech-systems-ai',
    description:
      'Practical guide to national learning platforms, SCORM/xAPI/H5P courseware, EMIS/HRMIS integration, exam engines, and adaptive AI learning.',
    image: '/images/learn/edtech-systems-ai.svg',
    is_new: true,
    level: 'All Levels',
    is_show: true,
  },
  {
    id: 5,
    title: 'JavaScript Fundamentals',
    slug: 'js-fundamental',
    description:
      'Master the core foundations of programming in JavaScript — variables, types, operators, equality, and numbers.',
    image: '/images/learn/js-fundamental.svg',
    is_new: false,
    level: 'Beginner',
    is_show: true,
  },
  {
    id: 6,
    title: 'JavaScript Problem Solving',
    slug: 'problem-solving',
    description:
      'Sharpen algorithmic thinking in JavaScript with step-by-step problem breakdowns and clean solutions.',
    image: '/images/learn/problem-solving.svg',
    is_new: false,
    level: 'All Levels',
    is_show: true,
  },
];
