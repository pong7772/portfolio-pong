import {
  FiAward,
  FiBookOpen,
  FiBriefcase,
  FiCheckCircle,
  FiCode,
  FiFolder,
  FiGlobe,
  FiMail,
  FiMapPin,
  FiPhone,
  FiPrinter,
} from 'react-icons/fi';

const EXPERTISE_EDUCATION = [
  "Cambodia's general education system and MoEYS policies, programmes and projects",
  'Model School Standard: standards, school assessment and the supporting management system',
  'Teacher Upgrading Program (TUP) and Leadership Upgrading Program (LUP)',
  'GEIP project implementation (World Bank / GPE)',
  'Education data management, analysis and reporting',
  'Project proposal writing and education research',
  'Artificial intelligence (AI) in education',
];

const EXPERTISE_TECH = [
  'Full-stack web and mobile development (Flutter, Next.js, Go, PostgreSQL)',
  'Learning platforms, assessment and examination systems',
  'School, data and management information systems',
  'Microservices architecture, SSO, Docker & CI/CD operations',
];

const CV_EDUCATION = [
  {
    period: '2024 – 2026',
    degree: 'Master of Education (M.Ed.), graduated with Grade A',
    institution:
      'Faculty of Education, Royal University of Phnom Penh (RUPP), Cambodia',
  },
  {
    period: 'Feb – Jun 2025',
    degree:
      'International exchange semester in Digital Education (part of the M.Ed. programme)',
    institution:
      'PXL University of Applied Sciences and Arts (PXL Hogeschool), Hasselt, Belgium',
  },
  {
    period: '2019 – 2023',
    degree:
      'Bachelor of Science in Software Engineering, Grade A, full (100%) scholarship',
    institution: 'Kirirom Institute of Technology (KIT), Cambodia',
  },
  {
    period: '2019',
    degree: 'Upper Secondary School Certificate (Bac II)',
    institution: 'Svay Rieng High School, Svay Rieng Province',
  },
];

const GEIP_SECTIONS = [
  {
    heading: 'School and training management systems',
    items: [
      'Led and developed the GEIP data management system, a data management system for secondary education and the Model School Standard system, and integrated them with the EdTech platform.',
      'Developed student enrolment, attendance and school administrative records.',
      'Developed teacher training records: professional development tracking, training schedules and certification records.',
      'Linked student and teacher records to MoEYS EMIS and HRMIS unique identifiers.',
      'Developed and manage school account management: schools create student accounts free of charge, and students sign in with a QR card or a username and password.',
      "Led the development of student learning analytics and progress statistics, with a teacher view of each student's progress.",
    ],
  },
  {
    heading: 'Learning platform and examinations',
    items: [
      "Lead and fully manage the MoEYS EdTech application (renamed SLP EdTech in November 2026), the Ministry's free self-learning app for Grade 7–12 students on Android and iOS, from design and development through release and daily operation since June 2024; grown to 400,000+ installs and ~20,000 daily active students in 1,861 schools.",
      'Led the delivery of version 3.0 (November 2026), a complete rebuild and redesign of the app with a new learning experience, school and QR-card sign-in, in-app account deletion, and strengthened privacy and security.',
      'Led and developed lessons and quizzes with explanations for all 10 secondary subjects, organised by grade and subject, with Khmer-language content and a digital textbook library.',
      "Developed adaptive and personalised remedial learning paths based on each student's results.",
      'Led the development of the assessment and examination system: PISA-style practice in mathematics, science and reading, Bac II past papers and mock exams, and national exam access for registered candidates — more than 700,000 students have taken examinations through the MoEYS EdTech platform.',
      'Developed scheduled examinations (monthly, semester and national) with automated scoring, and offline practice that synchronises automatically when back online.',
      'Integrated international e-learning standards and interactive content (SCORM, xAPI and H5P) alongside gamified classmate challenges, certificates, and Telegram result sharing.',
    ],
  },
  {
    heading: 'Platform architecture, infrastructure and security',
    items: [
      "Led the design and development of the platform's microservices system and manage its integration across backend services, Android and iOS apps, web dashboards and data management systems.",
      'Led the migration of platform codebases, databases and servers between hosting environments, including from commercial cloud infrastructure.',
      'Implemented single sign-on (SSO), hardened the platform for high concurrency, and implemented data-protection, security and backup measures.',
      'Set up CI/CD pipelines and development, testing and staging environments with Git and Docker; publish and maintain apps on Google Play and the Apple App Store; configured end-user devices for schools.',
    ],
  },
  {
    heading: 'Quality, documentation, capacity building & coordination',
    items: [
      'Conduct unit and integration testing and quality assurance, and prepare architecture diagrams, API specifications, data dictionaries, deployment guides, user guides and orientation materials.',
      'Delivered Training of Trainers (ToT), led 16 workshops, trained MoEYS and government technical staff for system handover, and write monthly, quarterly and yearly project proposals.',
    ],
  },
];

