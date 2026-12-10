import { GetStaticPaths, GetStaticProps, NextPage } from 'next';
import { useRouter } from 'next/router';
import { NextSeo } from 'next-seo';

import BackButton from '@/common/components/elements/BackButton';
import Container from '@/common/components/elements/Container';
import { parseUrl } from '@/common/helpers';
import { loadMdxFiles } from '@/common/libs/mdx';
import { MdxFileContentProps } from '@/common/types/learn';
import ContentDetail from '@/modules/learn/components/ContentDetail';
import ContentDetailHeader from '@/modules/learn/components/ContentDetailHeader';

const LearnContentDetailPage: NextPage<{ data: MdxFileContentProps }> = ({
  data,
}) => {
  const { slug, content, frontMatter } = data;

  const router = useRouter();
  const currentUrl = router.asPath;
  const { parentSlug } = parseUrl(currentUrl);

  const meta = frontMatter;

  const PAGE_TITLE = meta?.title;
  const PAGE_DESCRIPTION = `Learn ${meta?.category} — ${PAGE_TITLE} by Roth Samnang Visothipong.`;
  const baseUrl =
    process.env.NEXT_PUBLIC_SITE_URL || 'https://pongpofolio-s6n8.vercel.app';
  const canonicalUrl = `${baseUrl}/learn/${parentSlug}/${slug || ''}`;
  const ogImage =
    typeof meta?.cover_url === 'string' && meta.cover_url.startsWith('http')
      ? meta.cover_url
      : `${baseUrl}${meta?.cover_url || '/images/pongpf.png'}`;

  return (
    <>
      <NextSeo
        title={`${PAGE_TITLE} — ${meta?.category}`}
        description={PAGE_DESCRIPTION}
        canonical={canonicalUrl}
        openGraph={{
          type: 'article',
          url: canonicalUrl,
          title: `${PAGE_TITLE} — ${meta?.category} | Roth Samnang Visothipong`,
          description: PAGE_DESCRIPTION,
          article: {
            publishedTime: meta?.updated_at,
            modifiedTime: meta?.updated_at,
            authors: ['Roth Samnang Visothipong'],
          },
          images: [
            {
              url: ogImage,
            },
          ],
          siteName: 'Roth Samnang Visothipong Portfolio',
        }}
      />
      <Container data-aos='fade-up' className='mb-10'>
        <BackButton url={`/learn/${parentSlug}`} />
        <ContentDetailHeader {...meta} />
        <ContentDetail content={content} frontMatter={frontMatter} />
      </Container>
    </>
  );
};

export default LearnContentDetailPage;

export const getStaticPaths: GetStaticPaths = async () => {
  return {
    paths: [],
    fallback: 'blocking',
  };
};

export const getStaticProps: GetStaticProps = async ({ params }) => {
  const parentContent = params?.content as string;
  const slug = params?.slug as string;

  const contentList = await loadMdxFiles(parentContent);

  const contentData = contentList.find((item) => item.slug === slug);

  if (!contentData) {
    return {
      redirect: {
        destination: '/404',
        permanent: false,
      },
    };
  }

  return {
    props: {
      data: contentData,
    },
  };
};
