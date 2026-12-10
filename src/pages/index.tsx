import { GetStaticProps, NextPage } from 'next';
import { NextSeo } from 'next-seo';
import dynamic from 'next/dynamic';

import Container from '@/common/components/elements/Container';
import StructuredData from '@/common/components/elements/StructuredData';
import prisma from '@/common/libs/prisma';
import { ProjectItemProps } from '@/common/types/projects';
import { Story } from '@/common/types/stories';

// Lazy load heavy components
const Home = dynamic(() => import('@/modules/home'), {
  loading: () => <div className='min-h-screen' />,
  ssr: true,
});

interface HomePageProps {
  stories: Story[];
  featuredProjects: ProjectItemProps[];
}

const HomePage: NextPage<HomePageProps> = ({ stories, featuredProjects }) => {
  const canonicalUrl =
    process.env.NEXT_PUBLIC_SITE_URL || 'https://pongpofolio-s6n8.vercel.app';
  const metaDescription =
    'Roth Samnang Visothipong (រ័ត្ន សំណាងវិសុទ្ធិពង្ស, វិសុទ្ធិពង្ស) - Software Engineer & Education Specialist in Phnom Penh, Cambodia. Lead Developer of MoEYS EdTech / SLP EdTech (400,000+ installs, 700,000+ students examined) and GEIP national education systems. Expert in Flutter, Next.js, Go, PostgreSQL, and NestJS.';

  return (
    <>
      <NextSeo
        title='Roth Samnang Visothipong (រ័ត្ន សំណាងវិសុទ្ធិពង្ស) - Software Engineer & Education Specialist | MoEYS & SLP EdTech'
        description={metaDescription}
        canonical={canonicalUrl}
        openGraph={{
          url: canonicalUrl,
          title:
            'Roth Samnang Visothipong (រ័ត្ន សំណាងវិសុទ្ធិពង្ស) - Software Engineer & Education Specialist | MoEYS & SLP EdTech',
          description: metaDescription,
          type: 'website',
          locale: 'en_US',
          images: [
            {
              url: `${canonicalUrl}/images/pongpf.png`,
              width: 1200,
              height: 630,
              alt: 'Visothipong (រ័ត្ន សំណាងវិសុទ្ធិពង្ស, វិសុទ្ធិពង្ស) - Full-Stack Developer & EdTech Innovator | GEIP & MoEYS EdTech',
            },
          ],
          siteName: 'Visothipong Portfolio - GEIP & MoEYS EdTech Developer',
        }}
        twitter={{
          cardType: 'summary_large_image',
          handle: '@visothipong',
          site: '@visothipong',
        }}
        additionalMetaTags={[
          {
            name: 'keywords',
            content:
              'Visothipong, រ័ត្ន សំណាងវិសុទ្ធិពង្ស, វិសុទ្ធិពង្ស, Roth Samnangvisothipong, GEIP EdTech, MoEYS EdTech, GEIP, MoEYS, Cambodia EdTech, Cambodian Developer, Full-Stack Developer, EdTech, Cambodia, Phnom Penh, Belgium',
          },
          {
            name: 'geo.region',
            content: 'KH',
          },
          {
            name: 'geo.placename',
            content: 'Cambodia, Phnom Penh',
          },
          {
            name: 'geo.position',
            content: '11.5564;104.9282',
          },
        ]}
        additionalLinkTags={[
          {
            rel: 'alternate',
            hrefLang: 'en',
            href: canonicalUrl,
          },
          {
            rel: 'alternate',
            hrefLang: 'km',
            href: canonicalUrl,
          },
        ]}
      />
      <StructuredData type='Person' />
      <StructuredData type='ProfilePage' />
      <StructuredData type='WebSite' />
      <Container data-aos='fade-up'>
        <Home stories={stories} featuredProjects={featuredProjects} />
      </Container>
    </>
  );
};

export const getStaticProps: GetStaticProps = async () => {
  try {
    const [stories, featuredProjects] = await Promise.all([
      prisma.stories.findMany({
        where: { is_show: true },
        orderBy: { order: 'asc' },
        take: 10,
      }),
      prisma.projects.findMany({
        where: { is_show: true, is_featured: true },
        orderBy: [{ is_featured: 'desc' }, { updated_at: 'desc' }],
        take: 4,
      }),
    ]);

    return {
      props: {
        stories: JSON.parse(JSON.stringify(stories)),
        featuredProjects: JSON.parse(JSON.stringify(featuredProjects)),
      },
      revalidate: 60,
    };
  } catch (error) {
    return {
      props: {
        stories: [],
        featuredProjects: [],
      },
      revalidate: 60,
    };
  }
};

export default HomePage;
