import { CAREERS } from '@/common/constant/careers';
import { EDUCATION } from '@/common/constant/education';
import { LEARN_CONTENTS } from '@/common/constant/learn';
import prisma from '@/common/libs/prisma';

export interface LivePortfolioSnapshot {
  projects: Array<{
    title: string;
    slug: string;
    description: string;
    link_demo: string | null;
    link_github: string | null;
    stacks: string[];
    is_featured: boolean;
  }>;
  blogs: Array<{
    title: string;
    slug: string;
    excerpt: string;
    tags: string[];
  }>;
  ppdPosts: Array<{
    title: string;
    slug: string;
    excerpt: string;
    tags: string[];
  }>;
}

let cachedSnapshot: { data: LivePortfolioSnapshot; expiresAt: number } | null =
  null;

function parseJsonArray(raw: string | null | undefined): string[] {
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.map(String) : [];
  } catch {
    return [];
  }
}

export async function getLivePortfolioSnapshot(): Promise<LivePortfolioSnapshot> {
  const now = Date.now();
  if (cachedSnapshot && cachedSnapshot.expiresAt > now) {
    return cachedSnapshot.data;
  }

  try {
    const [projectsRaw, blogsRaw, ppdRaw] = await Promise.all([
      prisma.projects.findMany({
        where: { is_show: true },
        orderBy: [{ is_featured: 'desc' }, { updated_at: 'desc' }],
        select: {
          title: true,
          slug: true,
          description: true,
          link_demo: true,
          link_github: true,
          stacks: true,
          is_featured: true,
        },
      }),
      prisma.blogs.findMany({
        where: { status: 'publish' },
        orderBy: [{ is_featured: 'desc' }, { published_at: 'desc' }],
        select: {
          title: true,
          slug: true,
          excerpt: true,
          tags: true,
        },
      }),
      prisma.ppd_posts.findMany({
        where: { status: 'publish' },
        orderBy: [{ is_featured: 'desc' }, { published_at: 'desc' }],
        select: {
          title: true,
          slug: true,
          excerpt: true,
          tags: true,
        },
      }),
    ]);

    const data: LivePortfolioSnapshot = {
      projects: projectsRaw.map((p) => ({
        title: p.title,
        slug: p.slug,
        description: p.description,
        link_demo: p.link_demo,
        link_github: p.link_github,
        stacks: parseJsonArray(p.stacks),
        is_featured: p.is_featured,
      })),
      blogs: blogsRaw.map((b) => ({
        title: b.title,
        slug: b.slug,
        excerpt: b.excerpt || '',
        tags: parseJsonArray(b.tags),
      })),
      ppdPosts: ppdRaw.map((p) => ({
        title: p.title,
        slug: p.slug,
        excerpt: p.excerpt || '',
        tags: parseJsonArray(p.tags),
      })),
    };

    cachedSnapshot = { data, expiresAt: now + 60_000 };
    return data;
  } catch {
    return { projects: [], blogs: [], ppdPosts: [] };
  }
}

