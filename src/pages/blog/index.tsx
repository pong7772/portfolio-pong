import { NextPage } from 'next';
import { NextSeo } from 'next-seo';

import Container from '@/common/components/elements/Container';
import StructuredData from '@/common/components/elements/StructuredData';
import BlogListNew from '@/modules/blog';

const PAGE_TITLE = 'Blog & Research Insights';

const BlogPage: NextPage = () => {
  const canonicalUrl =
    process.env.NEXT_PUBLIC_SITE_URL || 'https://pongpofolio-s6n8.vercel.app';
  const description =
    'Articles and technical essays by Roth Samnang Visothipong (រ័ត្ន សំណាងវិសុទ្ធិពង្ស) on SLP EdTech (slp.fedrupp.org), national education systems, Flutter, Next.js, Go microservices, and AI in education.';

  return (
    <>
      <NextSeo
        title={PAGE_TITLE}
        description={description}
        canonical={`${canonicalUrl}/blog`}
        openGraph={{
          url: `${canonicalUrl}/blog`,
          title: `${PAGE_TITLE} — Roth Samnang Visothipong`,
          description: description,
          type: 'website',
          images: [
            {
              url: `${canonicalUrl}/images/pongpf.png`,
              width: 1200,
              height: 630,
              alt: 'Roth Samnang Visothipong Blog',
            },
          ],
        }}
      />
      <StructuredData type='Person' />
      <Container className='xl:!-mt-2' data-aos='fade-up'>
        <BlogListNew />
      </Container>
    </>
  );
};

export default BlogPage;
