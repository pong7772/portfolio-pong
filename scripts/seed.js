/* eslint-disable no-console */
const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

const SLP_WEB_URL = 'https://slp.fedrupp.org';
const GEIP_DMS_URL = 'https://geipdataadmin.fedrupp.org';
const FEDRUPP_URL = 'https://fedrupp.org';
const PLAY_STORE_URL =
  'https://play.google.com/store/apps/details?id=app.geip.edtech';
const APP_STORE_URL = 'https://apps.apple.com/app/slp-edtech/id6503251268';

const cvProjects = [
  {
    title: 'MoEYS EdTech / SLP EdTech App (Android, iOS & Web)',
    slug: 'moeys-slp-edtech-app',
    description:
      'Cambodia’s official free self-learning platform (slp.fedrupp.org, Google Play & App Store) for Grades 7–12 across 10 subjects; 400,000+ installs and ~20,000 daily active students in 1,861 schools.',
    image: '/images/projects/slp-edtech.svg',
    link_demo: SLP_WEB_URL,
    link_github: null,
    stacks: JSON.stringify([
      'Flutter',
      'Dart',
      'Next.js',
      'Go',
      'PostgreSQL',
      'NestJS',
      'Docker',
    ]),
    is_show: true,
    is_featured: true,
    content: `<p><strong>Client / Organisation:</strong> Ministry of Education, Youth and Sport (MoEYS) &amp; Faculty of Education, RUPP — Cambodia General Education Improvement Project (GEIP, financed by the World Bank &amp; GPE)</p>
<h3>Live Ecosystem Links</h3>
<ul>
  <li><strong>SLP EdTech Web Platform:</strong> <a href="${SLP_WEB_URL}" target="_blank" rel="noopener noreferrer">${SLP_WEB_URL}</a></li>
  <li><strong>Android App (Google Play):</strong> <a href="${PLAY_STORE_URL}" target="_blank" rel="noopener noreferrer">SLP EdTech – MoEYS EdTech (app.geip.edtech)</a></li>
  <li><strong>iOS &amp; iPadOS App (Apple App Store):</strong> <a href="${APP_STORE_URL}" target="_blank" rel="noopener noreferrer">SLP EdTech on the App Store</a></li>
</ul>
<h3>Platform Overview</h3>
<p>Lead and fully manage Cambodia's flagship digital learning platform for Grade 7–12 students on Android, iOS, and the web (<a href="${SLP_WEB_URL}" target="_blank" rel="noopener noreferrer">slp.fedrupp.org</a>). First released in June 2024 as <strong>MoEYS EdTech</strong> and renamed <strong>SLP EdTech (Secondary Learning Platform)</strong> in November 2026, the application has surpassed <strong>400,000+ installs</strong> and serves approximately <strong>20,000 daily active students across 1,861 secondary schools</strong> nationwide.</p>
<h3>Architecture &amp; Engineering Highlights</h3>
<ul>
  <li><strong>Version 3.0 Complete Rebuild (November 2026):</strong> Led the end-to-end redesign and re-architecture introducing a streamlined Khmer-first learning experience, school-provisioned accounts with instant QR-card sign-in, in-app account deletion, and strengthened data privacy and security.</li>
  <li><strong>10 Secondary Subjects &amp; Digital Library:</strong> Organised Khmer-language lessons, step-by-step quiz explanations, digital worksheets, and a full digital textbook library by grade and subject, paired with adaptive remedial learning paths based on individual results.</li>
  <li><strong>Offline-First Synchronization:</strong> Built local device persistence allowing students in low-connectivity provinces to complete practice offline and automatically synchronise results once connectivity returns.</li>
  <li><strong>International E-Learning Standards &amp; Gamification:</strong> Integrated <strong>SCORM, xAPI, and H5P</strong> interactive modules alongside classmate challenges (with chat reporting/blocking), digital certificates, and one-tap Telegram result sharing.</li>
</ul>`,
  },
  {
    title: 'GEIP National Examination & Assessment System',
    slug: 'geip-examination-system',
    description:
      'High-concurrency national digital assessment platform on slp.fedrupp.org delivering PISA-style practice, Bac II mock exams, and scheduled national examinations to 700,000+ students.',
    image: '/images/projects/geip-exam.svg',
    link_demo: SLP_WEB_URL,
    link_github: null,
    stacks: JSON.stringify([
      'Next.js',
      'Flutter',
      'Go',
      'PostgreSQL',
      'Docker',
    ]),
    is_show: true,
    is_featured: true,
    content: `<p><strong>Client / Organisation:</strong> Ministry of Education, Youth and Sport (MoEYS), GEIP &amp; Faculty of Education, RUPP</p>
<h3>Live Access</h3>
<ul>
  <li><strong>Assessment &amp; Exam Portal:</strong> <a href="${SLP_WEB_URL}" target="_blank" rel="noopener noreferrer">${SLP_WEB_URL}</a></li>
  <li><strong>Mobile Exam Access:</strong> <a href="${PLAY_STORE_URL}" target="_blank" rel="noopener noreferrer">Google Play</a> &amp; <a href="${APP_STORE_URL}" target="_blank" rel="noopener noreferrer">Apple App Store</a></li>
</ul>
<h3>Architecture &amp; Engineering Highlights</h3>
<p>Led the design and delivery of the national assessment and examination engine powering <a href="${SLP_WEB_URL}" target="_blank" rel="noopener noreferrer">slp.fedrupp.org</a> and the SLP EdTech mobile apps, through which <strong>more than 700,000 students</strong> have completed examinations.</p>
<ul>
  <li><strong>PISA &amp; Grade 12 Bac II Readiness:</strong> Engineered competency-based PISA practice in mathematics, science, and reading alongside Bac II past papers, timed mock exams, and verified national exam access for registered candidates.</li>
  <li><strong>Scheduled National &amp; School Cohorts:</strong> Supports monthly, semester, and national scheduled examination windows with automated scoring, instant diagnostic breakdowns, and anti-data-loss answer buffering.</li>
  <li><strong>High-Concurrency Microservices:</strong> Built with Go (Golang) and PostgreSQL behind containerized services hardened for simultaneous nationwide exam peaks across 1,861 schools.</li>
</ul>`,
  },
  {
    title: 'GEIP Data Management System',
    slug: 'geip-data-management-system',
    description:
      'National education data management, EMIS/HRMIS integration, and reporting platform (geipdataadmin.fedrupp.org & slp.fedrupp.org) for World Bank and GPE-financed GEIP.',
    image: '/images/projects/geip-dms.svg',
    link_demo: GEIP_DMS_URL,
    link_github: null,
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
    content: `<p><strong>Client / Organisation:</strong> Ministry of Education, Youth and Sport (MoEYS), GEIP (World Bank IDA &amp; GPE)</p>
<h3>Live Platforms</h3>
<ul>
  <li><strong>GEIP Data Admin Portal:</strong> <a href="${GEIP_DMS_URL}" target="_blank" rel="noopener noreferrer">${GEIP_DMS_URL}</a></li>
  <li><strong>Integrated SLP Ecosystem:</strong> <a href="${SLP_WEB_URL}" target="_blank" rel="noopener noreferrer">${SLP_WEB_URL}</a></li>
</ul>
<h3>Architecture &amp; Engineering Highlights</h3>
<p>Led and developed the central data management and institutional reporting platform for Cambodia's General Education Improvement Project (GEIP), unifying school administrative records with live learning telemetry.</p>
<ul>
  <li><strong>EMIS &amp; HRMIS Identifier Integration:</strong> Linked persistent learner and teacher profiles directly to MoEYS EMIS and HRMIS unique identifiers across 1,861 schools.</li>
  <li><strong>Enrolment, Attendance &amp; Training Records:</strong> Digitised student enrolment, daily attendance, school administrative records, and teacher professional development schedules and certifications.</li>
  <li><strong>Multi-Tier Analytics:</strong> Real-time dashboards and KPI reporting for classroom teachers, school directors, and DPE/GSED Ministry officials.</li>
</ul>`,
  },
  {
    title: 'Model School Standard System',
    slug: 'model-school-standard-system',
    description:
      'Digital school assessment, indicator tracking, and reporting system integrated with slp.fedrupp.org supporting Cambodia’s national Model School Standard.',
    image: '/images/projects/model-school.svg',
    link_demo: SLP_WEB_URL,
    link_github: null,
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
<h3>Live Ecosystem</h3>
<ul>
  <li><strong>SLP &amp; School Management Portal:</strong> <a href="${SLP_WEB_URL}" target="_blank" rel="noopener noreferrer">${SLP_WEB_URL}</a></li>
  <li><strong>GEIP Administrative Portal:</strong> <a href="${GEIP_DMS_URL}" target="_blank" rel="noopener noreferrer">${GEIP_DMS_URL}</a></li>
</ul>
<h3>Architecture &amp; Engineering Highlights</h3>
<p>Led and engineered the management information system supporting MoEYS's national <strong>Model School Standard</strong> framework, connecting school-level quality assessments directly with student learning outcomes on <a href="${SLP_WEB_URL}" target="_blank" rel="noopener noreferrer">slp.fedrupp.org</a>.</p>
<ul>
  <li>Structured school self-assessment rubrics, evidence submission, and multi-stage review workflows.</li>
  <li>School-level dashboards giving principals and Ministry evaluators longitudinal visibility into governance, teaching quality, and student achievement indicators.</li>
</ul>`,
  },
  {
    title: 'Secondary Education Data Management System',
    slug: 'secondary-education-data-management-system',
    description:
      'Secondary school account provisioning (QR-card sign-in), administrative records, and TUP/LUP teacher upgrading management integrated with slp.fedrupp.org.',
    image: '/images/projects/secondary-dms.svg',
    link_demo: SLP_WEB_URL,
    link_github: null,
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
<h3>Live Platform</h3>
<ul>
  <li><strong>Secondary Learning &amp; School Portal:</strong> <a href="${SLP_WEB_URL}" target="_blank" rel="noopener noreferrer">${SLP_WEB_URL}</a></li>
</ul>
<h3>Architecture &amp; Engineering Highlights</h3>
<p>Developed the secondary education management system enabling 1,861 secondary schools to onboard teachers and students onto <a href="${SLP_WEB_URL}" target="_blank" rel="noopener noreferrer">slp.fedrupp.org</a> at zero cost.</p>
<ul>
  <li><strong>QR-Card &amp; School Account Provisioning:</strong> Schools generate student accounts in bulk and print QR sign-in cards so students can authenticate effortlessly on shared school tablets or personal phones.</li>
  <li><strong>TUP &amp; LUP Teacher Training Tracking:</strong> Manages professional development schedules, cohort progress, and certification records aligned with the Teacher Upgrading Program (TUP) and Leadership Upgrading Program (LUP).</li>
  <li><strong>Single Sign-On (SSO):</strong> Unified identity across web dashboards, mobile apps, and administrative services.</li>
</ul>`,
  },
  {
    title: 'GEIP Self-Learning Platform & Learning Management (SLP LMS)',
    slug: 'geip-self-learning-platform-lms',
    description:
      'Web learning portal at slp.fedrupp.org delivering Khmer-first lessons, digital textbooks, adaptive paths, and SCORM/xAPI/H5P interactive content.',
    image: '/images/projects/geip-slp-lms.svg',
    link_demo: SLP_WEB_URL,
    link_github: null,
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
    content: `<p><strong>Client / Organisation:</strong> Ministry of Education, Youth and Sport (MoEYS), GEIP &amp; Faculty of Education, RUPP</p>
<h3>Live Web Platform</h3>
<ul>
  <li><strong>Secondary Learning Platform (SLP):</strong> <a href="${SLP_WEB_URL}" target="_blank" rel="noopener noreferrer">${SLP_WEB_URL}</a></li>
</ul>
<h3>Architecture &amp; Engineering Highlights</h3>
<p>Engineered the web-based self-learning and learning management modules at <a href="${SLP_WEB_URL}" target="_blank" rel="noopener noreferrer">slp.fedrupp.org</a>, giving Grade 7–12 students and teachers browser-based access to the complete MoEYS secondary curriculum.</p>
<ul>
  <li><strong>Standards-Compliant Interactive Courseware:</strong> Full runtime integration for <strong>SCORM, xAPI, and H5P</strong> interactive lessons alongside Khmer digital worksheets and textbooks.</li>
  <li><strong>Teacher Classroom Analytics:</strong> Granular per-student progress views enabling teachers to identify learning gaps and assign targeted remedial modules.</li>
</ul>`,
  },
  {
    title: 'Faculty of Education Official Website (RUPP)',
    slug: 'rupp-faculty-of-education-website',
    description:
      'Official institutional portal (fedrupp.org) for the Faculty of Education at the Royal University of Phnom Penh, hosting academic programmes and EdTech initiatives.',
    image: '/images/projects/rupp-foed.svg',
    link_demo: FEDRUPP_URL,
    link_github: null,
    stacks: JSON.stringify([
      'Next.js',
      'TypeScript',
      'Tailwind CSS',
      'PostgreSQL',
    ]),
    is_show: true,
    is_featured: false,
    content: `<p><strong>Client / Organisation:</strong> Faculty of Education, Royal University of Phnom Penh (RUPP)</p>
<h3>Live Website</h3>
<ul>
  <li><strong>Official Portal:</strong> <a href="${FEDRUPP_URL}" target="_blank" rel="noopener noreferrer">${FEDRUPP_URL}</a></li>
  <li><strong>SLP EdTech Subdomain:</strong> <a href="${SLP_WEB_URL}" target="_blank" rel="noopener noreferrer">${SLP_WEB_URL}</a></li>
</ul>
<h3>Architecture &amp; Engineering Highlights</h3>
<p>Developed the official web portal (<a href="${FEDRUPP_URL}" target="_blank" rel="noopener noreferrer">fedrupp.org</a>) for the Faculty of Education at the Royal University of Phnom Penh — serving as both the academic gateway for higher-education degree/upgrading programmes (M.Ed., TUP, LUP) and the institutional anchor for the <a href="${SLP_WEB_URL}" target="_blank" rel="noopener noreferrer">slp.fedrupp.org</a> national EdTech ecosystem.</p>`,
  },
  {
    title: 'RUPP Library Management System',
    slug: 'rupp-library-management-system',
    description:
      'Digital library cataloguing, circulation, and study-space booking platform developed for the Royal University of Phnom Penh.',
    image: '/images/projects/rupp-library.svg',
    link_demo: FEDRUPP_URL,
    link_github: null,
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
<h3>Architecture &amp; Engineering Highlights</h3>
<p>Designed and built a modern library management platform for the Royal University of Phnom Penh covering digital book cataloguing, student/faculty borrowing and return workflows, and online library room &amp; seat reservations.</p>`,
  },
  {
    title: 'KIT Student Feedback System',
    slug: 'kit-student-feedback-system',
    description:
      'University-wide academic feedback and course evaluation platform built with Next.js, Java Spring Boot, and AWS at Kirirom Institute of Technology.',
    image: '/images/projects/kit-feedback.svg',
    link_demo: 'https://kit.edu.kh',
    link_github: null,
    stacks: JSON.stringify([
      'Next.js',
      'React.js',
      'Java',
      'Spring Boot',
      'AWS',
    ]),
    is_show: true,
    is_featured: false,
    content: `<p><strong>Client / Organisation:</strong> Kirirom Institute of Technology (KIT) — Incubation Center</p>
<h3>Architecture &amp; Engineering Highlights</h3>
<p>Engineered at the KIT Incubation Center using <strong>Next.js</strong> on the frontend and <strong>Java Spring Boot</strong> deployed on <strong>AWS</strong> on the backend, enabling structured semester evaluations and actionable feedback loops between students, lecturers, and academic leadership.</p>`,
  },
  {
    title: 'Wireless Train-Ticket Mobile App & SDK',
    slug: 'paylessgate-wireless-train-ticket-app',
    description:
      'Contactless Android application and mobile SDK in Kotlin replacing physical transit cards with wireless smartphone gate scanning in Japan.',
    image: '/images/projects/paylessgate-train.svg',
    link_demo: 'https://paylessgate.jp',
    link_github: null,
    stacks: JSON.stringify(['Kotlin', 'Android SDK', 'Java', 'Git']),
    is_show: true,
    is_featured: false,
    content: `<p><strong>Client / Organisation:</strong> Paylessgate, Japan</p>
<h3>Architecture &amp; Engineering Highlights</h3>
<p>Developed the Android client application and embeddable mobile SDK using <strong>Kotlin and Android SDK</strong> for Paylessgate in Japan, enabling low-latency wireless train-ticket validation so commuters pass transit gates without physical IC cards.</p>`,
  },
  {
    title: 'SCS E-Learning Quiz App & Web Dashboard',
    slug: 'scs-elearning-quiz-app',
    description:
      'Cross-platform mobile quiz application and administrative content dashboard achieving more than 10,000 student downloads.',
    image: '/images/projects/scs-elearning.svg',
    link_demo: null,
    link_github: null,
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
<h3>Architecture &amp; Engineering Highlights</h3>
<p>Built both the student-facing mobile quiz application and the instructor web management dashboard for SCS E-Learning, scaling to <strong>more than 10,000 downloads</strong> with real-time leaderboards and question-bank authoring.</p>`,
  },
  {
    title: 'Social Platform for Tech Engineers',
    slug: 'social-platform-for-tech-engineers',
    description:
      'Full-stack developer community and knowledge-sharing platform built with Vue 3, Nuxt 3, Express.js, Prisma ORM, and MongoDB.',
    image: '/images/projects/tech-social.svg',
    link_demo: null,
    link_github: 'https://github.com/pong7772/fullstack-socail-app',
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
    content: `<p><strong>Client / Organisation:</strong> Open-Source Personal Project (<a href="https://github.com/pong7772/fullstack-socail-app" target="_blank" rel="noopener noreferrer">github.com/pong7772/fullstack-socail-app</a>)</p>
<h3>Architecture &amp; Engineering Highlights</h3>
<p>Designed and implemented a full-stack social community platform for software engineers featuring developer profiles, technical discussions, media sharing, and reactive feeds powered by <strong>Vue.js / Nuxt.js, Express.js, Prisma ORM, Firebase, and MongoDB</strong>.</p>`,
  },
  {
    title: 'SLP EdTech QR-Card & Single Sign-On (SSO) Identity Service',
    slug: 'slp-qr-sso-identity-service',
    description:
      'Unified SSO and zero-email school QR-card authentication service powering instant student sign-in across 1,861 Cambodian secondary schools on slp.fedrupp.org.',
    image: '/images/projects/slp-qr-sso.svg',
    link_demo: SLP_WEB_URL,
    link_github: null,
    stacks: JSON.stringify([
      'Go',
      'NestJS',
      'Flutter',
      'Next.js',
      'PostgreSQL',
      'Docker',
    ]),
    is_show: true,
    is_featured: false,
    content: `<p><strong>Client / Organisation:</strong> Ministry of Education, Youth and Sport (MoEYS) — SLP EdTech v3.0 (<a href="${SLP_WEB_URL}" target="_blank" rel="noopener noreferrer">slp.fedrupp.org</a>)</p>
<h3>Architecture &amp; Engineering Highlights</h3>
<p>Designed and rolled out the unified Single Sign-On (SSO) and QR-card authentication service introduced in <strong>SLP EdTech v3.0 (November 2026)</strong>, solving student onboarding across 1,861 secondary schools where learners rarely use email accounts.</p>
<ul>
  <li><strong>Printable School QR Cards:</strong> Schools generate bulk student rosters free of charge and print QR sign-in badges that students scan via the Flutter Android/iOS app or web portal.</li>
  <li><strong>Cross-System SSO:</strong> Seamless token exchange across <a href="${SLP_WEB_URL}" target="_blank" rel="noopener noreferrer">slp.fedrupp.org</a>, mobile apps, examination modules, and administrative dashboards, complete with compliant in-app account deletion.</li>
</ul>`,
  },
  {
    title: 'Teacher & Leadership Upgrading Management System (TUP & LUP)',
    slug: 'moeys-tup-lup-training-system',
    description:
      'Training management system tracking professional development schedules, cohort progress, and certifications for Cambodia’s Teacher & Leadership Upgrading Programs.',
    image: '/images/projects/tup-lup-tms.svg',
    link_demo: FEDRUPP_URL,
    link_github: null,
    stacks: JSON.stringify([
      'Next.js',
      'TypeScript',
      'NestJS',
      'PostgreSQL',
      'Docker',
    ]),
    is_show: true,
    is_featured: false,
    content: `<p><strong>Client / Organisation:</strong> Ministry of Education, Youth and Sport (MoEYS) &amp; Faculty of Education, RUPP (<a href="${FEDRUPP_URL}" target="_blank" rel="noopener noreferrer">fedrupp.org</a>)</p>
<h3>Architecture &amp; Engineering Highlights</h3>
<p>Developed digital training management workflows supporting Cambodia's <strong>Teacher Upgrading Program (TUP)</strong> and <strong>Leadership Upgrading Program (LUP)</strong>, linking educator HRMIS identifiers with training schedules, professional development credits, and certification records.</p>`,
  },
  {
    title: 'Full-Stack E-Commerce Mobile & Cloud Platform',
    slug: 'fullstack-ecommerce-react-native-aws',
    description:
      'Cross-platform mobile and web commerce application built with React Native, Redux, Next.js, AWS Amplify, and Amazon S3.',
    image: '/images/projects/ecommerce-cloud.svg',
    link_demo: null,
    link_github: 'https://github.com/pong7772/ecommerceProject',
    stacks: JSON.stringify(['React Native', 'Redux', 'Next.js', 'AWS']),
    is_show: true,
    is_featured: false,
    content: `<p><strong>Client / Organisation:</strong> Mobile Engineering Training &amp; Open-Source Reference (<a href="https://github.com/pong7772/ecommerceProject" target="_blank" rel="noopener noreferrer">github.com/pong7772/ecommerceProject</a>)</p>
<h3>Architecture &amp; Engineering Highlights</h3>
<p>Architected a full-stack e-commerce platform combining a <strong>React Native + Redux</strong> mobile storefront with cloud authentication, catalog APIs, and media storage on <strong>AWS Amplify and Amazon S3</strong> — used both as a production reference and to train cohort students in mobile app development.</p>`,
  },
  {
    title: 'Visothipong Portfolio, CMS & EdTech Learning Hub',
    slug: 'visothipong-portfolio-cms',
    description:
      'Full-stack personal portfolio, custom rich-text blog & PPD document CMS, interactive CV, and developer learning hub built with Next.js 15, TypeScript, and Prisma Postgres.',
    image: '/images/projects/portfolio-cms.svg',
    link_demo: 'https://pongpofolio-s6n8.vercel.app',
    link_github: 'https://github.com/pong7772/portfolio-pong',
    stacks: JSON.stringify([
      'Next.js',
      'TypeScript',
      'Tailwind CSS',
      'Prisma',
      'PostgreSQL',
    ]),
    is_show: true,
    is_featured: false,
    content: `<p><strong>Live Site:</strong> <a href="https://pongpofolio-s6n8.vercel.app" target="_blank" rel="noopener noreferrer">pongpofolio-s6n8.vercel.app</a> &nbsp;|&nbsp; <strong>Source:</strong> <a href="https://github.com/pong7772/portfolio-pong" target="_blank" rel="noopener noreferrer">github.com/pong7772/portfolio-pong</a></p>
<h3>Architecture &amp; Engineering Highlights</h3>
<p>Designed and engineered a full-stack personal platform featuring an authenticated Admin CMS for blogs, projects, stories, guestbook moderation, and PPD Google Drive PDF previews, alongside an MDX learning hub, visitor analytics, Telegram alerts, and Schema.org JSON-LD SEO.</p>`,
  },
];

