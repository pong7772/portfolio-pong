import clsx from 'clsx';
import { GetStaticProps, NextPage } from 'next';
import { NextSeo } from 'next-seo';
import { useMemo, useState } from 'react';

import Container from '@/common/components/elements/Container';
import PageHeading from '@/common/components/elements/PageHeading';
import SearchBar from '@/common/components/elements/SearchBar';
import prisma from '@/common/libs/prisma';
import { ProjectItemProps } from '@/common/types/projects';
import Projects from '@/modules/projects';

interface ProjectsPageProps {
  projects: ProjectItemProps[];
}

const PAGE_TITLE = 'Projects';
const PAGE_DESCRIPTION =
  'National EdTech platforms (slp.fedrupp.org), school & data management systems, mobile apps, and full-stack software engineered by Roth Samnang Visothipong.';

const PROJECT_CATEGORIES = [
  { id: 'all', label: 'All Projects' },
  { id: 'moeys', label: 'MoEYS & SLP EdTech' },
  { id: 'mobile', label: 'Mobile Apps' },
  { id: 'systems', label: 'Data & Management Systems' },
  { id: 'university', label: 'University & Open Source' },
];

const ProjectsPage: NextPage<ProjectsPageProps> = ({ projects }) => {
  const [visibleProjects, setVisibleProjects] = useState(10);
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const canonicalUrl =
    process.env.NEXT_PUBLIC_SITE_URL || 'https://pongpofolio-s6n8.vercel.app';

  const filteredProjects = useMemo(() => {
    return projects.filter((p) => {
      if (!p.is_show) return false;
      const hay =
        `${p.title} ${p.description} ${p.stacks} ${p.link_demo || ''}`.toLowerCase();

      if (searchTerm.trim() && !hay.includes(searchTerm.trim().toLowerCase())) {
        return false;
      }

      if (activeCategory === 'moeys') {
        return (
          hay.includes('moeys') ||
          hay.includes('slp') ||
          hay.includes('geip') ||
          hay.includes('model school') ||
          hay.includes('tup')
        );
      }
      if (activeCategory === 'mobile') {
        return (
          hay.includes('flutter') ||
          hay.includes('kotlin') ||
          hay.includes('android') ||
          hay.includes('react native')
        );
      }
      if (activeCategory === 'systems') {
        return (
          hay.includes('management') ||
          hay.includes('data') ||
          hay.includes('standard') ||
          hay.includes('feedback') ||
          hay.includes('library')
        );
      }
      if (activeCategory === 'university') {
        return (
          hay.includes('rupp') ||
          hay.includes('faculty') ||
          hay.includes('kit') ||
          hay.includes('github.com') ||
          hay.includes('personal') ||
          hay.includes('portfolio')
        );
      }
      return true;
    });
  }, [projects, activeCategory, searchTerm]);

  const loadMore = () => setVisibleProjects((prev) => prev + 4);
  const hasMore = visibleProjects < filteredProjects.length;

  return (
    <>
      <NextSeo
        title={`${PAGE_TITLE} — Roth Samnang Visothipong`}
        description={PAGE_DESCRIPTION}
        canonical={`${canonicalUrl}/projects`}
        openGraph={{
          url: `${canonicalUrl}/projects`,
          title: `${PAGE_TITLE} — Roth Samnang Visothipong (រ័ត្ន សំណាងវិសុទ្ធិពង្ស)`,
          description: PAGE_DESCRIPTION,
          type: 'website',
          images: [
            {
              url: `${canonicalUrl}/images/pongpf.png`,
              width: 1200,
              height: 630,
              alt: 'Roth Samnang Visothipong Projects',
            },
          ],
        }}
      />
      <Container data-aos='fade-up'>
        <PageHeading title={PAGE_TITLE} description={PAGE_DESCRIPTION} />

        <div className='mb-6 flex flex-col justify-between gap-3 rounded-xl border border-neutral-200/80 bg-neutral-50/70 p-3.5 dark:border-neutral-800 dark:bg-neutral-900/40 lg:flex-row lg:items-center'>
          <div className='flex flex-wrap gap-1.5'>
            {PROJECT_CATEGORIES.map((cat) => {
              const isSelected = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type='button'
                  onClick={() => {
                    setActiveCategory(cat.id);
                    setVisibleProjects(10);
                  }}
                  className={clsx(
                    'rounded-full px-3 py-1.5 text-xs font-semibold transition-all',
                    isSelected
                      ? 'bg-neutral-900 text-white shadow-sm dark:bg-white dark:text-neutral-900'
                      : 'border border-neutral-200 bg-white text-neutral-700 hover:bg-neutral-100 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-300 dark:hover:border-neutral-700',
                  )}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          <div className='w-full lg:w-64'>
            <SearchBar
              searchTerm={searchTerm}
              onSearchChange={(e) => {
                setSearchTerm(e.target.value);
                setVisibleProjects(10);
              }}
              onClearSearch={() => setSearchTerm('')}
            />
          </div>
        </div>

        <Projects
          projects={filteredProjects.slice(0, visibleProjects)}
          loadMore={loadMore}
          hasMore={hasMore}
        />
      </Container>
    </>
  );
};

export default ProjectsPage;

export const getStaticProps: GetStaticProps = async () => {
  try {
    const response = await prisma.projects.findMany({
      orderBy: [{ is_featured: 'desc' }, { updated_at: 'desc' }],
    });

    return {
      props: {
        projects: JSON.parse(JSON.stringify(response)),
      },
      revalidate: 1,
    };
  } catch {
    return {
      props: {
        projects: [],
      },
      revalidate: 1,
    };
  }
};
