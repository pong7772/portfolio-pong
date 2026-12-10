/* eslint-disable no-console */
const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

const cvProjects = [
  {
    title: 'MoEYS EdTech / SLP EdTech App (Android & iOS)',
    slug: 'moeys-slp-edtech-app',
    description:
      'National free self-learning mobile app for Grades 7–12 across 10 subjects; 400,000+ installs and ~20,000 daily active students in 1,861 schools.',
    image: '/images/projects/slp-edtech.svg',
    stacks: JSON.stringify([
      'Flutter',
      'Dart',
      'Go',
      'PostgreSQL',
      'NestJS',
      'Docker',
    ]),
    is_show: true,
    is_featured: true,
    content: `<p><strong>Client / Organisation:</strong> Ministry of Education, Youth and Sport (MoEYS) — Cambodia General Education Improvement Project (GEIP, financed by the World Bank &amp; GPE)</p>
<h3>Overview</h3>
<p>Lead and fully manage Cambodia's official free self-learning mobile application for Grade 7–12 students on Android and iOS (originally launched in June 2024 as <strong>MoEYS EdTech</strong> and renamed <strong>SLP EdTech</strong> in November 2026). The platform has exceeded <strong>400,000+ installs</strong> and serves approximately <strong>20,000 daily active students across 1,861 schools</strong>.</p>
<h3>Key Contributions</h3>
<ul>
  <li><strong>Version 3.0 Complete Rebuild (November 2026):</strong> Delivered a full redesign and rebuild with a modern learning experience, school and QR-card sign-in, in-app account deletion, and hardened privacy and security.</li>
  <li><strong>Curriculum &amp; Adaptive Learning:</strong> Organised Khmer-language lessons, quizzes with detailed explanations, a digital textbook library across all 10 secondary subjects, and personalised remedial learning paths.</li>
  <li><strong>Offline-First &amp; Interactive Standards:</strong> Engineered offline practice that saves progress locally and synchronises automatically when back online, plus SCORM, xAPI, and H5P interactive content and gamified classmate challenges with certificates and Telegram sharing.</li>
</ul>`,
  },
  {
    title: 'GEIP National Examination & Assessment System',
    slug: 'geip-examination-system',
    description:
      'PISA-style assessments, Bac II past papers and mock exams, and scheduled national examinations; more than 700,000 students examined.',
    image: '/images/projects/geip-exam.svg',
    stacks: JSON.stringify([
      'Next.js',
      'Flutter',
      'Go',
      'PostgreSQL',
      'Docker',
    ]),
    is_show: true,
    is_featured: true,
    content: `<p><strong>Client / Organisation:</strong> Ministry of Education, Youth and Sport (MoEYS), GEIP</p>
<h3>Overview</h3>
<p>Led the design and engineering of the national digital assessment and examination platform integrated into the MoEYS EdTech ecosystem, through which <strong>more than 700,000 students</strong> have taken examinations.</p>
<h3>Key Capabilities</h3>
<ul>
  <li><strong>PISA &amp; Bac II Preparation:</strong> PISA-style practice assessments in mathematics, science, and reading, alongside Bac II past papers, mock exams, and dedicated national exam access for registered candidates.</li>
  <li><strong>Scheduled Automated Exams:</strong> Monthly, semester, and national scheduled examinations with high-concurrency delivery and automated scoring.</li>
  <li><strong>Resilient Architecture:</strong> Hardened microservices backend supporting large concurrent exam cohorts across 1,861 secondary schools.</li>
</ul>`,
  },
  {
    title: 'GEIP Data Management System',
    slug: 'geip-data-management-system',
    description:
      'National management, analytics, and reporting platform for GEIP project education data integrated with MoEYS EMIS and HRMIS.',
    image: '/images/projects/geip-dms.svg',
    stacks: JSON.stringify([
      'Next.js',
      'TypeScript',
      'Go',
      'PostgreSQL',
      'NestJS',
      'Docker',
    ]),
    is_show: true,
    is_featured: true,
    content: `<p><strong>Client / Organisation:</strong> Ministry of Education, Youth and Sport (MoEYS), GEIP</p>
<h3>Overview</h3>
<p>Led and developed the central data management and reporting system for the World Bank and GPE-financed Cambodia General Education Improvement Project (GEIP), seamlessly integrated with the EdTech learning platform.</p>
<h3>Key Capabilities</h3>
<ul>
  <li>Student enrolment, attendance, and school administrative record management.</li>
  <li>Persistent learner and staff records linked directly to MoEYS <strong>EMIS</strong> and <strong>HRMIS</strong> unique identifiers.</li>
  <li>Multi-level analytics dashboards and progress statistics for teachers, school leaders, and Ministry officials.</li>
</ul>`,
  },
  {
    title: 'Model School Standard System',
    slug: 'model-school-standard-system',
    description:
      'Management and school assessment platform supporting Cambodia’s Model School Standard, school-level records, and performance reporting.',
    image: '/images/projects/model-school.svg',
    stacks: JSON.stringify([
      'Next.js',
      'TypeScript',
      'Go',
      'PostgreSQL',
      'Tailwind CSS',
      'Docker',
    ]),
    is_show: true,
    is_featured: true,
    content: `<p><strong>Client / Organisation:</strong> Ministry of Education, Youth and Sport (MoEYS), GEIP</p>
<h3>Overview</h3>
<p>Led and developed the digital management system supporting MoEYS's <strong>Model School Standard</strong>, enabling structured school self-assessment, indicator tracking, evaluation workflows, and school-level reporting dashboards for school leaders and DPE/GSED officials.</p>`,
  },
  {
    title: 'Secondary Education Data Management System',
    slug: 'secondary-education-data-management-system',
    description:
      'Comprehensive school and training management platform for secondary schools, QR-card student accounts, and TUP/LUP teacher training records.',
    image: '/images/projects/secondary-dms.svg',
    stacks: JSON.stringify([
      'Next.js',
      'TypeScript',
      'NestJS',
      'Go',
      'PostgreSQL',
      'Docker',
    ]),
    is_show: true,
    is_featured: false,
    content: `<p><strong>Client / Organisation:</strong> Ministry of Education, Youth and Sport (MoEYS)</p>
<h3>Overview</h3>
<p>Developed the data management platform for secondary education covering school account provisioning (free school-issued student accounts with QR-card or username/password sign-in), administrative records, and teacher professional development tracking aligned with the <strong>Teacher Upgrading Program (TUP)</strong> and <strong>Leadership Upgrading Program (LUP)</strong>.</p>`,
  },
  {
    title: 'GEIP Self-Learning Platform & Learning Management',
    slug: 'geip-self-learning-platform-lms',
    description:
      'Web and mobile learning management system delivering Khmer-first lessons, digital textbooks, and interactive SCORM/xAPI/H5P courseware.',
    image: '/images/projects/geip-slp-lms.svg',
    stacks: JSON.stringify([
      'Next.js',
      'Vue.js',
      'Nuxt.js',
      'Flutter',
      'PostgreSQL',
      'Docker',
    ]),
    is_show: true,
    is_featured: false,
    content: `<p><strong>Client / Organisation:</strong> Ministry of Education, Youth and Sport (MoEYS), GEIP</p>
<h3>Overview</h3>
<p>Designed and built the self-learning and learning management modules powering independent study across 10 secondary school subjects, integrating international e-learning standards (<strong>SCORM, xAPI, and H5P</strong>), digital worksheets, and teacher-facing student progress views.</p>`,
  },
  {
    title: 'Faculty of Education Official Website',
    slug: 'rupp-faculty-of-education-website',
    description:
      'Official institutional website and academic portal for the Faculty of Education at the Royal University of Phnom Penh (RUPP).',
    image: '/images/projects/rupp-foed.svg',
    stacks: JSON.stringify([
      'Next.js',
      'TypeScript',
      'Tailwind CSS',
      'PostgreSQL',
    ]),
    is_show: true,
    is_featured: false,
    content: `<p><strong>Client / Organisation:</strong> Royal University of Phnom Penh (RUPP)</p>
<h3>Overview</h3>
<p>Developed the official Faculty of Education web presence for the Royal University of Phnom Penh, showcasing academic programmes, research initiatives, faculty announcements, and student resources.</p>`,
  },
  {
    title: 'RUPP Library Management System',
    slug: 'rupp-library-management-system',
    description:
      'Digital library management and room/resource booking platform for the Royal University of Phnom Penh.',
    image: '/images/projects/rupp-library.svg',
    stacks: JSON.stringify([
      'Next.js',
      'React.js',
      'Node.js',
      'PostgreSQL',
      'Tailwind CSS',
    ]),
    is_show: true,
    is_featured: false,
    content: `<p><strong>Client / Organisation:</strong> Royal University of Phnom Penh (RUPP)</p>
<h3>Overview</h3>
<p>Built a full-featured library management system for the Royal University of Phnom Penh supporting cataloguing, borrowing workflows, and online library booking for students and faculty.</p>`,
  },
  {
    title: 'KIT Student Feedback System',
    slug: 'kit-student-feedback-system',
    description:
      'Academic feedback collection and evaluation system connecting students, lecturers, and administrators at Kirirom Institute of Technology.',
    image: '/images/projects/kit-feedback.svg',
    stacks: JSON.stringify([
      'Next.js',
      'React.js',
      'Java',
      'Spring Boot',
      'AWS',
    ]),
    is_show: true,
    is_featured: false,
    content: `<p><strong>Client / Organisation:</strong> Kirirom Institute of Technology (KIT)</p>
<h3>Overview</h3>
<p>Developed at the KIT Incubation Center using <strong>Next.js, Java Spring Boot, and AWS</strong> to streamline structured course and instructor feedback from students to teachers and university administrators.</p>`,
  },
  {
    title: 'Wireless Train-Ticket Mobile App & SDK',
    slug: 'paylessgate-wireless-train-ticket-app',
    description:
      'Android application and mobile SDK enabling contactless wireless train-ticket scanning to replace physical transit cards in Japan.',
    image: '/images/projects/paylessgate-train.svg',
    stacks: JSON.stringify(['Kotlin', 'Android SDK', 'Java', 'Git']),
    is_show: true,
    is_featured: false,
    content: `<p><strong>Client / Organisation:</strong> Paylessgate, Japan</p>
<h3>Overview</h3>
<p>Developed the Android application frontend and mobile SDK in <strong>Kotlin and Android SDK</strong> for a wireless train-ticket scanner designed to replace physical train cards with seamless smartphone transit access.</p>`,
  },
  {
    title: 'SCS E-Learning Quiz App & Web Dashboard',
    slug: 'scs-elearning-quiz-app',
    description:
      'Interactive mobile quiz application and administrative web dashboard achieving more than 10,000 downloads.',
    image: '/images/projects/scs-elearning.svg',
    stacks: JSON.stringify([
      'Flutter',
      'Dart',
      'React.js',
      'Node.js',
      'Firebase',
    ]),
    is_show: true,
    is_featured: false,
    content: `<p><strong>Client / Organisation:</strong> SCS E-Learning</p>
<h3>Overview</h3>
<p>Developed the mobile quiz application and accompanying management web dashboards for SCS E-Learning, growing to <strong>more than 10,000 downloads</strong>.</p>`,
  },
  {
    title: 'Social Platform for Tech Engineers',
    slug: 'social-platform-for-tech-engineers',
    description:
      'Full-stack developer community platform built with Vue.js, Nuxt.js, Express.js, Prisma ORM, and MongoDB.',
    image: '/images/projects/tech-social.svg',
    stacks: JSON.stringify([
      'Vue.js',
      'Nuxt.js',
      'Node.js',
      'Express',
      'Prisma',
      'MongoDB',
    ]),
    is_show: true,
    is_featured: false,
    content: `<p><strong>Client / Organisation:</strong> Personal Project</p>
<h3>Overview</h3>
<p>Designed and built a community and knowledge-sharing social platform for software engineers using <strong>Vue.js / Nuxt.js, Express.js, Prisma ORM, and MongoDB</strong>.</p>`,
  },
];

async function seedProjects() {
  // Remove old template placeholder projects if present
  await prisma.projects.deleteMany({
    where: {
      slug: {
        in: ['demo-project-one', 'demo-project-two'],
      },
    },
  });

  await prisma.contentmeta.deleteMany({
    where: {
      slug: {
        in: ['demo-project-one', 'demo-project-two'],
      },
    },
  });

  // Insert CV projects only if slug doesn't exist yet so dashboard edits are preserved
  for (let i = 0; i < cvProjects.length; i += 1) {
    const p = cvProjects[i];
    const existing = await prisma.projects.findUnique({
      where: { slug: p.slug },
    });

    if (!existing) {
      // Stagger updated_at slightly so default order matches CV order cleanly
      const updatedAt = new Date(Date.now() - i * 60000);
      await prisma.projects.create({
        data: {
          ...p,
          updated_at: updatedAt,
        },
      });
    }
  }
}

async function main() {
  await seedProjects();
}

main()
  .then(async () => {
    console.log('✅ Synced CV key projects');
    await prisma.$disconnect();
    process.exit(0);
  })
  .catch(async (e) => {
    console.error('❌ Seed failed:', e);
    await prisma.$disconnect();
    process.exit(1);
  });
