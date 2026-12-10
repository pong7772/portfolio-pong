import { NextPage } from 'next';
import { NextSeo } from 'next-seo';
import React from 'react';

import Container from '@/common/components/elements/Container';
import Playground from '@/modules/playground';

const PAGE_TITLE = 'JavaScript Playground';

const playground: NextPage = () => {
  return (
    <>
      <NextSeo title={`${PAGE_TITLE} - Visothipong`} />
      <Container data-aos='fade-up'>
        <Playground id='playground' isHeading />
      </Container>
    </>
  );
};

export default playground;