const KEY_PROJECTS = [
  {
    project: 'MoEYS EdTech / SLP EdTech App (Android & iOS)',
    url: 'https://slp.fedrupp.org',
    client: 'MoEYS, GEIP',
    description:
      'Self-learning app & web portal (slp.fedrupp.org, Google Play & App Store) for Grades 7–12 in 10 subjects; 400,000+ installs, ~20,000 daily active students, 1,861 schools',
  },
  {
    project: 'GEIP Examination System',
    url: 'https://slp.fedrupp.org',
    client: 'MoEYS, GEIP',
    description:
      'PISA-style assessments, Bac II past papers and mock exams, and national exam access; 700,000+ students examined',
  },
  {
    project: 'GEIP Data Management System',
    url: 'https://geipdataadmin.fedrupp.org',
    client: 'MoEYS, GEIP',
    description: 'Management and reporting of project education data',
  },
  {
    project: 'Secondary Education Data Management System',
    url: 'https://slp.fedrupp.org',
    client: 'MoEYS',
    description: 'Data management for secondary schools',
  },
  {
    project: 'Model School Standard System',
    url: 'https://slp.fedrupp.org',
    client: 'MoEYS, GEIP',
    description: 'System supporting the Model School Standard and assessments',
  },
  {
    project: 'GEIP Self-Learning Platform & Learning Management',
    url: 'https://slp.fedrupp.org',
    client: 'MoEYS, GEIP',
    description: 'Lessons and course content for independent study',
  },
  {
    project: 'Faculty of Education Website',
    url: 'https://fedrupp.org',
    client: 'Royal University of Phnom Penh',
    description: 'Official Faculty of Education website (fedrupp.org)',
  },
  {
    project: 'Library Management System',
    url: 'https://fedrupp.org',
    client: 'Royal University of Phnom Penh',
    description:
      'Library management system for RUPP, including library booking',
  },
  {
    project: 'Student Feedback System',
    url: 'https://kit.edu.kh',
    client: 'Kirirom Institute of Technology',
    description:
      'Feedback from students to teachers and administrators (Next.js, Java Spring Boot, AWS)',
  },
  {
    project: 'Wireless Train-Ticket Mobile App',
    url: 'https://paylessgate.jp',
    client: 'Paylessgate, Japan',
    description: 'Android app and SDK replacing physical train cards',
  },
  {
    project: 'SCS E-Learning Quiz App',
    url: null,
    client: 'SCS E-Learning',
    description: 'Web dashboard and mobile quiz app; 10,000+ downloads',
  },
  {
    project: 'Social Platform for Tech Engineers',
    url: 'https://github.com/pong7772/fullstack-socail-app',
    client: 'Personal project',
    description:
      'Community platform built with Vue/Nuxt, Express, Prisma and MongoDB',
  },
];

