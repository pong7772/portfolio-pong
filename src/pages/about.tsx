import { NextPage } from 'next';
import { NextSeo } from 'next-seo';

import Container from '@/common/components/elements/Container';
import PageHeading from '@/common/components/elements/PageHeading';
import StructuredData from '@/common/components/elements/StructuredData';
import About from '@/modules/about';

const PAGE_TITLE = 'About Roth Samnang Visothipong';
const PAGE_DESCRIPTION =
  'Biography, Curriculum Vitae, Work Experience, and Academic Background of Roth Samnang Visothipong (រ័ត្ន សំណាងវិសុទ្ធិពង្ស) — Software Engineer & Education Specialist in Phnom Penh, Cambodia, leading SLP EdTech (slp.fedrupp.org) for MoEYS.';

const AboutPage: NextPage = () => {
  const canonicalUrl =
    process.env.NEXT_PUBLIC_SITE_URL || 'https://pongpofolio-s6n8.vercel.app';

  return (
    <>
      <NextSeo
        title={PAGE_TITLE}
        description={PAGE_DESCRIPTION}
        canonical={`${canonicalUrl}/about`}
        openGraph={{
          url: `${canonicalUrl}/about`,
          title: `${PAGE_TITLE} (រ័ត្ន សំណាងវិសុទ្ធិពង្ស)`,
          description: PAGE_DESCRIPTION,
          type: 'profile',
          profile: {
            firstName: 'Roth Samnang',
            lastName: 'Visothipong',
            username: 'pong7772',
          },
          images: [
            {
              url: `${canonicalUrl}/images/pongpf.png`,
              width: 1200,
              height: 630,
              alt: 'Roth Samnang Visothipong — Software Engineer & Education Specialist',
            },
          ],
        }}
      />
      <StructuredData type='Person' />
      <StructuredData type='ProfilePage' />
      <Container data-aos='fade-up'>
        <PageHeading title='About' description={PAGE_DESCRIPTION} />
        <About />
      </Container>
    </>
  );
};

export default AboutPage;
