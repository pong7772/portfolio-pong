import clsx from 'clsx';
import { motion } from 'framer-motion';
import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';
import { FiGrid, FiList, FiX } from 'react-icons/fi';
import useSWR from 'swr';
import { useDebounce } from 'usehooks-ts';

import EmptyState from '@/common/components/elements/EmptyState';
import PageHeading from '@/common/components/elements/PageHeading';
import Pagination from '@/common/components/elements/Pagination';
import SearchBar from '@/common/components/elements/SearchBar';
import BlogCardNewSkeleton from '@/common/components/skeleton/BlogCardNewSkeleton';
import { BlogItemProps } from '@/common/types/blog';
import { fetcher } from '@/services/fetcher';

import BlogCardNew from './BlogCardNew';
import BlogFeaturedSection from './BlogFeaturedSection';
import CategoryFilter from './CategoryFilter';
import SubjectFilter, { BLOG_SUBJECTS } from './SubjectFilter';

const BlogListNew = () => {
  const [page, setPage] = useState<number>(1);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  const [selectedSubject, setSelectedSubject] = useState<string | null>(null);
  const [subjectTags, setSubjectTags] = useState<string | null>(null);
  const router = useRouter();

  const debouncedSearchTerm = useDebounce(searchTerm, 400);

  const apiUrl = `/api/blog?page=${page}&per_page=12${debouncedSearchTerm ? `&search=${encodeURIComponent(debouncedSearchTerm)}` : ''}${selectedSubject && subjectTags ? `&tags=${encodeURIComponent(subjectTags)}` : selectedTag ? `&tag=${encodeURIComponent(selectedTag)}` : ''}`;

  const { data, error, mutate, isValidating } = useSWR(apiUrl, fetcher, {
    revalidateOnFocus: false,
    refreshInterval: 0,
  });

  const {
    posts: blogData = [],
    total_pages: totalPages = 1,
    total_posts = 0,
    available_tags: availableTags = [],
  } = data?.data || {};

  const handleSubjectSelect = (subjectId: string | null, tags?: string) => {
    setSelectedSubject(subjectId);
    setSubjectTags(tags || null);
    if (subjectId) {
      setSelectedTag(null);
    }
    setPage(1);
  };

  const handleTagSelect = (tag: string | null) => {
    setSelectedTag(tag);
    if (tag) {
      setSelectedSubject(null);
      setSubjectTags(null);
    }
    setPage(1);
  };

  const handleResetAll = () => {
    setSearchTerm('');
    setSelectedTag(null);
    setSelectedSubject(null);
    setSubjectTags(null);
    setPage(1);
    router.push({ pathname: '/blog', query: {} }, undefined, { shallow: true });
  };

  const handlePageChange = async (newPage: number) => {
    await mutate();
    const query: Record<string, string | number> = { page: newPage };
    if (debouncedSearchTerm) query.search = debouncedSearchTerm;
    if (selectedSubject && subjectTags) {
      query.subject = selectedSubject;
      query.tags = subjectTags;
    } else if (selectedTag) {
      query.tag = selectedTag;
    }

    router.push({ pathname: '/blog', query }, undefined, { shallow: true });
    setPage(newPage);
  };

  const handleSearch = (event: React.ChangeEvent<HTMLInputElement>) => {
    const searchValue = event?.target?.value;
    setSearchTerm(searchValue);
    setPage(1);

    const query: Record<string, string | number> = { page: 1 };
    if (searchValue) query.search = searchValue;
    if (selectedSubject && subjectTags) {
      query.subject = selectedSubject;
      query.tags = subjectTags;
    } else if (selectedTag) {
      query.tag = selectedTag;
    }

    router.push({ pathname: '/blog', query }, undefined, { shallow: true });
  };

  const handleClearSearch = () => {
    setSearchTerm('');
    setPage(1);

    const query: Record<string, string | number> = { page: 1 };
    if (selectedSubject && subjectTags) {
      query.subject = selectedSubject;
      query.tags = subjectTags;
    } else if (selectedTag) {
      query.tag = selectedTag;
    }

    router.push({ pathname: '/blog', query }, undefined, { shallow: true });
  };

  useEffect(() => {
    const queryPage = Number(router.query.page);
    const queryTag = router.query.tag as string | undefined;
    const querySubject = router.query.subject as string | undefined;
    const queryTags = router.query.tags as string | undefined;
    const querySearch = router.query.search as string | undefined;

    if (!isNaN(queryPage) && queryPage > 0 && queryPage !== page) {
      setPage(queryPage);
    }
    if ((querySubject || null) !== selectedSubject) {
      setSelectedSubject(querySubject || null);
    }
    if ((queryTags || null) !== subjectTags) {
      setSubjectTags(queryTags || null);
    }
    if ((queryTag || null) !== selectedTag) {
      setSelectedTag(queryTag || null);
    }
    if (querySearch !== undefined && querySearch !== searchTerm) {
      setSearchTerm(querySearch);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [router.query]);

  const activeSubjectObj = BLOG_SUBJECTS.find((s) => s.id === selectedSubject);
  const hasFilters = Boolean(searchTerm || selectedTag || selectedSubject);

  return (
    <div className='space-y-8'>
      <PageHeading
        title='Articles & Research Insights'
        description='Deep dives on national EdTech architecture (slp.fedrupp.org), full-stack engineering with Flutter, Next.js & Go, AI in Cambodian classrooms, and digital education research by Roth Samnang Visothipong.'
      />

      {!hasFilters && <BlogFeaturedSection />}

      <div className='space-y-5'>
        <SubjectFilter
          selectedSubject={selectedSubject}
          onSubjectSelect={handleSubjectSelect}
        />

        <CategoryFilter
          availableTags={availableTags}
          selectedTag={selectedTag}
          onTagSelect={handleTagSelect}
        />

        {/* Toolbar: Active Filter Summary, Search, and View Mode Toggle */}
        <div className='flex flex-col justify-between gap-3 rounded-xl border border-neutral-200/80 bg-neutral-50/70 p-3.5 dark:border-neutral-800 dark:bg-neutral-900/40 sm:flex-row sm:items-center'>
          <div className='flex flex-wrap items-center gap-2'>
            <h2 className='text-base font-semibold text-neutral-800 dark:text-neutral-200'>
              {activeSubjectObj
                ? activeSubjectObj.name
                : selectedTag
                  ? `#${selectedTag}`
                  : searchTerm
                    ? `Results for "${searchTerm}"`
                    : 'All Published Articles'}
            </h2>
            <span className='rounded-full bg-sky-100 px-2.5 py-0.5 text-xs font-semibold text-sky-800 dark:bg-sky-900/40 dark:text-sky-300'>
              {total_posts} {total_posts === 1 ? 'article' : 'articles'}
            </span>
            {hasFilters && (
              <button
                type='button'
                onClick={handleResetAll}
                className='inline-flex items-center gap-1 rounded-full border border-neutral-300 bg-white px-2.5 py-0.5 text-xs font-medium text-neutral-600 transition hover:border-neutral-400 hover:text-neutral-900 dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-300'
              >
                <FiX size={12} />
                Reset filters
              </button>
            )}
          </div>

          <div className='flex items-center gap-2.5'>
            <div className='flex-1 sm:w-64'>
              <SearchBar
                searchTerm={searchTerm}
                onSearchChange={handleSearch}
                onClearSearch={handleClearSearch}
              />
            </div>

            <div className='hidden items-center rounded-lg border border-neutral-200 bg-white p-1 dark:border-neutral-800 dark:bg-neutral-900 sm:flex'>
              <button
                type='button'
                onClick={() => setViewMode('grid')}
                aria-label='Grid view'
                className={clsx(
                  'rounded-md p-1.5 transition',
                  viewMode === 'grid'
                    ? 'bg-neutral-900 text-white dark:bg-neutral-100 dark:text-neutral-900'
                    : 'text-neutral-500 hover:text-neutral-800 dark:text-neutral-400 dark:hover:text-neutral-200',
                )}
              >
                <FiGrid size={15} />
              </button>
              <button
                type='button'
                onClick={() => setViewMode('list')}
                aria-label='List view'
                className={clsx(
                  'rounded-md p-1.5 transition',
                  viewMode === 'list'
                    ? 'bg-neutral-900 text-white dark:bg-neutral-100 dark:text-neutral-900'
                    : 'text-neutral-500 hover:text-neutral-800 dark:text-neutral-400 dark:hover:text-neutral-200',
                )}
              >
                <FiList size={15} />
              </button>
            </div>
          </div>
        </div>

        {/* Articles Grid / List */}
        <div
          className={clsx(
            'grid gap-5',
            viewMode === 'list'
              ? 'grid-cols-1'
              : 'grid-cols-1 sm:grid-cols-2 xl:grid-cols-3',
          )}
        >
          {!isValidating ? (
            blogData.map((item: BlogItemProps, index: number) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25, delay: index * 0.04 }}
                className='h-full'
              >
                <BlogCardNew {...item} view={viewMode} />
              </motion.div>
            ))
          ) : (
            <>
              {new Array(6).fill(0).map((_, index) => (
                <BlogCardNewSkeleton key={index} />
              ))}
            </>
          )}
        </div>

        {!isValidating && data?.status && totalPages > 1 && (
          <Pagination
            totalPages={totalPages}
            currentPage={page}
            onPageChange={handlePageChange}
          />
        )}

        {!isValidating && (!data?.status || blogData.length === 0) && (
          <EmptyState
            message={
              error
                ? 'Unable to load articles right now.'
                : 'No matching articles found. Try clearing your filters.'
            }
          />
        )}
      </div>
    </div>
  );
};

export default BlogListNew;
