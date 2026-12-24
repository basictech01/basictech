import React from 'react';
import { useParams, Navigate, Link } from 'react-router-dom';
import { BLOG } from '../data/blog';
import { getEntry } from '../lib/content';
import { Prose } from '../components/content/Prose';
import { Seo } from '../components/Seo';
import { formatDate } from '../lib/format';

const BlogPost: React.FC = () => {
  const { slug = '' } = useParams();
  const entry = getEntry(BLOG, slug);
  if (!entry) return <Navigate to="/blog" replace />;
  const { frontmatter } = entry;
  const { title, highlight, tags = [] } = frontmatter;
  const hasHighlight = !!highlight && title.endsWith(highlight);

  return (
    <article className="relative overflow-hidden pt-32 pb-24 bg-white">
      <div aria-hidden="true" className="pointer-events-none absolute -top-40 right-0 h-[34rem] w-[44rem] max-w-full bg-[radial-gradient(closest-side,#dbeafe,transparent)]" />
      <Seo
        title={`${frontmatter.title} | Basic Tech`}
        description={frontmatter.excerpt}
        canonical={`https://basictech.in/blog/${slug}`}
        type="article"
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: frontmatter.title,
          datePublished: frontmatter.date,
          author: { '@type': 'Organization', name: frontmatter.author || 'Basic Tech' },
          url: `https://basictech.in/blog/${slug}`,
        }}
      />
      <div className="relative container mx-auto px-4 sm:px-5 md:px-6 lg:px-8 xl:px-10 2xl:px-12 max-w-3xl">
        <Link to="/blog" className="text-sm text-slate-500 hover:text-brand-blue transition-colors">← All posts</Link>
        <header className="mt-10 mb-12">
          {tags.length > 0 && (
            <p className="font-mono text-xs sm:text-sm uppercase tracking-[0.15em] text-brand-blue">{tags.join(' · ')}</p>
          )}
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-semibold text-slate-900 tracking-tight leading-tight mt-4">
            {hasHighlight ? title.slice(0, -highlight.length) : title}
            {hasHighlight && <span className="text-brand-blue">{highlight}</span>}
          </h1>
          <p className="mt-5 text-lg font-light leading-relaxed text-slate-600">{frontmatter.excerpt}</p>
          <p className="mt-5 text-sm text-slate-500">
            {frontmatter.author && <>By {frontmatter.author} · </>}
            <time dateTime={frontmatter.date}>{formatDate(frontmatter.date)}</time>
          </p>
        </header>
        <Prose entry={entry} />
      </div>
    </article>
  );
};

export default BlogPost;