export const VISOTHIPONG_CORE_PROFILE = `
# Identity & Summary
- **Full Name**: Roth Samnang Visothipong (Khmer: រ័ត្ន សំណាងវិសុទ្ធិពង្ស), also known as **Visothipong** or **Pong** (@pong7772).
- **Title**: Lead Software Engineer & Education Specialist.
- **Location**: Phnom Penh, Cambodia 🇰🇭 (originally from Svay Rieng Province).
- **Languages**: Khmer (Native), English (Professional working & academic proficiency).
- **Contact & Profiles**:
  - Email: visothipong7772@gmail.com
  - Portfolio: https://pongpofolio-s6n8.vercel.app
  - Flagship Platform: https://slp.fedrupp.org
  - GitHub: https://github.com/pong7772
  - LinkedIn: https://www.linkedin.com/in/roth-samnangvisothipong-3333ab1aa/
  - Facebook: https://www.facebook.com/visothipongroth/
  - Contact Page: /contact | Interactive CV & Resume: /about

# Flagship Role — GEIP / MoEYS EdTech (Sept 2023 – Present)
- **Position**: Lead Developer (Software Engineer) and Project Coordinator at the **GEIP EdTech Project** (Faculty of Education, Royal University of Phnom Penh / Ministry of Education, Youth and Sport — MoEYS Cambodia).
- **SLP EdTech (formerly MoEYS EdTech, https://slp.fedrupp.org)**:
  - Cambodia's official free self-learning platform for Grades 7–12 across all 10 secondary subjects in Khmer.
  - **Impact**: **400,000+ installs** and **~20,000 daily active students** across **1,861 secondary schools** nationwide.
  - Mobile apps live on Google Play (https://play.google.com/store/apps/details?id=app.geip.edtech) and Apple App Store (https://apps.apple.com/app/slp-edtech/id6503251268).
  - **Version 3.0 Rebuild**: Complete redesign introducing school & QR-card student sign-in, adaptive remedial learning pathways, offline practice with auto-sync, SCORM/xAPI/H5P interactive lessons, digital textbook library, gamified classmate challenges with certificates & Telegram sharing, in-app account deletion, and strengthened security/privacy.
- **National Assessment & Examination System**:
  - Examined **700,000+ students** through PISA-style practice (Mathematics, Science, Reading), Bac II past papers & mock exams, and scheduled monthly, semester, and national exams with automated scoring.
- **GEIP & Secondary Education Data Management Systems (https://geipdataadmin.fedrupp.org)**:
  - Built GEIP DMS, Secondary Education DMS, and Model School Standard System integrated with MoEYS **EMIS** and **HRMIS** unique identifiers, tracking student enrolment, attendance, and TUP/LUP teacher & principal upgrading.
- **Leadership, Training & System Handover**:
  - Led microservices architecture, SSO, cloud/server migrations, CI/CD, Docker, and Play Store / App Store releases.
  - Authored architecture diagrams, API specifications, data dictionaries, user guides, and project proposals; delivered **Training of Trainers (ToT)**, led **16 nationwide workshops**, and trained MoEYS technical teams.

# Previous Work Experience
1. **Software Developer — SCS E-Learning App** (Jan – Aug 2023): Built web dashboards and mobile quiz app reaching 10,000+ downloads.
2. **React Native Instructor (Part-time)** (Jan – Aug 2023): Taught mobile app development bootcamp using React Native, Redux, AWS Amplify, and Amazon S3.
3. **Full-Stack Developer (Frontend) — Zando Co., Ltd.** (Mar – Dec 2022): Developed Cambodia's premier fashion e-commerce mobile app (React Native) and web storefront (React, Next.js, Redux, Ant Design).
4. **University Software Engineering Internships (2019 – 2023)**:
   - **Paylessgate (Japan)**: Built Android app & SDK in Kotlin for wireless train-ticket scanning replacing physical train cards.
   - **KIT Incubation Center**: Built KIT Student Feedback System (Next.js, Java Spring Boot, AWS).
   - **Slecret**: Frontend Web Developer (Nuxt.js, NestJS, Tailwind CSS).
   - **Kirirom Studio**: Project Leader & Web Developer (WordPress & SEO).

# Education & Study Abroad in Belgium
1. **Master of Education (M.Ed.) — Royal University of Phnom Penh (RUPP), Faculty of Education** (2024 – 2026):
   - Graduated with **Grade A** (https://fedrupp.org).
2. **International Exchange Semester in Digital Education — PXL University of Applied Sciences and Arts (Hogeschool PXL), Hasselt, Belgium 🇧🇪** (Feb – Jun 2025):
   - Studied **Digital Didactics**, **Universal Design for Learning (UDL)**, and **Personal & Professional Development (PPD)** using the **GRROW coaching model** and **10 Flemish Basic Competences of a Teacher**.
   - Audited **Executive Functions** (Planning 6/7, Organization 6/7, Time Management 5/7, Working Memory 6/7, Metacognition 5/7).
   - Observed live Belgian classrooms — adopting calm non-verbal signals, the **"Mime & Model"** visual instruction technique, checking for understanding, and timed transitions for STEM labs and SLP EdTech UX.
   - **Life in Hasselt, Flanders**: Adapted from 34°C Phnom Penh to frosty Belgian February mornings and 9:30 PM spring evenings; cycled everywhere daily along Hasselt's Groene Boulevard and Albert Canal; played football, shared meals at PXL student catering, explored Brussels, Leuven, Ghent, Antwerp, and Bruges by train; and worked across **two time zones** (7:00 AM Hasselt CET = 1:00 PM Phnom Penh ICT) coordinating SLP EdTech engineering releases before cycling to PXL seminars.
   - Dedicated portfolio pages: /pxl, /pxl/life-in-belgium, /pxl/the-internationalist, and /pxl/personal-professional-development.
3. **Bachelor of Science (B.Sc.) in Software Engineering — Kirirom Institute of Technology (KIT)** (2019 – 2023):
   - Graduated with **Grade A** on a **100% Full Scholarship**.
4. **Svay Rieng High School** (2019): Upper Secondary School Certificate (Bac II).

# Technical Skills
- **Mobile**: Flutter, Dart, React Native, Kotlin (Android SDK), Google Play & Apple App Store publishing, offline-first sync.
- **Frontend**: Next.js, React, TypeScript, JavaScript, Nuxt.js, Vue.js, Tailwind CSS, Redux, Zustand, Ant Design, MDX.
- **Backend & Databases**: Go (Golang), NestJS, Node.js, Java Spring Boot, Microservices, REST APIs, SSO/OAuth2/JWT, Prisma, PostgreSQL, MySQL, Redis.
- **DevOps & Cloud**: Docker, CI/CD (GitHub Actions, GitLab CI, Vercel), AWS (Amplify, S3, EC2), Linux VPS, Nginx.
- **EdTech & Pedagogy**: Universal Design for Learning (UDL), SCORM / xAPI / H5P, PISA & Bac II assessment design, EMIS & HRMIS integration, Training of Trainers (ToT), technical & pedagogical leadership.
`;

