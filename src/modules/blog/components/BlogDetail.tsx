import useSWR from 'swr';

import Breakline from '@/common/components/elements/Breakline';
import HtmlContent from '@/common/components/elements/HtmlContent';
import ImageGallery from '@/common/components/elements/ImageGallery';
import MDXComponent from '@/common/components/elements/MDXComponent';
import { calculateReadingTime } from '@/common/helpers';
import { BlogDetailProps } from '@/common/types/blog';
import { fetcher } from '@/services/fetcher';

import BlogHeader from './BlogHeader';

const BlogDetail = ({
  id,
  title,
  date,
  slug,
  content,
  tags_list,
  featured_image_url,
  images,
}: BlogDetailProps) => {
  const { data: viewsData } = useSWR(
    `/api/views?slug=${slug}&id=${id}`,
    fetcher,
  );

  const viewsCount = viewsData?.views || 0;
  const tagList = tags_list || [];

  const readingTimeMinutes = calculateReadingTime(content?.rendered) ?? 0;

  return (
    <>
      <BlogHeader
        title={title?.rendered}
        comments_count={0}
        reading_time_minutes={readingTimeMinutes}
        published_at={date}
        page_views_count={viewsCount}
      />
      <ImageGallery
        images={images || []}
        featuredImage={featured_image_url}
        title={title?.rendered}
      />
      <div className='mt-6'>
        {content?.rendered && (
          <>
            {/* Check if content is HTML (starts with <) or Markdown */}
            {content.rendered.trim().startsWith('<') ? (
              <HtmlContent content={content.rendered} />
            ) : (
              <div className='space-y-6 leading-[1.8] dark:text-neutral-300'>
                <MDXComponent>
                  {content?.markdown || content?.rendered}
                </MDXComponent>
              </div>
            )}
          </>
        )}
      </div>
      {tagList?.length >= 1 && (
        <div className='my-10 space-y-2.5'>
          <h6 className='text-sm font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400'>
            Explore Related Topics
          </h6>
          <div className='flex flex-wrap gap-2 pt-1'>
            {tagList?.map((tag) => (
              <a
                key={tag?.term_id}
                href={`/blog?tag=${encodeURIComponent(tag?.name)}`}
                className='rounded-full border border-neutral-200 bg-neutral-50 px-3.5 py-1 text-xs font-medium text-neutral-700 transition hover:border-sky-400 hover:bg-sky-50 hover:text-sky-700 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-300 dark:hover:border-sky-600 dark:hover:text-sky-300 sm:text-sm'
              >
                <span className='mr-1 font-semibold text-sky-600 dark:text-sky-400'>
                  #
                </span>
                {tag?.name}
              </a>
            ))}
          </div>
        </div>
      )}
      <Breakline className='!my-10' />
    </>
  );
};

export default BlogDetail;