const initialBlogs = [
  {
    title:
      'Scaling SLP EdTech (slp.fedrupp.org) to 400,000+ Installs Across 1,861 Cambodian Schools',
    slug: 'scaling-slp-edtech-to-400k-installs',
    excerpt:
      'How we architected, launched, and rebuilt Cambodia’s Secondary Learning Platform (SLP EdTech v3.0) with Flutter, Next.js, Go, and offline-first sync for 20,000+ daily active students.',
    featured_image_url: '/images/blogs/scaling-slp-edtech.svg',
    status: 'publish',
    is_featured: true,
    tags: JSON.stringify([
      'moeys',
      'slp',
      'edtech',
      'cambodia',
      'flutter',
      'golang',
    ]),
    published_at: new Date('2026-11-28T09:00:00Z'),
    content: `<p>When we released the first version of <strong>MoEYS EdTech</strong> in June 2024 under the World Bank and GPE-financed <em>Cambodia General Education Improvement Project (GEIP)</em>, our goal was ambitious yet clear: give every Grade 7–12 student in Cambodia free, curriculum-aligned self-learning tools on their phone or browser. Today, renamed <strong>SLP EdTech (Secondary Learning Platform)</strong> and hosted on the web at <a href="${SLP_WEB_URL}" target="_blank" rel="noopener noreferrer">slp.fedrupp.org</a> alongside native apps on <a href="${PLAY_STORE_URL}" target="_blank" rel="noopener noreferrer">Google Play</a> and the <a href="${APP_STORE_URL}" target="_blank" rel="noopener noreferrer">Apple App Store</a>, the platform has exceeded <strong>400,000+ installs</strong> and serves roughly <strong>20,000 daily active students across 1,861 secondary schools</strong>.</p>

<h3>Designing for Real Classrooms — Not Lab Conditions</h3>
<p>Building national education infrastructure in Cambodia quickly teaches you that bandwidth, device memory, and account onboarding are first-order engineering problems:</p>
<ul>
  <li><strong>School &amp; QR-Card Onboarding:</strong> Many secondary students do not maintain personal email addresses. We built free bulk school account management so schools issue student credentials directly and print QR sign-in cards. In <strong>SLP EdTech v3.0 (November 2026)</strong>, scanning a school QR card signs a learner in within seconds.</li>
  <li><strong>Offline-First Practice &amp; Auto-Sync:</strong> Rural connectivity fluctuates throughout the day. Students can download practice sets, record answers locally on the device without an internet connection, and let our background sync engine reconcile attempts cleanly with PostgreSQL once connectivity returns.</li>
  <li><strong>All 10 Secondary Subjects in Khmer:</strong> Every lesson, quiz explanation, digital worksheet, and digital textbook is structured by grade (Grades 7–12) and subject with crisp Khmer script rendering across Android, iOS, and Next.js web views.</li>
</ul>

<h3>What Changed in Version 3.0 (November 2026)</h3>
<p>Delivering version 3.0 was a complete rebuild and redesign informed by two years of live telemetry and 16 nationwide workshops with teachers and school directors:</p>
<ul>
  <li>A redesigned, distraction-free learning flow that guides students from diagnostic quizzes into <strong>adaptive remedial learning paths</strong>.</li>
  <li>Standards-based interactive learning objects powered by <strong>SCORM, xAPI, and H5P</strong>.</li>
  <li>Gamified classmate challenges (with built-in chat safety reporting and user blocking), verifiable digital certificates, and one-tap result sharing to Telegram.</li>
  <li>Strengthened privacy controls, single sign-on (SSO) across web and mobile, and compliant in-app account deletion.</li>
</ul>

<blockquote>Explore the live Secondary Learning Platform at <a href="${SLP_WEB_URL}" target="_blank" rel="noopener noreferrer">slp.fedrupp.org</a>, or download SLP EdTech on <a href="${PLAY_STORE_URL}" target="_blank" rel="noopener noreferrer">Android</a> and <a href="${APP_STORE_URL}" target="_blank" rel="noopener noreferrer">iOS</a>.</blockquote>`,
  },
  {
    title:
      'Engineering a High-Concurrency National Examination System for 700,000+ Students',
    slug: 'engineering-national-examination-system-700k-students',
    excerpt:
      'Architectural lessons from delivering PISA-style competency assessments, Grade 12 Bac II mock exams, and scheduled national exams on slp.fedrupp.org.',
    featured_image_url: '/images/blogs/national-exam-architecture.svg',
    status: 'publish',
    is_featured: true,
    tags: JSON.stringify([
      'moeys',
      'slp',
      'edtech',
      'golang',
      'postgresql',
      'other',
    ]),
    published_at: new Date('2026-11-12T08:30:00Z'),
    content: `<p>Unlike self-paced study where traffic spreads evenly across the day, <strong>scheduled examinations</strong> create massive, synchronized traffic spikes: thousands of students across hundreds of schools open the exact same exam paper at 08:00 sharp and submit within the same closing window. Through the examination module on <a href="${SLP_WEB_URL}" target="_blank" rel="noopener noreferrer">slp.fedrupp.org</a> and the SLP EdTech mobile apps, <strong>more than 700,000 students</strong> have taken examinations.</p>

<h3>Three Tiers of Assessment We Built</h3>
<ul>
  <li><strong>PISA-Style Competency Practice:</strong> Interactive scenario-based items in mathematics, science, and reading designed to build analytical problem-solving rather than rote memorization.</li>
  <li><strong>Bac II Past Papers &amp; Timed Mock Exams:</strong> Grade 12 national Baccalaureate preparation with instant automated scoring and per-topic explanations.</li>
  <li><strong>Scheduled Monthly, Semester &amp; National Exams:</strong> Controlled exam windows with registered candidate verification, timer integrity, and automated grading pipelines.</li>
</ul>

<h3>How We Hardened the Microservices Backend</h3>
<p>To keep response times sub-100ms during peak national cohorts, we split examination delivery into focused containerized services managed via Docker and CI/CD:</p>
<ul>
  <li><strong>Go (Golang) Exam &amp; Play Services:</strong> Lightweight, low-memory Go services handle active exam sessions, question payload caching, and atomic submission ingestion.</li>
  <li><strong>Client-Side Answer Checkpointing:</strong> Every selected answer is persisted locally on the student's phone or browser immediately, ensuring zero lost work even if mobile data drops mid-exam.</li>
  <li><strong>PostgreSQL Indexing &amp; Connection Pooling:</strong> Carefully tuned composite indexes and connection pooling prevent lock contention when tens of thousands of submissions are scored simultaneously.</li>
</ul>

<p>Seeing students in provincial high schools practice Bac II and PISA assessments on <a href="${SLP_WEB_URL}" target="_blank" rel="noopener noreferrer">slp.fedrupp.org</a> with the exact same tools as students in Phnom Penh remains one of the most rewarding outcomes of our engineering work.</p>`,
  },
  {
    title:
      'Bridging EMIS, HRMIS, and the Model School Standard: Digital Data Systems in Cambodia’s General Education',
    slug: 'bridging-emis-hrmis-and-model-school-standard',
    excerpt:
      'How GEIP Data Management (geipdataadmin.fedrupp.org), Secondary Education DMS, and TUP/LUP training records connect classroom learning with national education governance.',
    featured_image_url: '/images/blogs/emis-hrmis-model-school.svg',
    status: 'publish',
    is_featured: true,
    tags: JSON.stringify(['moeys', 'geip', 'education', 'cambodia', 'other']),
    published_at: new Date('2026-10-19T07:45:00Z'),
    content: `<p>In many countries, student learning apps, school administrative records, and teacher training databases live in disconnected silos. A central priority of our work at the <strong>Faculty of Education, RUPP</strong> (<a href="${FEDRUPP_URL}" target="_blank" rel="noopener noreferrer">fedrupp.org</a>) for MoEYS's <em>General Education Improvement Project (GEIP)</em> was making sure these systems speak a single, coherent data language.</p>

<h3>Unifying Four Core Platforms</h3>
<ul>
  <li><strong>GEIP Data Management System (<a href="${GEIP_DMS_URL}" target="_blank" rel="noopener noreferrer">geipdataadmin.fedrupp.org</a>):</strong> Project-wide monitoring, enrolment, attendance, and World Bank / GPE indicator reporting.</li>
  <li><strong>Secondary Education Data Management System:</strong> School-level administration, bulk student account &amp; QR-card generation, and persistent learner records.</li>
  <li><strong>Model School Standard System:</strong> Structured school assessment against Cambodia's national Model School Standard indicators, giving principals and DPE/GSED officials clear, evidence-backed dashboards.</li>
  <li><strong>Teacher &amp; Leadership Upgrading Records (TUP &amp; LUP):</strong> Tracking professional development schedules, training cohorts, and certification records for secondary educators.</li>
</ul>

<h3>Why EMIS &amp; HRMIS Identifier Integration Matters</h3>
<p>By linking student and teacher records directly to MoEYS <strong>EMIS</strong> (Education Management Information System) and <strong>HRMIS</strong> (Human Resource Management Information System) unique identifiers, school leaders no longer re-enter duplicate spreadsheets. Teachers gain a live classroom view of each student's self-learning progress on <a href="${SLP_WEB_URL}" target="_blank" rel="noopener noreferrer">slp.fedrupp.org</a>, while Ministry teams gain trustworthy aggregate insights across 1,861 schools.</p>`,
  },
  {
    title:
      'AI in Cambodian Secondary Education: Adaptive Remedial Learning and Personalized Study Paths',
    slug: 'ai-adaptive-remedial-learning-cambodia',
    excerpt:
      'Combining learning telemetry, competency diagnostics, SCORM/xAPI standards, and AI-assisted study workflows to support Grade 7–12 learners in Cambodia.',
    featured_image_url: '/images/blogs/ai-adaptive-learning-cambodia.svg',
    status: 'publish',
    is_featured: true,
    tags: JSON.stringify(['ai', 'education', 'cambodia', 'moeys']),
    published_at: new Date('2026-09-22T10:00:00Z'),
    content: `<p>Artificial Intelligence in education delivers the greatest value not when it replaces teachers, but when it helps a single teacher with 45 students identify <em>exactly</em> which foundational concept each learner missed — and immediately offers tailored Khmer-language practice to close that gap.</p>

<h3>From Static Quizzes to Adaptive Remedial Paths</h3>
<p>Across our research at the Faculty of Education (RUPP) and production engineering on <a href="${SLP_WEB_URL}" target="_blank" rel="noopener noreferrer">slp.fedrupp.org</a>, we focused on three practical pillars of intelligent learning systems:</p>
<ul>
  <li><strong>Fine-Grained Competency Tagging:</strong> Organizing questions across all 10 secondary subjects by grade, chapter, cognitive level, and prerequisite concepts so every quiz attempt produces a structured diagnostic signal.</li>
  <li><strong>Personalized Remedial Recommendations:</strong> Automatically routing students who struggle on Bac II or PISA-style items toward targeted concept explanations, digital textbook sections, and scaffolded practice sets.</li>
  <li><strong>Interoperable Telemetry with xAPI, SCORM &amp; H5P:</strong> Capturing rich interaction events (time-on-task, hint usage, retry patterns) so learning analytics reflect true comprehension rather than raw final scores.</li>
</ul>

<h3>Responsible AI for Khmer-First Classrooms</h3>
<p>Deploying AI features in public secondary education requires strict guardrails: age-appropriate interactions, curriculum accuracy verified by subject specialists, low-latency responses on budget smartphones, and transparent analytics that empower teachers in the loop.</p>`,
  },
  {
    title:
      'Digital Education in Hasselt: Reflections from My M.Ed. Exchange Semester at Hogeschool PXL, Belgium',
    slug: 'digital-education-exchange-hogeschool-pxl-belgium',
    excerpt:
      'Lessons on European instructional design, digital pedagogy, and cross-cultural innovation from my Feb–Jun 2025 international exchange at PXL University of Applied Sciences and Arts.',
    featured_image_url: '/images/blogs/pxl-digital-education-belgium.svg',
    status: 'publish',
    is_featured: true,
    tags: JSON.stringify(['international', 'pxl', 'belgium', 'education']),
    published_at: new Date('2025-07-05T09:15:00Z'),
    content: `<p>From February to June 2025, as part of my Master of Education (M.Ed.) programme with the Royal University of Phnom Penh, I had the privilege of completing an international exchange semester in <strong>Digital Education</strong> at <strong>PXL University of Applied Sciences and Arts (Hogeschool PXL)</strong> in Hasselt, Belgium.</p>

<h3>Seeing EdTech Through an Educator’s Lens</h3>
<p>Stepping into classrooms and innovation labs in Belgium while simultaneously maintaining Cambodia's <a href="${SLP_WEB_URL}" target="_blank" rel="noopener noreferrer">SLP EdTech platform (slp.fedrupp.org)</a> gave me a rare dual perspective:</p>
<ul>
  <li><strong>Pedagogy Before Features:</strong> At PXL, every digital tool was evaluated against clear learning objectives, formative feedback loops, and learner autonomy — principles that directly shaped the redesigned learning flow in SLP EdTech v3.0.</li>
  <li><strong>Universal Design &amp; Accessibility:</strong> Observing inclusive European classroom practices inspired cleaner visual hierarchy, simpler QR-card onboarding, and better low-cognitive-load UI patterns for Grade 7–12 students back home.</li>
  <li><strong>Cross-Cultural Collaboration:</strong> Working alongside international educators and researchers in Hasselt strengthened my conviction that Cambodia's public EdTech platforms can meet global standards while staying deeply rooted in Khmer language and school culture.</li>
</ul>

<p>You can also explore my dedicated coursework and Personal &amp; Professional Development reflections from PXL on the <a href="/pxl">Hogeschool PXL section</a> of this portfolio.</p>`,
  },
  {
    title:
      'Where Software Engineering Meets Pedagogy: Graduating M.Ed. (Grade A) While Leading National Systems',
    slug: 'where-software-engineering-meets-pedagogy-med-rupp',
    excerpt:
      'Why earning a Master of Education at RUPP and leading 16 Training-of-Trainers (ToT) workshops transformed how I architect software for schools.',
    featured_image_url: '/images/blogs/med-software-engineering-synergy.svg',
    status: 'publish',
    is_featured: false,
    tags: JSON.stringify([
      'personal',
      'development',
      'education',
      'visothipong',
    ]),
    published_at: new Date('2026-08-14T08:00:00Z'),
    content: `<p>People sometimes ask why a software engineer with a Bachelor of Science in Software Engineering would pursue a <strong>Master of Education (M.Ed.)</strong>. After graduating with <strong>Grade A</strong> from the <strong>Faculty of Education at the Royal University of Phnom Penh (RUPP, 2024–2026)</strong> while serving as Lead Developer and Project Coordinator for GEIP EdTech, my answer is simple: <em>great education software cannot be designed from behind a code editor alone</em>.</p>

<h3>What Formal Education Studies Changed in My Engineering</h3>
<ul>
  <li><strong>Speaking Both Languages:</strong> Whether writing monthly/quarterly project proposals, aligning data models with the <em>Teacher Upgrading Program (TUP)</em> and <em>Leadership Upgrading Program (LUP)</em>, or translating Ministry policy into PostgreSQL schemas, understanding education policy eliminates costly translation gaps.</li>
  <li><strong>Lessons from 16 Workshops &amp; Training of Trainers (ToT):</strong> Standing in front of school directors, provincial officers, and teachers during 16 nationwide orientation and ToT workshops revealed UX friction points no automated test suite could ever catch.</li>
  <li><strong>Sustainable Handover &amp; Capacity Building:</strong> True national infrastructure means authoring clear architecture diagrams, API specifications, data dictionaries, and user guides — and training government technical staff to operate systems with confidence.</li>
</ul>`,
  },
  {
    title:
      'Why We Chose Flutter, Next.js, Go, and PostgreSQL for Low-Bandwidth Khmer-First Platforms',
    slug: 'low-bandwidth-khmer-first-stack-flutter-nextjs-go',
    excerpt:
      'A practical breakdown of our production stack behind slp.fedrupp.org: Flutter mobile apps, Next.js dashboards, Go & NestJS microservices, PostgreSQL, and Docker.',
    featured_image_url: '/images/blogs/khmer-first-low-bandwidth-stack.svg',
    status: 'publish',
    is_featured: false,
    tags: JSON.stringify(['moeys', 'slp', 'development', 'personal', 'other']),
    published_at: new Date('2026-06-10T09:00:00Z'),
    content: `<p>Over the past four years — from e-commerce apps in Phnom Penh and transit SDKs in Japan to running <a href="${SLP_WEB_URL}" target="_blank" rel="noopener noreferrer">slp.fedrupp.org</a> for 400,000+ installs — our engineering stack converged around four core pillars: <strong>Flutter, Next.js, Go (Golang), and PostgreSQL</strong>, complemented by <strong>NestJS, Vue/Nuxt, and Docker</strong>.</p>

<h3>Why Each Layer Earned Its Place</h3>
<ul>
  <li><strong>Flutter (Android &amp; iOS):</strong> Consistent Khmer script shaping across fragmented Android versions and iOS devices, smooth 60fps quiz animations on entry-level phones, and a unified Bloc architecture with local offline storage.</li>
  <li><strong>Next.js (TypeScript &amp; Tailwind CSS):</strong> Fast server-rendered pages and responsive administrative dashboards for school principals, teachers, and students accessing <a href="${SLP_WEB_URL}" target="_blank" rel="noopener noreferrer">slp.fedrupp.org</a> on desktop or mobile browsers.</li>
  <li><strong>Go (Golang) &amp; NestJS Microservices:</strong> Go gives us tiny container footprints, predictable latency, and effortless concurrency during national exam peaks, while NestJS provides rapid modular APIs for administrative workflows.</li>
  <li><strong>PostgreSQL + Docker CI/CD:</strong> Rock-solid relational integrity for EMIS/HRMIS-linked records, automated backups, single sign-on (SSO), and reproducible deployments across staging and production servers.</li>
</ul>`,
  },
  {
    title:
      'From a Full Scholarship at KIT to Leading National EdTech: My Journey as Roth Samnang Visothipong (រ័ត្ន សំណាងវិសុទ្ធិពង្ស)',
    slug: 'from-kit-scholarship-to-leading-national-edtech',
    excerpt:
      'Looking back on the path from Svay Rieng High School and a 100% Software Engineering scholarship at KIT to building digital public infrastructure for Cambodian learners.',
    featured_image_url: '/images/blogs/my-journey-kit-to-national-edtech.svg',
    status: 'publish',
    is_featured: false,
    tags: JSON.stringify([
      'visothipong',
      'រ័ត្ន សំណាងវិសុទ្ធិពង្ស',
      'roth',
      'pong',
      'personal',
    ]),
    published_at: new Date('2026-04-18T08:00:00Z'),
    content: `<p>Every engineer's career is shaped by the opportunities someone once gave them. Graduating from <strong>Svay Rieng High School</strong> in 2019 and earning a <strong>full (100%) scholarship</strong> to study Software Engineering at <strong>Kirirom Institute of Technology (KIT)</strong> opened a world of hands-on engineering that changed my life.</p>

<h3>Milestones Along the Way</h3>
<ul>
  <li><strong>University Internships (2019–2023):</strong> Building the KIT Student Feedback System (Next.js, Java Spring Boot, AWS), developing a Kotlin wireless train-ticket Android app &amp; SDK for <em>Paylessgate in Japan</em>, and leading web projects at Slecret and Kirirom Studio taught me how production teams ship reliable software.</li>
  <li><strong>Industry &amp; Teaching (2022–2023):</strong> Working as a Full-Stack Frontend Developer at <em>Zando Co., Ltd.</em>, building the <em>SCS E-Learning Quiz App</em> (10,000+ downloads), and teaching React Native to aspiring developers deepened my passion for learning technology.</li>
  <li><strong>National EdTech Leadership (2023–Present):</strong> Joining the Faculty of Education (<a href="${FEDRUPP_URL}" target="_blank" rel="noopener noreferrer">fedrupp.org</a>) and MoEYS's GEIP EdTech team to lead <a href="${SLP_WEB_URL}" target="_blank" rel="noopener noreferrer">SLP EdTech (slp.fedrupp.org)</a> — watching a platform grow from its first release to <strong>400,000+ installs</strong> and <strong>700,000+ examined students</strong> across 1,861 schools in my home country.</li>
</ul>

<p>Whether you are an educator, a fellow engineer, or an institution working on digital learning, school management systems, or AI in education — feel free to explore my <a href="/projects">Projects</a> or reach out via the <a href="/contact">Contact page</a>!</p>`,
  },
  {
    title:
      'Designing QR-Card Sign-In and Zero-Email School Onboarding for 1,861 Secondary Schools',
    slug: 'qr-card-signin-school-onboarding-slp-edtech',
    excerpt:
      'How SLP EdTech v3.0 eliminated student login friction across Cambodia with school-provisioned accounts, printable QR sign-in cards, and cross-platform SSO.',
    featured_image_url: '/images/blogs/qr-card-school-onboarding.svg',
    status: 'publish',
    is_featured: false,
    tags: JSON.stringify(['moeys', 'slp', 'edtech', 'flutter', 'other']),
    published_at: new Date('2026-12-03T08:30:00Z'),
    content: `<p>Most consumer apps assume every user owns a private email inbox or can receive paid SMS OTP codes. In public secondary education across Cambodia, that assumption breaks down immediately — especially for Grade 7–9 students or shared school tablet labs. When we designed <strong>SLP EdTech v3.0 (November 2026)</strong> on <a href="${SLP_WEB_URL}" target="_blank" rel="noopener noreferrer">slp.fedrupp.org</a>, rethinking authentication became our highest-leverage UX upgrade.</p>

<h3>How School-Led Provisioning &amp; QR Sign-In Work</h3>
<ul>
  <li><strong>Zero-Cost Bulk School Provisioning:</strong> Authorized school administrators create student accounts directly inside the school management portal, automatically linked to school and EMIS identifiers.</li>
  <li><strong>2-Second QR-Card Authentication:</strong> Schools print durable student QR cards. Scanning the card in the <a href="${PLAY_STORE_URL}" target="_blank" rel="noopener noreferrer">Android</a> or <a href="${APP_STORE_URL}" target="_blank" rel="noopener noreferrer">iOS</a> app exchanges a cryptographically signed token for a secure session — with username/password login always available as a backup.</li>
  <li><strong>Privacy &amp; Shared-Device Safety:</strong> We paired QR sign-in with single sign-on (SSO), fast account switching for shared classroom tablets, and self-service in-app account deletion.</li>
</ul>`,
  },
  {
    title:
      'Integrating SCORM, xAPI, and H5P Interactive Learning Standards in Next.js & Flutter',
    slug: 'integrating-scorm-xapi-h5p-flutter-nextjs',
    excerpt:
      'Engineering an interoperable courseware runtime on slp.fedrupp.org so interactive lessons work seamlessly across desktop browsers and mobile apps.',
    featured_image_url: '/images/blogs/scorm-xapi-h5p-standards.svg',
    status: 'publish',
    is_featured: false,
    tags: JSON.stringify([
      'moeys',
      'slp',
      'edtech',
      'nextjs',
      'flutter',
      'development',
    ]),
    published_at: new Date('2026-10-04T09:00:00Z'),
    content: `<p>Curriculum teams invest thousands of hours crafting interactive simulations, science labs, and language exercises. By building first-class support for <strong>SCORM, xAPI (Experience API), and H5P</strong> into <a href="${SLP_WEB_URL}" target="_blank" rel="noopener noreferrer">slp.fedrupp.org</a> and the SLP EdTech mobile apps, we ensured content authored by MoEYS and partner educators runs everywhere without vendor lock-in.</p>

<h3>Bridging Web Standards and Native Mobile</h3>
<ul>
  <li><strong>Unified Runtime Bridge:</strong> A lightweight JavaScript SCORM/xAPI adapter captures completion states, bookmarking, and granular Actor–Verb–Object events in both Next.js iframes and hardened Flutter WebViews.</li>
  <li><strong>Granular Learning Telemetry:</strong> Instead of recording only a final percentage, xAPI statements capture hint usage, time spent per concept, and retry sequences — feeding teacher dashboards and adaptive remedial recommendations.</li>
</ul>`,
  },
  {
    title:
      'Supporting Cambodia’s Teacher & Leadership Upgrading Programs (TUP & LUP) with Digital Systems',
    slug: 'supporting-cambodia-tup-lup-teacher-upgrading',
    excerpt:
      'Designing teacher professional development tracking, training schedules, and HRMIS-linked certification systems with the Faculty of Education at RUPP.',
    featured_image_url: '/images/blogs/tup-lup-teacher-upgrading.svg',
    status: 'publish',
    is_featured: false,
    tags: JSON.stringify(['education', 'cambodia', 'moeys', 'personal']),
    published_at: new Date('2026-07-24T08:15:00Z'),
    content: `<p>Student learning platforms succeed only when teachers and school leaders are equally supported. At the <strong>Faculty of Education, Royal University of Phnom Penh (<a href="${FEDRUPP_URL}" target="_blank" rel="noopener noreferrer">fedrupp.org</a>)</strong>, Cambodia's <strong>Teacher Upgrading Program (TUP)</strong> and <strong>Leadership Upgrading Program (LUP)</strong> play a pivotal role in strengthening secondary school instruction and governance.</p>

<h3>Digitizing the Educator Lifecycle</h3>
<ul>
  <li><strong>Training Schedules &amp; Cohort Tracking:</strong> Structured records for enrollment, module completion, practicum milestones, and continuing professional development.</li>
  <li><strong>HRMIS Identifier Alignment:</strong> Linking teacher training and certification records to MoEYS HRMIS unique identifiers ensures institutional continuity as educators advance in their careers.</li>
  <li><strong>Connecting Training to Classroom Practice:</strong> Educators apply digital pedagogy directly on <a href="${SLP_WEB_URL}" target="_blank" rel="noopener noreferrer">slp.fedrupp.org</a> using live student progress analytics and Model School Standard dashboards.</li>
</ul>`,
  },
  {
    title:
      'Lessons from 16 Nationwide Workshops: Training Educators and Handing Over Government Systems',
    slug: 'lessons-from-16-workshops-training-of-trainers-cambodia',
    excerpt:
      'Field reflections by Roth Samnang Visothipong on leading 16 Training-of-Trainers (ToT) workshops, writing technical documentation, and building capacity for MoEYS.',
    featured_image_url: '/images/blogs/lessons-16-tot-workshops.svg',
    status: 'publish',
    is_featured: false,
    tags: JSON.stringify([
      'personal',
      'development',
      'visothipong',
      'រ័ត្ន សំណាងវិសុទ្ធិពង្ស',
      'cambodia',
    ]),
    published_at: new Date('2026-05-15T08:00:00Z'),
    content: `<p>Shipping code to production is only half the job of a public-sector software lead. Over the course of the GEIP EdTech initiative, leading <strong>16 workshops</strong>, delivering <strong>Training of Trainers (ToT)</strong>, and training MoEYS technical teams taught me what makes digital transformation last long after a release deploy.</p>

<h3>Three Principles of Sustainable System Handover</h3>
<ul>
  <li><strong>Documentation as a First-Class Deliverable:</strong> Architecture diagrams, API specifications, data dictionaries, deployment playbooks, and illustrated Khmer user guides turn complex microservices into transparent, operable systems.</li>
  <li><strong>Watching Real Users in the Room:</strong> Observing principals and teachers onboard whole classrooms live during workshops directly inspired our simplified QR-card sign-in and cleaner school reporting views on <a href="${SLP_WEB_URL}" target="_blank" rel="noopener noreferrer">slp.fedrupp.org</a>.</li>
  <li><strong>Capacity Building Over Dependency:</strong> Empowering government engineers and master trainers to operate, monitor, and teach the platform ensures lasting impact across all 1,861 schools.</li>
</ul>`,
  },
  {
    title:
      'Five Months in Hasselt: Daily Life, Cycling Culture, and Studying Digital Education in Belgium',
    slug: 'five-months-in-hasselt-life-and-digital-education-in-belgium',
    excerpt:
      'Personal reflections from my Feb – Jun 2025 international exchange semester at Hogeschool PXL in Hasselt, Belgium — adapting from tropical Phnom Penh to Flemish cycling life, seminar discussions, and working across two time zones.',
    featured_image_url: '/images/blogs/life-and-study-hasselt-belgium.svg',
    status: 'publish',
    is_featured: false,
    tags: JSON.stringify([
      'international',
      'pxl',
      'belgium',
      'education',
      'visothipong',
      'រ័ត្ន សំណាងវិសុទ្ធិពង្ស',
    ]),
    published_at: new Date('2025-06-24T09:00:00Z'),
    content: `<p>Landing in Belgium in February 2025 felt like stepping into an entirely new rhythm of life. Leaving 34°C Phnom Penh for crisp winter mornings in <strong>Hasselt</strong> — the capital of Flanders’ Limburg province — kicked off five unforgettable months studying <strong>Digital Education</strong> at <strong>PXL University of Applied Sciences and Arts (Hogeschool PXL)</strong> as part of my Master of Education at the Royal University of Phnom Penh.</p>

<h3>Two Wheels, Four Seasons, and a Compact Student City</h3>
<p>In Hasselt, a bicycle is more than transport — it is daily independence. Within my first week, commuting along dedicated red cycle paths past brick townhouses and the Groene Boulevard became second nature. In February and March, that meant winter gloves and rain jackets; by May and June, daylight stretched past 9:30 PM under blooming green trees along the Albert Canal.</p>

<h3>Inside PXL-Education Seminars</h3>
<ul>
  <li><strong>Lecturers as Coaches:</strong> Classes at PXL were flat, interactive, and practice-driven. Instead of memorizing slides, we debated instructional choices, tested digital tools against Universal Design for Learning (UDL), and reflected honestly through the GRROW coaching model.</li>
  <li><strong>Two Time Zones in One Day:</strong> Because Cambodia is 5 to 6 hours ahead of Belgium, 7:00 AM in Hasselt was early afternoon in Phnom Penh. Reviewing <a href="${SLP_WEB_URL}" target="_blank" rel="noopener noreferrer">slp.fedrupp.org</a> releases over morning coffee before cycling to campus let me connect real software engineering decisions directly to afternoon pedagogy seminars.</li>
  <li><strong>Community Beyond the Classroom:</strong> Campus lunches at PXL catering, casual football games, weekend train rides to Leuven, Ghent, Brussels, and Bruges, and friendships with Belgian and international peers taught me how openness and trust fuel great education.</li>
</ul>`,
  },
  {
    title:
      'Comparative Digital Pedagogy: What Flemish Classrooms and Cambodian EdTech Can Learn From Each Other',
    slug: 'comparative-digital-pedagogy-flanders-belgium-and-cambodia',
    excerpt:
      'Comparing classroom autonomy, Universal Design for Learning, and mobile-first scale between Hogeschool PXL in Flanders, Belgium and Cambodia’s 1,861-school SLP EdTech ecosystem.',
    featured_image_url:
      '/images/blogs/comparative-digital-pedagogy-belgium-cambodia.svg',
    status: 'publish',
    is_featured: false,
    tags: JSON.stringify([
      'international',
      'pxl',
      'belgium',
      'edtech',
      'slp',
      'cambodia',
    ]),
    published_at: new Date('2025-07-10T09:00:00Z'),
    content: `<p>Studying <strong>Digital Education at Hogeschool PXL</strong> in Belgium while helping architect Cambodia’s national self-learning platform (<a href="${SLP_WEB_URL}" target="_blank" rel="noopener noreferrer">slp.fedrupp.org</a>) gave me a front-row view of two very different educational ecosystems solving the same human challenge: helping teachers teach clearly and students learn deeply.</p>

<h3>Where Flanders Excels: Pedagogical Trust &amp; Multimodal Clarity</h3>
<p>In Belgian schools, technology rarely takes center stage for its own sake. Teachers enjoy strong professional autonomy and use structured routines — non-verbal signals, visual demonstrations, checks for understanding, and formative scaffolding — to keep cognitive load low for every student.</p>

<h3>Where Cambodia Innovates: Mobile-First Scale &amp; Inclusive Reach</h3>
<p>Across Cambodia’s 1,861 secondary schools, we cannot assume every learner sits behind a desktop laptop on fiber broadband. Necessity drove innovations like instant <strong>QR-card student sign-in</strong>, lightweight native Flutter apps (<a href="${PLAY_STORE_URL}" target="_blank" rel="noopener noreferrer">Android</a> &amp; <a href="${APP_STORE_URL}" target="_blank" rel="noopener noreferrer">iOS</a>), and high-throughput Go microservices that stay responsive during nationwide exam hours.</p>

<h3>Bringing Both Worlds Together in SLP EdTech v3.0</h3>
<p>The richest insight from my exchange semester was realizing these strengths complement each other: combining Flemish Universal Design for Learning and self-regulated learning checkpoints with Cambodia’s resilient, mobile-first national platform architecture.</p>`,
  },
];