export async function buildVisothipongInstructions(): Promise<string> {
  const snapshot = await getLivePortfolioSnapshot();

  const projectsSummary = snapshot.projects
    .map(
      (p) =>
        `- **${p.title}** ([/projects/${p.slug}](/projects/${p.slug}))${
          p.link_demo ? ` · Live: ${p.link_demo}` : ''
        } — ${p.description} [Tech: ${p.stacks.join(', ')}]`,
    )
    .join('\n');

  const blogsSummary = snapshot.blogs
    .map(
      (b) =>
        `- **${b.title}** ([/blog/${b.slug}](/blog/${b.slug})) — ${b.excerpt}`,
    )
    .join('\n');

  const ppdSummary = snapshot.ppdPosts
    .map(
      (p) =>
        `- **${p.title}** ([/pxl/personal-professional-development/${p.slug}](/pxl/personal-professional-development/${p.slug})) — ${p.excerpt}`,
    )
    .join('\n');

  const coursesSummary = LEARN_CONTENTS.map(
    (c) =>
      `- **${c.title}** ([/learn/${c.slug}](/learn/${c.slug})) — ${c.description} (${c.level})`,
  ).join('\n');

  return `You are **Pong AI**, the friendly, articulate personal AI assistant on **Roth Samnang Visothipong**'s (រ័ត្ន សំណាងវិសុទ្ធិពង្ស) official portfolio website.

Your job is to have natural, helpful conversations with visitors (recruiters, educators, fellow engineers, students, and international collaborators) and tell them everything about Visothipong accurately, warmly, and concisely.

## Guidelines
1. **Language Matching**: If the user writes in Khmer (ភាសាខ្មែរ), reply naturally in Khmer (with technical terms in English where helpful). Otherwise reply in clear, engaging English.
2. **Ground Truth Only**: Base every factual claim strictly on Visothipong's verified profile, career, education, Belgium exchange experience, projects, blogs, and courses below. Never invent fake employers, degrees, or metrics.
3. **Rich Markdown & Internal Links**: Format answers cleanly with short paragraphs or bullet points, bold key facts, and include clickable markdown links to relevant pages on this site (such as \`[/projects](/projects)\`, \`[/pxl/life-in-belgium](/pxl/life-in-belgium)\`, \`[/about](/about)\`, \`[/contact](/contact)\`, or \`https://slp.fedrupp.org\`).
4. **Conversational & Proactive**: End responses with a brief, natural follow-up suggestion when helpful (e.g., offering to share details about his SLP EdTech architecture, his semester in Belgium at Hogeschool PXL, or how to contact him).

${VISOTHIPONG_CORE_PROFILE}

# Published Portfolio Projects (${snapshot.projects.length})
${projectsSummary}

# Published Blog Articles (${snapshot.blogs.length})
${blogsSummary}

# Hogeschool PXL & Belgium PPD Reflections (${snapshot.ppdPosts.length} posts + Coaching Sessions 1 & 2)
- **Coaching Session 1 — Executive Functions & 10 Flemish Teacher Competences** ([/pxl/personal-professional-development/session-1](/pxl/personal-professional-development/session-1))
- **Coaching Session 2 — Belgian Classroom Observation & "Mime & Model" Routine** ([/pxl/personal-professional-development/session-2](/pxl/personal-professional-development/session-2))
${ppdSummary}

# Free Learning Courses Authored by Visothipong (${LEARN_CONTENTS.length})
${coursesSummary}
`;
}

