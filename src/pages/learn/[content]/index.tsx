import { GetStaticPaths, GetStaticProps, NextPage } from 'next';
import { useRouter } from 'next/router';
import { NextSeo } from 'next-seo';

import BackButton from '@/common/components/elements/BackButton';
import Container from '@/common/components/elements/Container';
import Loading from '@/common/components/elements/Loading';
import PageHeading from '@/common/components/elements/PageHeading';
import StructuredData from '@/common/components/elements/StructuredData';
import { LEARN_CONTENTS } from '@/common/constant/learn';
import { loadMdxFiles } from '@/common/libs/mdx';
import { ContentProps, MdxFileContentProps } from '@/common/types/learn';
import ContentList from '@/modules/learn/components/ContentList';

interface ContentPageProps {
  content: ContentProps | null;
  subContents: MdxFileContentProps[];
}

const LearnContentPage: NextPage<ContentPageProps> = ({
  content,
  subContents,
}) => {
  const router = useRouter();

  if (router.isFallback) {
    return <Loading />;
  }

  if (!content) {
    return null;
  }

  const { title, description } = content;

  const sortedSubContents = subContents.sort(
    (a, b) => a.frontMatter.id - b.frontMatter.id,
  );

  const baseUrl =
    process.env.NEXT_PUBLIC_SITE_URL || 'https://pongpofolio-s6n8.vercel.app';
  const canonicalUrl = `${baseUrl}/learn/${content?.slug}`;
  const ogImage = content?.image?.startsWith('http')
    ? content.image
    : `${baseUrl}${content?.image}`;

  return (
    <>
      <NextSeo
        title={`Learn ${title}`}
        description={description}
        canonical={canonicalUrl}
        openGraph={{
          url: canonicalUrl,
          title: `Learn ${title} — Roth Samnang Visothipong`,
          description,
          images: [
            {
              url: ogImage,
              width: 1200,
              height: 675,
              alt: title,
            },
          ],
          siteName: 'Roth Samnang Visothipong Portfolio',
        }}
      />
      <StructuredData
        type='Course'
        data={{ title, description, url: canonicalUrl }}
      />
      <Container data-aos='fade-up'>
        <BackButton url='/learn' />
        <PageHeading title={title} description={description} />
        <ContentList
          sortedSubContents={sortedSubContents}
          content={content}
          title={title}
        />
      </Container>
    </>
  );
};

export default LearnContentPage;

export const getStaticPaths: GetStaticPaths = async () => {
  const paths = LEARN_CONTENTS.map((content) => ({
    params: { content: content.slug },
  }));

  return {
    paths,
    fallback: true,
  };
};

export const getStaticProps: GetStaticProps = async ({ params }) => {
  const contentSlug = params?.content as string;

  const content =
    LEARN_CONTENTS.find((item) => item?.slug === contentSlug) || null;

  if (!content) {
    return {
      redirect: {
        destination: '/404',
        permanent: false,
      },
    };
  }

  const subContentList = loadMdxFiles(content?.slug);

  return {
    props: {
      content,
      subContents: subContentList,
    },
  };
};
