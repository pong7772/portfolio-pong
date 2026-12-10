const fs = require('fs');
const path = require('path');

module.exports = {
  siteUrl:
    process.env.NEXT_PUBLIC_SITE_URL ||
    process.env.SITE_URL ||
    'https://pongpofolio-s6n8.vercel.app',
  generateRobotsTxt: true,
  robotsTxtOptions: {
    policies: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/api/', '/dashboard/'],
      },
    ],
  },
  exclude: ['/dashboard', '/dashboard/*', '/api/*'],
  changefreq: 'weekly',
  priority: 0.8,
  additionalPaths: async (config) => {
    const result = [];
    const now = new Date().toISOString();

    // 1. Add all MDX Learning Courses & Lessons
    try {
      const learnRoot = path.join(process.cwd(), 'src', 'contents', 'learn');
      if (fs.existsSync(learnRoot)) {
        const courseDirs = fs
          .readdirSync(learnRoot, { withFileTypes: true })
          .filter((d) => d.isDirectory())
          .map((d) => d.name);

        for (const courseSlug of courseDirs) {
          result.push(await config.transform(config, `/learn/${courseSlug}`));
          const files = fs
            .readdirSync(path.join(learnRoot, courseSlug))
            .filter((f) => f.endsWith('.mdx'));
          for (const file of files) {
            const lessonSlug = file.replace(/\.mdx$/, '');
            result.push(
              await config.transform(
                config,
                `/learn/${courseSlug}/${lessonSlug}`,
              ),
            );
          }
        }
      }
    } catch (e) {
      // ignore fs errors
    }

    // 2. Add all published Blogs, Projects & PXL PPD reflections from Prisma database
    try {
      const { PrismaClient } = require('@prisma/client');
      const prisma = new PrismaClient();
      const [blogs, projects, ppdPosts] = await Promise.all([
        prisma.blogs.findMany({
          where: { status: 'publish' },
          select: { slug: true, updated_at: true },
        }),
        prisma.projects.findMany({
          where: { is_show: true },
          select: { slug: true, updated_at: true },
        }),
        prisma.ppd_posts.findMany({
          where: { status: 'publish' },
          select: { slug: true, updated_at: true },
        }),
      ]);

      for (const b of blogs) {
        result.push({
          loc: `/blog/${b.slug}`,
          changefreq: 'weekly',
          priority: 0.85,
          lastmod: b.updated_at ? b.updated_at.toISOString() : now,
        });
      }

      for (const p of projects) {
        result.push({
          loc: `/projects/${p.slug}`,
          changefreq: 'monthly',
          priority: 0.85,
          lastmod: p.updated_at ? p.updated_at.toISOString() : now,
        });
      }

      for (const ppd of ppdPosts) {
        result.push({
          loc: `/pxl/personal-professional-development/${ppd.slug}`,
          changefreq: 'monthly',
          priority: 0.8,
          lastmod: ppd.updated_at ? ppd.updated_at.toISOString() : now,
        });
      }

      await prisma.$disconnect();
    } catch (e) {
      // ignore db errors when offline
    }

    return result;
  },
};
