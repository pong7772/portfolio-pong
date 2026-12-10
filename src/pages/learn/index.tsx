import { NextPage } from 'next';
import { NextSeo } from 'next-seo';

import Container from '@/common/components/elements/Container';
import PageHeading from '@/common/components/elements/PageHeading';
import { LEARN_CONTENTS } from '@/common/constant/learn';
import LearnModule from '@/modules/learn';

const PAGE_TITLE = 'Learn & Engineering Notes';
const PAGE_DESCRIPTION =
  'Practical engineering guides and learning tracks by Roth Samnang Visothipong — covering Flutter offline-first mobile apps, Go microservices, Next.js & Prisma, national EdTech systems, and JavaScript.';

const LearnPage: NextPage = () => {
  const filteredContents =
    LEARN_CONTENTS.filter((content) => content.is_show) || [];
  const canonicalUrl =
    process.env.NEXT_PUBLIC_SITE_URL || 'https://pongpofolio-s6n8.vercel.app';

  return (
    <>
      <NextSeo
        title={PAGE_TITLE}
        description={PAGE_DESCRIPTION}
        canonical={`${canonicalUrl}/learn`}
        openGraph={{
          url: `${canonicalUrl}/learn`,
          title: `${PAGE_TITLE} — Roth Samnang Visothipong`,
          description: PAGE_DESCRIPTION,
          type: 'website',
          images: [
            {
              url: `${canonicalUrl}/images/pongpf.png`,
              width: 1200,
              height: 630,
              alt: 'Learn with Roth Samnang Visothipong',
            },
          ],
        }}
      />
      <Container data-aos='fade-up'>
        <PageHeading title={PAGE_TITLE} description={PAGE_DESCRIPTION} />
        <LearnModule contents={filteredContents} />
      </Container>
    </>
  );
};

export default LearnPage;