const initialPPDPosts = [
  {
    title:
      'Universal Design for Learning (UDL) at Hogeschool PXL: Designing Software That Teaches Every Learner',
    slug: 'universal-design-for-learning-digital-pedagogy-pxl',
    excerpt:
      'How PXL-Education’s seminars on Universal Design for Learning reshaped my approach to Engagement, Representation, and Action & Expression inside SLP EdTech (slp.fedrupp.org).',
    thumbnail_url: '/images/pxl/ppd-udl-inclusive-design.svg',
    featured_image_url: '/images/pxl/ppd-udl-inclusive-design.svg',
    status: 'publish',
    is_featured: true,
    tags: JSON.stringify([
      'UDL',
      'Digital Education',
      'Hogeschool PXL',
      'Pedagogy',
      'SLP EdTech',
    ]),
    published_at: new Date('2025-03-18T10:00:00Z'),
    content: `<p>Before arriving at <strong>Hogeschool PXL in Hasselt</strong>, my instincts when solving a learning bottleneck often started with software architecture: faster APIs, cleaner database queries, or smoother mobile caching. During our March seminars in <strong>Digital Education</strong>, exploring <strong>Universal Design for Learning (UDL)</strong> added a crucial second lens — <em>cognitive accessibility</em>.</p>

<h3>Three UDL Pillars Seen Through an Engineer-Educator’s Eyes</h3>
<ul>
  <li><strong>Multiple Means of Engagement:</strong> Learners stay motivated when goals feel achievable and progress is visible without anxiety. At PXL, we examined how low-stakes formative checkpoints build confidence far better than single high-stakes tests.</li>
  <li><strong>Multiple Means of Representation:</strong> Complex STEM concepts shouldn’t rely on dense walls of text alone. Pairing concise Khmer explanations with visual diagrams, worked examples, and interactive simulations helps diverse learners grasp abstract ideas.</li>
  <li><strong>Multiple Means of Action &amp; Expression:</strong> Giving students immediate item-level feedback and varied practice formats turns passive reading into active self-testing.</li>
</ul>

<h3>Personal Growth Takeaway</h3>
<p>Connecting Flemish UDL theory directly to <a href="${SLP_WEB_URL}" target="_blank" rel="noopener noreferrer">slp.fedrupp.org</a> helped me grow into the <strong>Innovator &amp; Researcher</strong> competence on the Flemish teacher framework: every UI screen is itself a pedagogical intervention.</p>`,
  },
  {
    title:
      'Inside Belgian Classrooms: How Non-Verbal Signals and Visual Scaffolding Transform Learning',
    slug: 'inside-belgian-classrooms-visual-cues-and-autonomy',
    excerpt:
      'Reflections from observing live classroom teaching in Belgium — why calm non-verbal signals, "Mime & Model" demonstrations, and checking for understanding matter for both STEM labs and EdTech UX.',
    thumbnail_url: '/images/pxl/flemish-classroom-observation.svg',
    featured_image_url: '/images/pxl/flemish-classroom-observation.svg',
    status: 'publish',
    is_featured: true,
    tags: JSON.stringify([
      'Classroom Observation',
      'Belgium',
      'PPD Coaching',
      'Instructional Clarity',
    ]),
    published_at: new Date('2025-04-22T10:00:00Z'),
    content: `<p>One of the most humbling moments of my semester in Belgium happened not in a university lecture hall, but while sitting quietly at the back of a Belgian classroom observing daily teaching practice.</p>

<h3>What Surprised Me Most</h3>
<p>The teacher never raised her voice to regain control during transitions. Instead, she relied on a repeatable four-step rhythm:</p>
<ol>
  <li><strong>Calm Non-Verbal Signal:</strong> Raising one hand silently until every student mirrored the gesture within five seconds.</li>
  <li><strong>Visual Demonstration (&ldquo;Mime &amp; Model&rdquo;):</strong> Holding up the exact workbook, pointing visually to the page, and modeling the first action before anyone moved.</li>
  <li><strong>Check for Understanding:</strong> Asking two students to restate the task and page number in their own words.</li>
  <li><strong>Timed &ldquo;Go&rdquo; Signal:</strong> Displaying a visual countdown timer on screen so students transitioned with clear focus.</li>
</ol>

<h3>Encountering Myself as an Educator</h3>
<p>Reflecting afterward for <strong>PPD Coaching Session 2</strong>, a single quote stayed with me: <em>&ldquo;If students are confused, look first at the clarity of our instruction.&rdquo;</em> Whether leading a high school STEM lab or designing a first-time digital onboarding flow for Cambodian students, breaking transitions into unmistakable visual steps eliminates confusion before it starts.</p>`,
  },
  {
    title:
      'Executive Functions Across Two Time Zones: Studying at PXL While Supporting National EdTech',
    slug: 'executive-functions-across-two-timezones-hasselt',
    excerpt:
      'Auditing Planning, Organization, Time Management, Working Memory, and Metacognition while balancing full-time M.Ed. seminars in Hasselt with MoEYS EdTech engineering in Phnom Penh.',
    thumbnail_url: '/images/pxl/two-timezones-coding.svg',
    featured_image_url: '/images/pxl/two-timezones-coding.svg',
    status: 'publish',
    is_featured: true,
    tags: JSON.stringify([
      'Executive Functions',
      'Self-Regulation',
      'Time Management',
      'Hasselt',
    ]),
    published_at: new Date('2025-05-08T10:00:00Z'),
    content: `<p>In <strong>PPD Coaching Session 1</strong> at Hogeschool PXL, we rated our own <strong>Executive Functions</strong> on a 7-point scale — Planning (6/7), Organization (6/7), Time Management (5/7), Working Memory (6/7), and Metacognition (5/7). Living 9,500 km away from Phnom Penh put every single one of those ratings to a real-world stress test.</p>

<h3>The 7:00 AM CET ↔ 1:00 PM ICT Routine</h3>
<p>Because Cambodia sits 5 to 6 hours ahead of Belgium, my mornings in Hasselt began with focused engineering check-ins, code reviews, and architecture notes for our team working afternoon hours in Phnom Penh. By 9:00 AM, I zipped up my jacket, unlocked my bicycle, and rode to PXL campus to switch completely into student and researcher mode.</p>

<h3>Where I Grew Most: Time Management &amp; Metacognition</h3>
<ul>
  <li><strong>Clear Context Boundaries:</strong> Instead of letting chat notifications bleed into seminar discussions, writing structured async specifications each morning freed my mind to be 100% present in class.</li>
  <li><strong>Honest Metacognitive Check-Ins:</strong> Weekly reflection journals helped me notice when perfectionism slowed down writing, teaching me to iterate in smaller, calmer milestones.</li>
</ul>`,
  },
  {
    title:
      'Cycling Through Limburg’s Seasons: Reflections on Student Life and Community in Hasselt, Belgium',
    slug: 'cycling-seasons-and-community-life-in-hasselt-belgium',
    excerpt:
      'From frosty February bike commutes to 9:30 PM golden spring evenings — how daily student life, campus lunches, football, and rail trips across Belgium shaped my international outlook.',
    thumbnail_url: '/images/pxl/hasselt-campus-cycling.svg',
    featured_image_url: '/images/pxl/hasselt-campus-cycling.svg',
    status: 'publish',
    is_featured: false,
    tags: JSON.stringify([
      'Life in Belgium',
      'Hasselt',
      'Cultural Participant',
      'International Exchange',
    ]),
    published_at: new Date('2025-05-26T10:00:00Z'),
    content: `<p>Competence #10 in the Flemish teacher framework is <strong>&ldquo;The Teacher as a Cultural Participant.&rdquo;</strong> Living in <strong>Hasselt</strong> from February to June 2025 showed me why personal growth and cultural curiosity belong right alongside technical and pedagogical training.</p>

<h3>Everyday Moments I Still Carry With Me</h3>
<ul>
  <li><strong>Winter-to-Spring on Two Wheels:</strong> Learning to cycle everywhere — through chilly February drizzle and later beneath bright green spring canopies along Hasselt’s ring boulevard — taught patience, independence, and appreciation for human-scale city design.</li>
  <li><strong>Table Conversations at PXL:</strong> Sharing affordable, warm meals at the PXL student restaurant with Belgian and fellow exchange classmates turned cultural differences into everyday curiosity.</li>
  <li><strong>Exploring Belgium by Train:</strong> Weekend journeys through Leuven’s historic university libraries, Ghent’s canals, Brussels’ museums, and Bruges’ cobblestones deepened my appreciation for how Europe preserves heritage while investing deeply in public education.</li>
</ul>`,
  },
  {
    title:
      'From the 10 Flemish Teacher Competences to Cambodia’s Model School Standard: Final PXL Synthesis',
    slug: 'flemish-teacher-competences-to-cambodia-model-schools',
    excerpt:
      'Synthesizing five months of Digital Education and PPD coaching at Hogeschool PXL into concrete leadership and EdTech practices back at RUPP and MoEYS Cambodia.',
    thumbnail_url: '/images/pxl/cambodia-belgium-bridge.svg',
    featured_image_url: '/images/pxl/cambodia-belgium-bridge.svg',
    status: 'publish',
    is_featured: false,
    tags: JSON.stringify([
      'Flemish Competences',
      'Model School Standard',
      'Hogeschool PXL',
      'RUPP',
      'Cambodia',
    ]),
    published_at: new Date('2025-06-16T10:00:00Z'),
    content: `<p>As my exchange semester at <strong>Hogeschool PXL</strong> wrapped up in June 2025, looking back across all <strong>10 Flemish Basic Competences</strong> revealed how much my identity had evolved — from a software engineer building tools <em>for</em> schools into an educator-engineer thinking <em>from inside</em> the classroom.</p>

<h3>Four Concrete Commitments Brought Back to Cambodia</h3>
<ol>
  <li><strong>Supervisor of Learning:</strong> Embed clear visual scaffolding, formative feedback, and self-regulated learning loops into <a href="${SLP_WEB_URL}" target="_blank" rel="noopener noreferrer">SLP EdTech v3.0</a>.</li>
  <li><strong>Organizer &amp; Communicator:</strong> Apply structured, step-by-step demonstrations and checks for understanding across our nationwide Training-of-Trainers (ToT) workshops.</li>
  <li><strong>Innovator &amp; Researcher:</strong> Pair production telemetry with educational research at the Royal University of Phnom Penh (contributing to completing my M.Ed. with Grade A).</li>
  <li><strong>Member of the Educational Community:</strong> Keep building bridges between Cambodian public-sector EdTech teams and international academic partners like Hogeschool PXL.</li>
</ol>`,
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

  for (let i = 0; i < cvProjects.length; i += 1) {
    const p = cvProjects[i];
    const existing = await prisma.projects.findUnique({
      where: { slug: p.slug },
    });

    if (!existing) {
      const updatedAt = new Date(Date.now() - i * 60000);
      await prisma.projects.create({
        data: {
          ...p,
          updated_at: updatedAt,
        },
      });
    } else if (
      !existing.link_demo &&
      !existing.link_github &&
      !existing.content?.includes('Architecture &amp; Engineering Highlights')
    ) {
      // Upgrade previously seeded unlinked CV records once without overwriting future manual edits
      await prisma.projects.update({
        where: { slug: p.slug },
        data: {
          title: p.title,
          description: p.description,
          link_demo: p.link_demo,
          link_github: p.link_github,
          stacks: p.stacks,
          content: p.content,
        },
      });
    }
  }
}

async function seedBlogs() {
  for (let i = 0; i < initialBlogs.length; i += 1) {
    const b = initialBlogs[i];
    const existing = await prisma.blogs.findUnique({
      where: { slug: b.slug },
    });

    if (!existing) {
      await prisma.blogs.create({
        data: {
          ...b,
          created_at: b.published_at,
          updated_at: b.published_at,
        },
      });
    }
  }
}

async function seedPPDPosts() {
  for (let i = 0; i < initialPPDPosts.length; i += 1) {
    const post = initialPPDPosts[i];
    const existing = await prisma.ppd_posts.findUnique({
      where: { slug: post.slug },
    });

    if (!existing) {
      await prisma.ppd_posts.create({
        data: {
          ...post,
          created_at: post.published_at,
          updated_at: post.published_at,
        },
      });
    }
  }
}

async function main() {
  await seedProjects();
  await seedBlogs();
  await seedPPDPosts();
}

main()
  .then(async () => {
    console.log('✅ Synced CV key projects, blog articles, and PXL PPD posts');
    await prisma.$disconnect();
    process.exit(0);
  })
  .catch(async (e) => {
    console.error('❌ Seed failed:', e);
    await prisma.$disconnect();
    process.exit(1);
  });
