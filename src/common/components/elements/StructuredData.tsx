import Head from 'next/head';

interface StructuredDataProps {
  type?:
    | 'Person'
    | 'ProfilePage'
    | 'WebSite'
    | 'Article'
    | 'BlogPosting'
    | 'Course';
  data?: Record<string, any>;
}

const DEFAULT_SITE_URL = 'https://pongpofolio-s6n8.vercel.app';

const StructuredData = ({ type = 'Person', data }: StructuredDataProps) => {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || DEFAULT_SITE_URL;
  const personId = `${baseUrl}/#person`;

  const personEntity = {
    '@type': 'Person',
    '@id': personId,
    name: 'Roth Samnang Visothipong',
    alternateName: [
      'Roth Visothipong',
      'Visothipong',
      'Roth Samnangvisothipong',
      'Visothipong Roth',
      'Samnang Visothipong Roth',
      'រ័ត្ន សំណាងវិសុទ្ធិពង្ស',
      'វិសុទ្ធិពង្ស',
    ],
    givenName: 'Roth Samnang',
    familyName: 'Visothipong',
    jobTitle: 'Software Engineer & Education Specialist',
    description:
      'Roth Samnang Visothipong (រ័ត្ន សំណាងវិសុទ្ធិពង្ស, វិសុទ្ធិពង្ស) — Software Engineer & Education Specialist in Phnom Penh, Cambodia. Lead Developer & Project Coordinator of MoEYS EdTech / SLP EdTech (slp.fedrupp.org, 400,000+ installs, 700,000+ students examined across 1,861 schools) and GEIP national education systems. M.Ed. (RUPP / PXL Belgium) & B.Sc. Software Engineering (KIT).',
    url: baseUrl,
    image: `${baseUrl}/images/pongpf.png`,
    email: 'visothipong7772@gmail.com',
    telephone: '+855-10-987-772',
    knowsLanguage: ['km', 'en', 'ja'],
    sameAs: [
      'https://github.com/pong7772',
      'https://www.linkedin.com/in/roth-samnangvisothipong-3333ab1aa/',
      'https://www.facebook.com/visothipongroth/',
      'https://slp.fedrupp.org',
      'https://fedrupp.org',
    ],
    knowsAbout: [
      'Software Engineering',
      'Educational Technology (EdTech)',
      'SLP EdTech (slp.fedrupp.org)',
      'MoEYS EdTech',
      'GEIP Cambodia',
      'Model School Standard',
      'Teacher Upgrading Program (TUP)',
      'Leadership Upgrading Program (LUP)',
      'Flutter Mobile Development',
      'Next.js',
      'Go (Golang)',
      'PostgreSQL',
      'NestJS',
      'Microservices Architecture',
      'Artificial Intelligence in Education',
      'SCORM, xAPI & H5P',
    ],
    address: {
      '@type': 'PostalAddress',
      addressCountry: 'KH',
      addressLocality: 'Phnom Penh',
      addressRegion: 'Phnom Penh',
    },
    nationality: {
      '@type': 'Country',
      name: 'Cambodia',
    },
    worksFor: [
      {
        '@type': 'Organization',
        name: 'GEIP EdTech Project — Ministry of Education, Youth and Sport (MoEYS)',
        url: 'https://slp.fedrupp.org',
      },
      {
        '@type': 'CollegeOrUniversity',
        name: 'Faculty of Education, Royal University of Phnom Penh (RUPP)',
        url: 'https://fedrupp.org',
      },
    ],
    alumniOf: [
      {
        '@type': 'CollegeOrUniversity',
        name: 'Royal University of Phnom Penh (RUPP)',
        url: 'https://fedrupp.org',
      },
      {
        '@type': 'CollegeOrUniversity',
        name: 'PXL University of Applied Sciences and Arts (Hogeschool PXL)',
        url: 'https://www.pxl.be',
      },
      {
        '@type': 'CollegeOrUniversity',
        name: 'Kirirom Institute of Technology (KIT)',
        url: 'https://kit.edu.kh',
      },
    ],
    hasCredential: [
      {
        '@type': 'EducationalOccupationalCredential',
        credentialCategory: 'degree',
        name: 'Master of Education (M.Ed.), Grade A',
      },
      {
        '@type': 'EducationalOccupationalCredential',
        credentialCategory: 'degree',
        name: 'Bachelor of Science in Software Engineering, Grade A (100% Scholarship)',
      },
    ],
  };

  const getStructuredData = () => {
    switch (type) {
      case 'Person':
        return {
          '@context': 'https://schema.org',
          ...personEntity,
        };

      case 'ProfilePage':
        return {
          '@context': 'https://schema.org',
          '@type': 'ProfilePage',
          url: `${baseUrl}/about`,
          name: 'Roth Samnang Visothipong (រ័ត្ន សំណាងវិសុទ្ធិពង្ស) — Profile & Curriculum Vitae',
          mainEntity: personEntity,
        };

      case 'WebSite':
        return {
          '@context': 'https://schema.org',
          '@type': 'WebSite',
          '@id': `${baseUrl}/#website`,
          name: 'Roth Samnang Visothipong — Official Portfolio & EdTech Hub',
          alternateName: [
            'Visothipong Portfolio',
            'Roth Visothipong',
            'រ័ត្ន សំណាងវិសុទ្ធិពង្ស',
            'វិសុទ្ធិពង្ស',
          ],
          url: baseUrl,
          description:
            'Official website and engineering blog of Roth Samnang Visothipong (រ័ត្ន សំណាងវិសុទ្ធិពង្ស) — Software Engineer & Education Specialist leading SLP EdTech (slp.fedrupp.org) in Cambodia.',
          inLanguage: ['en', 'km'],
          author: { '@id': personId },
          publisher: { '@id': personId },
          potentialAction: {
            '@type': 'SearchAction',
            target: {
              '@type': 'EntryPoint',
              urlTemplate: `${baseUrl}/blog?search={search_term_string}`,
            },
            'query-input': 'required name=search_term_string',
          },
        };

      case 'Course':
        if (!data) return null;
        return {
          '@context': 'https://schema.org',
          '@type': 'Course',
          name: data.title,
          description: data.description,
          url: data.url,
          provider: {
            '@type': 'Person',
            '@id': personId,
            name: 'Roth Samnang Visothipong',
            url: baseUrl,
          },
        };

      case 'Article':
      case 'BlogPosting':
        if (!data) return null;
        return {
          '@context': 'https://schema.org',
          '@type': 'BlogPosting',
          headline: data.title,
          description: data.description || data.excerpt,
          image: data.image
            ? data.image.startsWith('http')
              ? data.image
              : `${baseUrl}${data.image}`
            : `${baseUrl}/images/pongpf.png`,
          datePublished: data.publishedTime || data.date,
          dateModified: data.modifiedTime || data.date,
          author: {
            '@type': 'Person',
            '@id': personId,
            name: 'Roth Samnang Visothipong',
            alternateName: [
              'Roth Visothipong',
              'Visothipong',
              'រ័ត្ន សំណាងវិសុទ្ធិពង្ស',
            ],
            url: baseUrl,
          },
          publisher: {
            '@type': 'Person',
            '@id': personId,
            name: 'Roth Samnang Visothipong',
          },
          mainEntityOfPage: {
            '@type': 'WebPage',
            '@id': data.url || baseUrl,
          },
        };

      default:
        return null;
    }
  };

  const structuredData = getStructuredData();
  if (!structuredData) return null;

  return (
    <Head>
      <script
        type='application/ld+json'
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
    </Head>
  );
};

export default StructuredData;
