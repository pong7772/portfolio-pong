const canonicalUrl =
  process.env.NEXT_PUBLIC_SITE_URL || 'https://pongpofolio-s6n8.vercel.app';
const metaImage = `${canonicalUrl}/images/pongpf.png`;
const metaDescription =
  'Roth Samnang Visothipong (Roth Visothipong / រ័ត្ន សំណាងវិសុទ្ធិពង្ស / វិសុទ្ធិពង្ស) — Software Engineer & Education Specialist in Phnom Penh, Cambodia. Lead Developer of MoEYS EdTech / SLP EdTech (slp.fedrupp.org, 400,000+ installs, 700,000+ students examined) and GEIP national education systems. Expert in Flutter, Next.js, Go, PostgreSQL, and NestJS.';

const defaultSEOConfig = {
  titleTemplate: '%s | Roth Samnang Visothipong',
  defaultTitle:
    'Roth Samnang Visothipong (រ័ត្ន សំណាងវិសុទ្ធិពង្ស) — Software Engineer & Education Specialist | SLP & MoEYS EdTech',
  description: metaDescription,
  canonical: canonicalUrl,
  additionalMetaTags: [
    {
      name: 'keywords',
      content:
        'Roth Samnang Visothipong, Roth Visothipong, Visothipong, Roth Samnangvisothipong, Visothipong Roth, រ័ត្ន សំណាងវិសុទ្ធិពង្ស, វិសុទ្ធិពង្ស, SLP EdTech, slp.fedrupp.org, fedrupp.org, MoEYS EdTech, GEIP EdTech, GEIP Cambodia, Model School Standard Cambodia, Software Engineer Cambodia, Education Specialist Cambodia, Flutter Developer Cambodia, Go Golang Developer Cambodia, Next.js Developer Phnom Penh, Royal University of Phnom Penh RUPP, Hogeschool PXL, Kirirom Institute of Technology KIT',
    },
    {
      name: 'author',
      content: 'Roth Samnang Visothipong (រ័ត្ន សំណាងវិសុទ្ធិពង្ស)',
    },
    {
      name: 'alternate',
      content:
        'Roth Visothipong, Visothipong, Roth Samnangvisothipong, រ័ត្ន សំណាងវិសុទ្ធិពង្ស, វិសុទ្ធិពង្ស',
    },
    {
      name: 'geo.region',
      content: 'KH-12',
    },
    {
      name: 'geo.placename',
      content: 'Phnom Penh, Cambodia',
    },
    {
      name: 'ICBM',
      content: '11.5564, 104.9282',
    },
    {
      name: 'viewport',
      content: 'width=device-width, initial-scale=1',
    },
    {
      name: 'robots',
      content:
        'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
    },
    {
      name: 'googlebot',
      content: 'index, follow',
    },
    {
      property: 'og:locale',
      content: 'en_US',
    },
    {
      property: 'og:locale:alternate',
      content: 'km_KH',
    },
    {
      property: 'og:type',
      content: 'website',
    },
    {
      property: 'og:site_name',
      content: 'Roth Samnang Visothipong Portfolio',
    },
  ],
  openGraph: {
    url: canonicalUrl,
    title:
      'Roth Samnang Visothipong (រ័ត្ន សំណាងវិសុទ្ធិពង្ស) — Software Engineer & Education Specialist | SLP & MoEYS EdTech',
    description: metaDescription,
    type: 'website',
    locale: 'en_US',
    siteName: 'Roth Samnang Visothipong — Official Portfolio',
    images: [
      {
        url: metaImage,
        width: 1200,
        height: 630,
        alt: 'Roth Samnang Visothipong (រ័ត្ន សំណាងវិសុទ្ធិពង្ស) — Software Engineer & Education Specialist',
      },
    ],
  },
  twitter: {
    handle: '@visothipong',
    site: '@visothipong',
    cardType: 'summary_large_image',
  },
  additionalLinkTags: [
    {
      rel: 'alternate',
      hreflang: 'en',
      href: canonicalUrl,
    },
    {
      rel: 'alternate',
      hreflang: 'km',
      href: canonicalUrl,
    },
    {
      rel: 'alternate',
      hreflang: 'x-default',
      href: canonicalUrl,
    },
  ],
};

export default defaultSEOConfig;