const TECHNICAL_SKILLS = [
  {
    area: 'Programming languages',
    skills: 'Dart, Go (Golang), TypeScript, JavaScript, Java, Kotlin, Python',
  },
  {
    area: 'Backend development',
    skills:
      'Go (Golang), Node.js, NestJS, Express.js, Java Spring Boot, CodeIgniter, REST APIs, microservices, distributed systems',
  },
  {
    area: 'Frontend development',
    skills:
      'Next.js, React, Vue.js, Nuxt.js, Redux, Vuex, Tailwind CSS, Ant Design, Material UI, HTML, CSS',
  },
  {
    area: 'Mobile development',
    skills: 'Flutter (Android and iOS), Kotlin (Android SDK), React Native',
  },
  {
    area: 'Databases',
    skills: 'PostgreSQL, MongoDB, Firebase, Prisma ORM',
  },
  {
    area: 'DevOps and cloud',
    skills:
      'Docker, Git, GitHub, GitLab, SVN, Jenkins, CI/CD pipelines, Amazon Web Services (Amplify, S3), server and cloud migration',
  },
  {
    area: 'Security and integration',
    skills:
      'Single sign-on (SSO), data protection and backups, EMIS/HRMIS identifier integration',
  },
  {
    area: 'E-learning standards',
    skills: 'SCORM, xAPI, H5P',
  },
  {
    area: 'Engineering practices',
    skills: 'Microservices, MVC, Bloc pattern, Agile/Scrum, TDD',
  },
  {
    area: 'EdTech & learning design',
    skills:
      'Digital worksheets, adaptive learning, gamification, learning analytics, instructional design',
  },
  {
    area: 'Content & Design',
    skills: 'WordPress, SEO, Figma, Adobe XD, Jira',
  },
];

const CERTIFICATIONS = [
  'Certified Web Analyst (CWA), Web Analytics Association of Japan',
  'Amazon Web Services (AWS), online course certificate',
  'Mobile App Development Using Dart and Flutter, online course certificate',
  'React.js for Frontend Development, online course certificate',
  'Full Stack Development with Vue.js and Node.js, online course certificate',
  'Project Development Using Java, online course certificate',
  'Practical Git and GitHub Bootcamp for Developers, online course certificate',
  'Full-Stack E-Commerce System Bootcamp, certificate of completion',
  'Full-Stack Web Development Course, Instinct Institute, certificate of completion',
  'Python and Java Programming Bootcamps, certificates of completion',
  'Japanese Language Course, Mire Japanese School',
  '20 online licences and certificates from Udemy and Harvard University online courses',
];

const AWARDS = [
  'Lead developer of the MoEYS EdTech (SLP EdTech) application, which exceeded 400,000 installs',
  'Full (100%) scholarship for the Bachelor of Science in Software Engineering, Kirirom Institute of Technology',
  'Top 6 team, Smart Start competition',
  'Certificate of Participation and Outstanding Performance, Techo Startup Center and Techno Innovation',
];

const LANGUAGES = [
  {
    language: 'Khmer',
    level: 'Native (Speaking, Reading, Writing, Listening)',
  },
  {
    language: 'English',
    level: 'Very good (Speaking, Reading, Writing, Listening)',
  },
  {
    language: 'Japanese',
    level: 'Intermediate (Speaking, Reading, Writing, Listening)',
  },
];

