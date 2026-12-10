import { NextPage } from 'next';
import { NextSeo } from 'next-seo';

import Container from '@/common/components/elements/Container';
import PageHeading from '@/common/components/elements/PageHeading';
import Contact from '@/modules/contact';

const PAGE_TITLE = 'Contact';
const PAGE_DESCRIPTION =
  'Get in touch with Roth Samnang Visothipong (រ័ត្ន សំណាងវិសុទ្ធិពង្ស) for EdTech platforms, school & training management systems, software engineering, or research collaboration.';

const ContactPage: NextPage = () => {
  const canonicalUrl =
    process.env.NEXT_PUBLIC_SITE_URL || 'https://pongpofolio-s6n8.vercel.app';

  return (
    <>
      <NextSeo
        title={PAGE_TITLE}
        description={PAGE_DESCRIPTION}
        canonical={`${canonicalUrl}/contact`}
        openGraph={{
          url: `${canonicalUrl}/contact`,
          title: `${PAGE_TITLE} — Roth Samnang Visothipong`,
          description: PAGE_DESCRIPTION,
          type: 'website',
        }}
      />
      <Container data-aos='fade-up'>
        <PageHeading title={PAGE_TITLE} description={PAGE_DESCRIPTION} />
        <Contact />
      </Container>
    </>
  );
};

export default ContactPage;