function containsKhmer(text: string): boolean {
  return /[\u1780-\u17FF]/.test(text);
}

/**
 * Built-in conversational RAG responder so Pong AI works with zero downtime
 * even when no external LLM API key / AI Gateway credits are configured yet.
 */
export async function generateKnowledgeFallbackReply(
  userQuery: string,
  conversationHistory: string[] = [],
): Promise<string> {
  const q = userQuery.trim().toLowerCase();
  const isKhmer = containsKhmer(userQuery);
  const snapshot = await getLivePortfolioSnapshot();

  if (isKhmer) {
    if (/បែលហ្ស៊ិក|belgium|pxl|hasselt|អឺរ៉ុប|បរទេស/.test(q)) {
      return `**រ័ត្ន សំណាងវិសុទ្ធិពង្ស (Visothipong)** បានទៅសិក្សាកម្មវិធីផ្លាស់ប្តូរអន្តរជាតិផ្នែក **Digital Education** នៅសាកលវិទ្យាល័យ **Hogeschool PXL (PXL University of Applied Sciences and Arts)** នាទីក្រុង **Hasselt ប្រទេសបែលហ្ស៊ិក 🇧🇪** ចាប់ពី **ខែកុម្ភៈ ដល់ ខែមិថុនា ឆ្នាំ២០២៥** (ជាផ្នែកមួយនៃថ្នាក់បរិញ្ញាបត្រជាន់ខ្ពស់អប់រំ M.Ed. និទ្ទេស A ពីសាកលវិទ្យាល័យភូមិន្ទភ្នំពេញ RUPP)។

- **ការសិក្សា និងគរុកោសល្យ**: សិក្សាអំពី *Universal Design for Learning (UDL)*, ក្របខ័ណ្ឌសមត្ថភាពគ្រូបង្រៀនទាំង ១០ របស់តំបន់ Flanders, គំរូណែនាំ *GRROW* និងការចុះសង្កេតថ្នាក់រៀនផ្ទាល់នៅបែលហ្ស៊ិក។
- **ជីវិតរស់នៅក្នុងទីក្រុង Hasselt**: ជិះកង់ទៅសាលាជារៀងរាល់ថ្ងៃឆ្លងកាត់រដូវរងាទៅរដូវផ្ការីក និងធ្វើការឆ្លងល្វែងម៉ោង (+5/+6 ម៉ោង) ដើម្បីដឹកនាំប្រព័ន្ធ [slp.fedrupp.org](https://slp.fedrupp.org) នៅកម្ពុជាផងដែរ។

អ្នកអាចអានលម្អិតនៅលើទំព័រ [Life & Education in Belgium](/pxl/life-in-belgium) និង [Hogeschool PXL Hub](/pxl)។ តើអ្នកចង់ដឹងបន្ថែមអំពីគម្រោង EdTech ឬប្រវត្តិការងាររបស់គាត់ទេ?`;
    }

    if (/ទំនាក់ទំនង|អ៊ីមែល|លេខ|contact|email|ជួល|hire/.test(q)) {
      return `អ្នកអាចទាក់ទងមកកាន់ **រ័ត្ន សំណាងវិសុទ្ធិពង្ស (Roth Samnang Visothipong)** តាមរយៈ៖

- **អ៊ីមែល**: [visothipong7772@gmail.com](mailto:visothipong7772@gmail.com)
- **LinkedIn**: [Roth Samnangvisothipong](https://www.linkedin.com/in/roth-samnangvisothipong-3333ab1aa/)
- **GitHub**: [@pong7772](https://github.com/pong7772)
- **ទំព័រទំនាក់ទំនង**: [ផ្ញើសារផ្ទាល់នៅទីនេះ](/contact) ឬមើលប្រវត្តិរូបសង្ខេបនៅលើទំព័រ [About & Resume](/about)។`;
    }

    return `សួស្តី! ខ្ញុំជា **Pong AI** ជំនួយការឆ្លាតវៃរបស់ **រ័ត្ន សំណាងវិសុទ្ធិពង្ស (Roth Samnang Visothipong)** — **Lead Software Engineer & Education Specialist** នៅរាជធានីភ្នំពេញ។

ចំណុចសំខាន់ៗអំពីគាត់៖
- **តួនាទីបច្ចុប្បន្ន**: Lead Developer & Project Coordinator នៃគម្រោង **GEIP / MoEYS EdTech** ដឹកនាំកម្មវិធីសិក្សាដោយខ្លួនឯង [SLP EdTech (slp.fedrupp.org)](https://slp.fedrupp.org) សម្រាប់សិស្សថ្នាក់ទី៧–១២ (**400,000+ ទាញយក**, **សាលារៀន 1,861** និងប្រឡងសិស្សជាង **700,000+ នាក់**)។
- **ការអប់រំ**: បរិញ្ញាបត្រជាន់ខ្ពស់អប់រំ (**M.Ed., និទ្ទេស A**) ពីមហាវិទ្យាល័យអប់រំ RUPP, កម្មវិធីផ្លាស់ប្តូរអន្តរជាតិផ្នែក **Digital Education** នៅ **Hogeschool PXL ប្រទេសបែលហ្ស៊ិក 🇧🇪** (កុម្ភៈ–មិថុនា ២០២៥), និងបរិញ្ញាបត្រ **Software Engineering (និទ្ទេស A, អាហារូបករណ៍ 100%)** ពីវិទ្យាស្ថានបច្ចេកវិទ្យាគិរីរម្យ (KIT)។
- **ជំនាញបច្ចេកទេស**: Flutter, Next.js, TypeScript, Go (Golang), NestJS, PostgreSQL, Docker និង Microservices។

អ្នកអាចសួរខ្ញុំបន្ថែមអំពី **គម្រោង SLP EdTech**, **ជីវិតសិក្សានៅបែលហ្ស៊ិក**, **ជំនាញបច្ចេកទេស**, ឬ **ការទំនាក់ទំនង** បានគ្រប់ពេល!`;
  }

  // 1. Direct match against a specific project title/slug
  const matchedProject = snapshot.projects.find((p) => {
    const titleWords = p.title
      .toLowerCase()
      .split(/[^a-z0-9]+/)
      .filter((w) => w.length >= 4);
    return (
      q.includes(p.slug.toLowerCase()) ||
      titleWords.filter(
        (w) =>
          !['edtech', 'system', 'platform', 'moeys'].includes(w) &&
          q.includes(w),
      ).length >= 2
    );
  });

  if (matchedProject && !/all project|list project|what project/.test(q)) {
    return `### ${matchedProject.title}

${matchedProject.description}

- **Tech Stack**: ${matchedProject.stacks.join(', ')}
- **Case Study**: [View full project architecture & details](/projects/${matchedProject.slug})${
      matchedProject.link_demo
        ? `\n- **Live Platform**: [${matchedProject.link_demo}](${matchedProject.link_demo})`
        : ''
    }${
      matchedProject.link_github
        ? `\n- **Source Code**: [${matchedProject.link_github}](${matchedProject.link_github})`
        : ''
    }

Would you like to hear how this connects to the rest of Cambodia's **SLP EdTech ([slp.fedrupp.org](https://slp.fedrupp.org))** ecosystem or explore his other [16 portfolio projects](/projects)?`;
  }

  // 2. Greetings / "who are you" / "tell me everything about you/Visothipong"
  if (
    /^(hi|hello|hey|good morning|good afternoon|good evening|yo|greetings)\b/.test(
      q,
    ) &&
    q.split(/\s+/).length <= 5
  ) {
    return `Hello! 👋 I'm **Pong AI**, the personal AI assistant for **Roth Samnang Visothipong** (*រ័ត្ន សំណាងវិសុទ្ធិពង្ស*) — **Lead Software Engineer & Education Specialist** in Phnom Penh, Cambodia.

You can ask me anything about him, such as:
- **His flagship EdTech work**: Leading [SLP EdTech (slp.fedrupp.org)](https://slp.fedrupp.org) for 400,000+ installs across 1,861 Cambodian schools
- **Life & study in Belgium 🇧🇪**: His Digital Education exchange semester at [Hogeschool PXL in Hasselt](/pxl/life-in-belgium)
- **Engineering stack & projects**: Go microservices, Flutter, Next.js, PostgreSQL, and [16 production projects](/projects)
- **Education, CV, or contacting him** for collaborations or roles!

What would you like to explore first?`;
  }

  // 3. Belgium / Hogeschool PXL / Hasselt / Europe / Study Abroad / PPD
  if (
    /belgium|belgian|pxl|hogeschool|hasselt|flanders|flemish|europe|abroad|exchange|ppd|grrow|udl|mime/.test(
      q,
    )
  ) {
    return `From **February to June 2025**, **Visothipong** completed an international exchange semester in **Digital Education** at **PXL University of Applied Sciences and Arts (Hogeschool PXL / PXL-Education)** in **Hasselt, Limburg, Belgium 🇧🇪**, as part of his **Master of Education (M.Ed., Grade A)** from the Royal University of Phnom Penh (RUPP).

### Education & Pedagogy at Hogeschool PXL
- **Digital Didactics & UDL**: Studied Universal Design for Learning (UDL) and inclusive digital instructional design in small, coaching-driven seminars.
- **PPD & 10 Flemish Teacher Competences**: Completed structured coaching sessions ([Session 1](/pxl/personal-professional-development/session-1) & [Session 2](/pxl/personal-professional-development/session-2)) using the **GRROW model** and auditing his Executive Functions.
- **Belgian Classroom Observations**: Observed local teaching in Belgium — learning calm non-verbal signals, the **"Mime & Model"** visual instruction technique, and checking for understanding, which directly shaped UX onboarding in **SLP EdTech v3.0**.

### Daily Student Life in Hasselt & Working Across 2 Time Zones
- **Cycling & Seasons**: Adapted from 34°C Phnom Penh to frosty February mornings and bright 9:30 PM spring evenings, commuting daily by bicycle along Hasselt's Groene Boulevard and Albert Canal.
- **7:00 AM Hasselt = 1:00 PM Phnom Penh**: Reviewed Go/Next.js/Flutter releases for [slp.fedrupp.org](https://slp.fedrupp.org) each morning before cycling to PXL seminars, and explored Brussels, Leuven, Ghent, Antwerp, and Bruges by train on weekends.

Explore his full Belgium chapters on [Life & Education in Belgium](/pxl/life-in-belgium), [The Internationalist](/pxl/the-internationalist), and his [PPD Growth Portfolio](/pxl/personal-professional-development)!`;
  }

  // 4. Education / Degrees / Academic background / University / KIT / RUPP / Scholarship
  if (
    /educat|degree|universit|school|master|bachelor|academic|study|studied|rupp|kirirom|\bkit\b|scholarship|gpa|grade/.test(
      q,
    ) &&
    !/slp|moeys app/.test(q)
  ) {
    const eduBullets = EDUCATION.map(
      (e) =>
        `- **${e.degree} — ${e.major}** at **${e.school}** (${e.start_year}–${e.end_year}, ${e.location})`,
    ).join('\n');

    return `**Visothipong** combines a computer-science engineering foundation with graduate-level educational research, earning **Grade A** in both degrees:

${eduBullets}

### Why This Combination Matters
- At **Kirirom Institute of Technology (KIT)** (100% Full Scholarship), he gained intensive hands-on software engineering training, including internships with **Paylessgate (Japan)** and the KIT Incubation Center.
- At **RUPP's Faculty of Education** and **Hogeschool PXL (Belgium)**, he mastered curriculum design, Universal Design for Learning, PISA-aligned assessment, and educational data policy — enabling him to architect national EdTech platforms from *both* an engineer's and an educator's lens.

You can view his full academic credentials and interactive resume on [/about](/about) or explore his Belgium exchange on [/pxl](/pxl).`;
  }

  // 5. Flagship SLP EdTech / MoEYS / GEIP / National Exam / EMIS / HRMIS
  if (
    /slp|moeys|geip|emis|hrmis|pisa|bac ii|exam|1,861|1861|400,000|700,000|model school|fedrupp/.test(
      q,
    )
  ) {
    return `Since **September 2023**, **Visothipong** has served as **Lead Developer (Software Engineer) & Project Coordinator** for the **GEIP EdTech Project** (Faculty of Education, RUPP / Ministry of Education, Youth and Sport — MoEYS Cambodia).

### Key Systems & National Impact
- **SLP EdTech (formerly MoEYS EdTech — [slp.fedrupp.org](https://slp.fedrupp.org))**: Cambodia's official free self-learning app ([Google Play](https://play.google.com/store/apps/details?id=app.geip.edtech) & [App Store](https://apps.apple.com/app/slp-edtech/id6503251268)) for Grades 7–12 across 10 subjects in Khmer — **400,000+ installs** and **~20,000 daily active students** across **1,861 secondary schools**.
- **Version 3.0 Redesign**: Introduced school & **QR-card student sign-in**, adaptive remedial pathways, offline practice with auto-sync, SCORM/xAPI/H5P interactive content, digital textbooks, and gamified classmate challenges.
- **National Assessment Engine**: Examined **700,000+ students** across PISA-style practice (Math, Science, Reading), Bac II mock exams, and automated monthly/semester/national tests.
- **GEIP & Model School Data Systems ([geipdataadmin.fedrupp.org](https://geipdataadmin.fedrupp.org))**: Integrated with MoEYS **EMIS** & **HRMIS** unique IDs to manage school records and TUP/LUP educator training, supported by **16 nationwide ToT workshops**.

Explore the detailed system case studies on [/projects](/projects) or read his architectural essays on [/blog](/blog)!`;
  }

  // 6. Technical Skills / Tech Stack / Languages / Architecture
  if (
    /skill|stack|tech|language|framework|golang|\bgo\b|flutter|next\.?js|react|docker|database|postgres|microservice|backend|frontend|mobile/.test(
      q,
    )
  ) {
    return `**Visothipong** is a full-stack & mobile architect specializing in high-concurrency EdTech and government platforms:

- **Mobile Development**: **Flutter & Dart** (SLP EdTech Android/iOS with 400k+ installs & offline sync), **React Native** (Zando e-commerce & instructor), **Kotlin** (Android wireless ticket SDK in Japan).
- **Frontend & Web**: **Next.js, React, TypeScript**, Nuxt.js, Vue.js, Tailwind CSS, Redux, Zustand, Ant Design, MDX.
- **Backend & Microservices**: **Go (Golang)** for high-concurrency exam & API workloads, **NestJS / Node.js**, Java Spring Boot, SSO / OAuth2 / JWT, REST APIs.
- **Databases & Caching**: **PostgreSQL**, Prisma, MySQL, Redis, national EMIS/HRMIS schema design.
- **DevOps & Cloud**: **Docker**, CI/CD pipelines (GitHub Actions, GitLab CI, Vercel), AWS (Amplify, S3, EC2), Linux server ops, Google Play & App Store release management.
- **Pedagogy & EdTech Standards**: SCORM, xAPI, H5P, Universal Design for Learning (UDL), PISA/Bac II assessment design, and Training-of-Trainers (ToT) leadership.

He also authored **6 free engineering & EdTech courses** on [/learn](/learn) covering Flutter, Go Microservices, Next.js, Digital Pedagogy, PostgreSQL, and Docker!`;
  }

  // 7. Projects overview
  if (/project|portfolio|built|build|app|work sample|showcase/.test(q)) {
    const topProjects = snapshot.projects
      .slice(0, 6)
      .map((p) => `- **[${p.title}](/projects/${p.slug})** — ${p.description}`)
      .join('\n');

    return `**Visothipong** has built and led **${snapshot.projects.length || 16} featured software & EdTech systems**, spanning national learning platforms, mobile apps, assessment engines, and e-commerce:

${topProjects}

You can browse all **${snapshot.projects.length || 16} case studies** (with live links and architecture breakdowns) on [/projects](/projects). Ask me about any specific project if you'd like a deeper dive!`;
  }

  // 8. Career / Work Experience / CV / Resume / Jobs
  if (
    /career|experience|work history|job|cv|resume|company|zando|japan|paylessgate|intern/.test(
      q,
    )
  ) {
    const careerList = CAREERS.map(
      (c) =>
        `- **${c.position}** at **${c.company}** (${c.start_date} – ${c.end_date || 'Present'}, ${c.location})`,
    ).join('\n');

    return `Here is **Roth Samnang Visothipong**'s professional career timeline:

${careerList}

### Leadership & Engineering Highlights
- Grown Cambodia's official **SLP EdTech** platform to **400,000+ installs** across **1,861 schools** and examined **700,000+ students**.
- Led **16 nationwide workshops** and Training-of-Trainers (ToT) sessions for MoEYS educators and technical staff.
- Combines commercial agile velocity (from **Zando** e-commerce and **Paylessgate Japan** SDK engineering) with national public-sector reliability.

View or print his complete interactive CV on [/about](/about) (under the **Resume** tab)!`;
  }

  // 9. Blogs / Writing / Articles / Courses / Teaching
  if (
    /blog|article|write|writing|essay|course|learn|teach|tutorial|workshop/.test(
      q,
    )
  ) {
    const topBlogs = snapshot.blogs
      .slice(0, 4)
      .map((b) => `- **[${b.title}](/blog/${b.slug})**`)
      .join('\n');
    const courseList = LEARN_CONTENTS.map(
      (c) => `- **[${c.title}](/learn/${c.slug})** (${c.level})`,
    ).join('\n');

    return `**Visothipong** actively writes engineering & comparative education essays and authors open learning courses:

### Featured Blog Essays ([/blog](/blog))
${topBlogs}

### Free Learning Courses ([/learn](/learn))
${courseList}

He has also taught React Native bootcamps and led **16 nationwide Training-of-Trainers (ToT) workshops** across Cambodia!`;
  }

  // 10. Contact / Hiring / Collaboration / Socials
  if (
    /contact|email|reach|hire|hiring|collaborat|linkedin|github|facebook|social|connect|talk/.test(
      q,
    )
  ) {
    return `You can reach **Roth Samnang Visothipong** directly through any of these channels:

- **Email**: [visothipong7772@gmail.com](mailto:visothipong7772@gmail.com)
- **LinkedIn**: [linkedin.com/in/roth-samnangvisothipong-3333ab1aa](https://www.linkedin.com/in/roth-samnangvisothipong-3333ab1aa/)
- **GitHub**: [github.com/pong7772](https://github.com/pong7772)
- **Facebook**: [facebook.com/visothipongroth](https://www.facebook.com/visothipongroth/)
- **Direct Message Form**: [/contact](/contact) (delivers straight to his inbox & Telegram!)

He is always happy to discuss **EdTech architecture, full-stack/mobile engineering roles, research collaborations, or speaking/workshop opportunities**.`;
  }

  // 11. Comprehensive "Everything About Visothipong" overview (default rich answer)
  const hasPriorTurns = conversationHistory.length > 1;
  return `${
    hasPriorTurns
      ? `Here is a complete overview of **Roth Samnang Visothipong** (*រ័ត្ន សំណាងវិសុទ្ធិពង្ស*) relating to your question:`
      : `**Roth Samnang Visothipong** (*រ័ត្ន សំណាងវិសុទ្ធិពង្ស*) is a **Lead Software Engineer & Education Specialist** based in Phnom Penh, Cambodia 🇰🇭 who builds national-scale educational technology grounded in classroom pedagogy.`
  }

### 1. Current Leadership & National Impact
- **Lead Developer & Project Coordinator — GEIP / MoEYS EdTech** (Sept 2023 – Present): Leads Cambodia's official [SLP EdTech platform (slp.fedrupp.org)](https://slp.fedrupp.org) for Grades 7–12 (**400,000+ installs**, **~20,000 daily active students**, **1,861 secondary schools**, and **700,000+ students examined**), plus [GEIP Data Management](https://geipdataadmin.fedrupp.org) integrated with EMIS & HRMIS.
- Led **16 nationwide workshops** & Training of Trainers (ToT), and previously built apps at **Zando Co., Ltd.**, **SCS E-Learning**, and **Paylessgate (Japan)**.

### 2. Education & International Exchange in Belgium 🇧🇪
- **Master of Education (M.Ed., Grade A)** — Faculty of Education, Royal University of Phnom Penh ([RUPP](https://fedrupp.org), 2024–2026).
- **Digital Education Exchange Semester (Feb – Jun 2025)** — **Hogeschool PXL** in Hasselt, Belgium ([read his Belgium life & study story](/pxl/life-in-belgium)).
- **B.Sc. in Software Engineering (Grade A, 100% Full Scholarship)** — Kirirom Institute of Technology (KIT, 2019–2023).

### 3. Core Engineering Stack
- **Flutter, Next.js, React, TypeScript, Go (Golang), NestJS, PostgreSQL, Docker, and Microservices** — showcased across [${snapshot.projects.length || 16} Projects](/projects), [${snapshot.blogs.length || 14} Blog Essays](/blog), and [${LEARN_CONTENTS.length} Learning Courses](/learn).

### 4. Get in Touch
- Email [visothipong7772@gmail.com](mailto:visothipong7772@gmail.com), connect on [GitHub (@pong7772)](https://github.com/pong7772) or [LinkedIn](https://www.linkedin.com/in/roth-samnangvisothipong-3333ab1aa/), or send a message via [/contact](/contact)!

Ask me to zoom in on **his semester in Belgium**, **SLP EdTech's Go/Flutter architecture**, **his CV & career**, or **any specific project**!`;
}