const Resume = () => {
  const handlePrint = () => {
    if (typeof window !== 'undefined') {
      window.print();
    }
  };

  return (
    <div className='space-y-8'>
      <div className='flex flex-wrap items-center justify-between gap-3'>
        <p className='text-sm text-neutral-600 dark:text-neutral-400'>
          Updated Curriculum Vitae — Software Engineer &amp; Education
          Specialist
        </p>
        <button
          type='button'
          onClick={handlePrint}
          className='flex w-fit items-center gap-2 rounded-lg border border-neutral-300 bg-white px-4 py-2 text-sm font-medium text-neutral-700 shadow-sm transition-all hover:border-blue-500 hover:text-blue-600 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-300 dark:hover:border-blue-400 dark:hover:text-blue-400 print:hidden'
        >
          <FiPrinter size={16} />
          <span>Print / Save as PDF</span>
        </button>
      </div>

      {/* CV Header Card */}
      <div className='rounded-xl border border-blue-900/20 bg-gradient-to-r from-blue-900 via-blue-800 to-indigo-900 p-6 text-white shadow-md sm:p-8'>
        <h2 className='text-2xl font-bold tracking-wide sm:text-3xl'>
          ROTH SAMNANG VISOTHIPONG
        </h2>
        <p className='mt-1 text-base font-medium text-blue-200 sm:text-lg'>
          Software Engineer &nbsp;|&nbsp; Education Specialist
        </p>
        <div className='mt-4 flex flex-wrap gap-x-6 gap-y-2 text-xs text-blue-100 sm:text-sm'>
          <span className='flex items-center gap-1.5'>
            <FiPhone size={14} /> (+855) 10 987 772
          </span>
          <a
            href='mailto:visothipong7772@gmail.com'
            className='flex items-center gap-1.5 underline-offset-2 hover:underline'
          >
            <FiMail size={14} /> visothipong7772@gmail.com
          </a>
          <span className='flex items-center gap-1.5'>
            <FiMapPin size={14} /> Phnom Penh, Cambodia
          </span>
          <a
            href='https://www.linkedin.com/in/roth-samnangvisothipong-3333ab1aa/'
            target='_blank'
            rel='noreferrer'
            className='flex items-center gap-1.5 underline-offset-2 hover:underline'
          >
            <FiGlobe size={14} />{' '}
            linkedin.com/in/roth-samnangvisothipong-3333ab1aa
          </a>
        </div>
      </div>

      {/* Professional Profile */}
      <section className='space-y-3 rounded-xl border border-neutral-200 bg-white p-6 dark:border-neutral-800 dark:bg-neutral-900/50'>
        <h3 className='border-b border-neutral-200 pb-2 text-base font-bold uppercase tracking-wider text-blue-800 dark:border-neutral-800 dark:text-blue-400'>
          Professional Profile
        </h3>
        <div className='space-y-3 text-sm leading-relaxed text-neutral-700 dark:text-neutral-300'>
          <p>
            Software engineer and education specialist with professional
            full-stack development experience since 2022, including more than
            three years as Lead Developer of education systems for the Ministry
            of Education, Youth and Sport under the World Bank and GPE-financed
            Cambodia General Education Improvement Project (GEIP). Developed the
            GEIP data management system, a data management system for secondary
            education, the Model School Standard system, and the GEIP EdTech
            platform with its self-learning, learning management and examination
            modules. The MoEYS EdTech application (renamed SLP EdTech in 2026)
            has exceeded 400,000 installs and serves approximately 20,000 daily
            active students in 1,861 schools.
          </p>
          <p>
            In addition to software engineering, brings in-depth knowledge of
            Cambodia&apos;s education sector, including the Model School
            Standard, the Teacher Upgrading Program (TUP) and Leadership
            Upgrading Program (LUP), implementation of the GEIP project,
            education data management, project proposal writing, education
            research and the use of artificial intelligence (AI) in education.
          </p>
          <p>
            Experienced in web and mobile application development with Flutter,
            Next.js, Go (Golang), PostgreSQL, NestJS, Vue.js (Nuxt.js), React
            Native and Kotlin Android, with deployment using Docker and Git.
            Holds a Master of Education from the Royal University of Phnom Penh,
            including an exchange semester in Digital Education at PXL
            University of Applied Sciences and Arts, Belgium, and a Bachelor of
            Science in Software Engineering. Fluent in Khmer and English, with
            intermediate Japanese.
          </p>
        </div>
      </section>

      {/* Areas of Expertise */}
      <section className='space-y-4 rounded-xl border border-neutral-200 bg-white p-6 dark:border-neutral-800 dark:bg-neutral-900/50'>
        <h3 className='border-b border-neutral-200 pb-2 text-base font-bold uppercase tracking-wider text-blue-800 dark:border-neutral-800 dark:text-blue-400'>
          Areas of Expertise
        </h3>
        <div className='grid gap-6 md:grid-cols-2'>
          <div>
            <h4 className='mb-2 text-sm font-semibold text-blue-700 dark:text-blue-300'>
              Education Sector
            </h4>
            <ul className='list-disc space-y-1.5 pl-5 text-sm text-neutral-700 dark:text-neutral-300'>
              {EXPERTISE_EDUCATION.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className='mb-2 text-sm font-semibold text-blue-700 dark:text-blue-300'>
              Technology
            </h4>
            <ul className='list-disc space-y-1.5 pl-5 text-sm text-neutral-700 dark:text-neutral-300'>
              {EXPERTISE_TECH.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Education */}
      <section className='space-y-4 rounded-xl border border-neutral-200 bg-white p-6 dark:border-neutral-800 dark:bg-neutral-900/50'>
        <h3 className='flex items-center gap-2 border-b border-neutral-200 pb-2 text-base font-bold uppercase tracking-wider text-blue-800 dark:border-neutral-800 dark:text-blue-400'>
          <FiBookOpen size={18} /> Education
        </h3>
        <div className='divide-y divide-neutral-200 dark:divide-neutral-800'>
          {CV_EDUCATION.map((edu) => (
            <div
              key={edu.degree}
              className='flex flex-col gap-1 py-3 first:pt-0 last:pb-0 sm:flex-row sm:gap-6'
            >
              <span className='w-36 flex-shrink-0 text-sm font-semibold text-blue-700 dark:text-blue-400'>
                {edu.period}
              </span>
              <div>
                <p className='text-sm font-semibold text-neutral-800 dark:text-neutral-200'>
                  {edu.degree}
                </p>
                <p className='text-xs text-neutral-600 dark:text-neutral-400 sm:text-sm'>
                  {edu.institution}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Work Experience */}
      <section className='space-y-6 rounded-xl border border-neutral-200 bg-white p-6 dark:border-neutral-800 dark:bg-neutral-900/50'>
        <h3 className='flex items-center gap-2 border-b border-neutral-200 pb-2 text-base font-bold uppercase tracking-wider text-blue-800 dark:border-neutral-800 dark:text-blue-400'>
          <FiBriefcase size={18} /> Work Experience
        </h3>

        {/* GEIP Role */}
        <div className='space-y-3'>
          <div className='flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline'>
            <div>
              <h4 className='text-base font-bold text-neutral-900 dark:text-neutral-100'>
                Lead Developer (Software Engineer) and Project Coordinator
              </h4>
              <p className='text-sm font-medium text-neutral-600 dark:text-neutral-400'>
                GEIP EdTech Project, Faculty of Education / Ministry of
                Education, Youth and Sport (MoEYS)
              </p>
              <p className='text-xs text-neutral-500'>
                Cambodia General Education Improvement Project (GEIP), financed
                by the World Bank (IDA) and GPE
              </p>
            </div>
            <span className='text-sm font-semibold text-blue-700 dark:text-blue-400'>
              Sep 2023 – Present
            </span>
          </div>

          <div className='space-y-3 pl-1'>
            {GEIP_SECTIONS.map((sec) => (
              <div key={sec.heading} className='space-y-1.5'>
                <h5 className='text-xs font-semibold uppercase tracking-wide text-blue-700 dark:text-blue-300'>
                  {sec.heading}
                </h5>
                <ul className='list-disc space-y-1 pl-5 text-sm text-neutral-700 dark:text-neutral-300'>
                  {sec.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
            <p className='pt-1 text-xs text-neutral-600 dark:text-neutral-400'>
              <strong>Technologies:</strong> Flutter (Android and iOS), Next.js,
              Go (Golang), PostgreSQL, NestJS, Nuxt.js, Vue.js, Kotlin, Docker,
              Git
            </p>
          </div>
        </div>

        {/* Earlier Roles */}
        <div className='space-y-4 border-t border-neutral-200 pt-4 dark:border-neutral-800'>
          <div>
            <div className='flex flex-col justify-between sm:flex-row sm:items-baseline'>
              <h4 className='text-sm font-bold text-neutral-900 dark:text-neutral-100'>
                Software Developer — SCS E-Learning App
              </h4>
              <span className='text-xs font-semibold text-blue-700 dark:text-blue-400'>
                2023
              </span>
            </div>
            <ul className='mt-1 list-disc pl-5 text-sm text-neutral-700 dark:text-neutral-300'>
              <li>
                Developed web dashboards and the mobile application for the SCS
                E-Learning quiz app, reaching more than 10,000 downloads.
              </li>
            </ul>
          </div>

          <div>
            <div className='flex flex-col justify-between sm:flex-row sm:items-baseline'>
              <h4 className='text-sm font-bold text-neutral-900 dark:text-neutral-100'>
                React Native Instructor (Part-time)
              </h4>
              <span className='text-xs font-semibold text-blue-700 dark:text-blue-400'>
                2023
              </span>
            </div>
            <ul className='mt-1 list-disc space-y-1 pl-5 text-sm text-neutral-700 dark:text-neutral-300'>
              <li>
                Taught mobile application development with React Native to
                students.
              </li>
              <li>
                Developed a full-stack e-commerce training project with React
                Native, Redux, AWS Amplify and Amazon S3.
              </li>
            </ul>
          </div>

          <div>
            <div className='flex flex-col justify-between sm:flex-row sm:items-baseline'>
              <h4 className='text-sm font-bold text-neutral-900 dark:text-neutral-100'>
                Full-Stack Developer (Frontend) — Zando Co., Ltd., Phnom Penh
              </h4>
              <span className='text-xs font-semibold text-blue-700 dark:text-blue-400'>
                Mar 2022 – Dec 2022
              </span>
            </div>
            <ul className='mt-1 list-disc space-y-1 pl-5 text-sm text-neutral-700 dark:text-neutral-300'>
              <li>
                Developed the company&apos;s e-commerce mobile application with
                React Native and maintained the web codebase with React and
                Next.js.
              </li>
              <li>
                Participated in UI/UX design using Ant Design and Adobe XD.
              </li>
            </ul>
          </div>

          <div>
            <div className='flex flex-col justify-between sm:flex-row sm:items-baseline'>
              <h4 className='text-sm font-bold text-neutral-900 dark:text-neutral-100'>
                Internships during University — Kirirom Institute of Technology
                (KIT) &amp; Partner Companies
              </h4>
              <span className='text-xs font-semibold text-blue-700 dark:text-blue-400'>
                Sep 2019 – May 2023
              </span>
            </div>
            <ul className='mt-1 list-disc space-y-1 pl-5 text-sm text-neutral-700 dark:text-neutral-300'>
              <li>
                <strong>Paylessgate, Japan:</strong> Developed the frontend of
                an Android app and SDK for a wireless train-ticket scanner.
              </li>
              <li>
                <strong>KIT Incubation Center:</strong> Built the KIT Student
                Feedback System using Next.js, Java Spring Boot and AWS.
              </li>
              <li>
                <strong>Slecret:</strong> Developed website features with
                Nuxt.js, NestJS, Tailwind CSS and GitLab.
              </li>
              <li>
                <strong>Kirirom Studio:</strong> Project Leader &amp; Web
                Developer for the studio website in WordPress and SEO.
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Key Projects */}
      <section className='space-y-4 rounded-xl border border-neutral-200 bg-white p-6 dark:border-neutral-800 dark:bg-neutral-900/50'>
        <h3 className='flex items-center gap-2 border-b border-neutral-200 pb-2 text-base font-bold uppercase tracking-wider text-blue-800 dark:border-neutral-800 dark:text-blue-400'>
          <FiFolder size={18} /> Key Projects
        </h3>
        <div className='overflow-x-auto'>
          <table className='w-full text-left text-sm'>
            <thead>
              <tr className='border-b border-neutral-200 text-xs uppercase text-neutral-500 dark:border-neutral-800'>
                <th className='py-2 pr-4'>Project</th>
                <th className='py-2 pr-4'>Client / Organisation</th>
                <th className='py-2'>Description</th>
              </tr>
            </thead>
            <tbody className='divide-y divide-neutral-200 dark:divide-neutral-800'>
              {KEY_PROJECTS.map((item) => (
                <tr key={item.project}>
                  <td className='py-2.5 pr-4 font-semibold text-neutral-800 dark:text-neutral-200'>
                    {item.url ? (
                      <a
                        href={item.url}
                        target='_blank'
                        rel='noopener noreferrer'
                        className='text-blue-700 underline-offset-2 hover:underline dark:text-blue-400'
                      >
                        {item.project} ↗
                      </a>
                    ) : (
                      item.project
                    )}
                  </td>
                  <td className='py-2.5 pr-4 text-neutral-600 dark:text-neutral-400'>
                    {item.client}
                  </td>
                  <td className='py-2.5 text-neutral-700 dark:text-neutral-300'>
                    {item.description}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Technical Skills */}
      <section className='space-y-4 rounded-xl border border-neutral-200 bg-white p-6 dark:border-neutral-800 dark:bg-neutral-900/50'>
        <h3 className='flex items-center gap-2 border-b border-neutral-200 pb-2 text-base font-bold uppercase tracking-wider text-blue-800 dark:border-neutral-800 dark:text-blue-400'>
          <FiCode size={18} /> Technical Skills
        </h3>
        <div className='divide-y divide-neutral-200 dark:divide-neutral-800'>
          {TECHNICAL_SKILLS.map((row) => (
            <div
              key={row.area}
              className='flex flex-col gap-1 py-2.5 first:pt-0 last:pb-0 sm:flex-row sm:gap-6'
            >
              <span className='w-52 flex-shrink-0 text-sm font-semibold text-blue-700 dark:text-blue-400'>
                {row.area}
              </span>
              <span className='text-sm text-neutral-700 dark:text-neutral-300'>
                {row.skills}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Certifications, Awards & Languages */}
      <div className='grid gap-6 md:grid-cols-2'>
        <section className='space-y-3 rounded-xl border border-neutral-200 bg-white p-6 dark:border-neutral-800 dark:bg-neutral-900/50'>
          <h3 className='flex items-center gap-2 border-b border-neutral-200 pb-2 text-base font-bold uppercase tracking-wider text-blue-800 dark:border-neutral-800 dark:text-blue-400'>
            <FiCheckCircle size={18} /> Training &amp; Certifications
          </h3>
          <ul className='list-disc space-y-1.5 pl-5 text-sm text-neutral-700 dark:text-neutral-300'>
            {CERTIFICATIONS.map((cert) => (
              <li key={cert}>{cert}</li>
            ))}
          </ul>
        </section>

        <div className='space-y-6'>
          <section className='space-y-3 rounded-xl border border-neutral-200 bg-white p-6 dark:border-neutral-800 dark:bg-neutral-900/50'>
            <h3 className='flex items-center gap-2 border-b border-neutral-200 pb-2 text-base font-bold uppercase tracking-wider text-blue-800 dark:border-neutral-800 dark:text-blue-400'>
              <FiAward size={18} /> Awards &amp; Achievements
            </h3>
            <ul className='list-disc space-y-1.5 pl-5 text-sm text-neutral-700 dark:text-neutral-300'>
              {AWARDS.map((award) => (
                <li key={award}>{award}</li>
              ))}
            </ul>
          </section>

          <section className='space-y-3 rounded-xl border border-neutral-200 bg-white p-6 dark:border-neutral-800 dark:bg-neutral-900/50'>
            <h3 className='flex items-center gap-2 border-b border-neutral-200 pb-2 text-base font-bold uppercase tracking-wider text-blue-800 dark:border-neutral-800 dark:text-blue-400'>
              <FiGlobe size={18} /> Languages
            </h3>
            <div className='space-y-2 text-sm'>
              {LANGUAGES.map((lang) => (
                <div
                  key={lang.language}
                  className='flex items-center justify-between gap-4'
                >
                  <span className='font-semibold text-neutral-800 dark:text-neutral-200'>
                    {lang.language}
                  </span>
                  <span className='text-neutral-600 dark:text-neutral-400'>
                    {lang.level}
                  </span>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default Resume;
