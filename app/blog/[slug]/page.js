import Link from 'next/link';
import { notFound } from 'next/navigation';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import PostCard from '@/components/PostCard';
import ReadingProgress from '@/components/ReadingProgress';
import Share from '@/components/Share';
import { OfferBox } from '@/components/Offer';
import { ArrowLeft, Arrow, Cover } from '@/components/Icons';
import { getPost, getPosts, getRelated, getToc, splitForCta } from '@/lib/posts';
import { OFFERS, SITE, categoryLabel, formatDate, slugify } from '@/lib/site';

export const revalidate = 60;

export async function generateStaticParams() {
  const posts = await getPosts();
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) return {};
  const title = post.seo_title || post.title;
  const description = post.seo_description || post.excerpt;
  return {
    title,
    description,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: 'article',
      title,
      description,
      publishedTime: post.published_at,
      modifiedTime: post.updated_at || post.published_at,
      authors: [post.author_name],
      images: post.cover_image ? [post.cover_image] : undefined,
    },
  };
}

const text = (children) =>
  [children].flat().map((c) => (typeof c === 'string' ? c : c?.props ? text(c.props.children) : '')).join('');

const md = {
  h2: ({ children }) => <h2 id={slugify(text(children))}>{children}</h2>,
  a: ({ href = '', children }) =>
    href.startsWith('/') || href.startsWith('#') ? (
      <Link href={href}>{children}</Link>
    ) : (
      <a href={href} target="_blank" rel="noopener noreferrer">
        {children}
      </a>
    ),
  img: ({ src, alt }) => <img src={src} alt={alt || ''} loading="lazy" />,
};

const Markdown = ({ children }) => (
  <ReactMarkdown remarkPlugins={[remarkGfm]} components={md}>
    {children}
  </ReactMarkdown>
);

export default async function PostPage({ params }) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) notFound();

  const [related, toc] = await Promise.all([getRelated(post), getToc(post.content)]);
  const [partA, partB] = splitForCta(post.content);
  const offer = OFFERS[post.cta_variant] ? post.cta_variant : 'quote';
  const url = `${SITE.url}/blog/${post.slug}`;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.excerpt,
    datePublished: post.published_at,
    dateModified: post.updated_at || post.published_at,
    author: { '@type': 'Person', name: post.author_name },
    publisher: { '@type': 'Organization', name: 'dotwrap' },
    mainEntityOfPage: url,
    image: post.cover_image || undefined,
  };

  return (
    <>
      <ReadingProgress offer={offer} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />

      <article className="post">
        <header className="post__head">
          <div className="wrap">
            <nav className="crumbs" aria-label="Breadcrumb">
              <Link href="/blog">
                <ArrowLeft /> Journal
              </Link>
              <span>/</span>
              <Link href={`/blog/category/${post.category}`}>{categoryLabel(post.category)}</Link>
            </nav>
            <h1 className="post__t">{post.title}</h1>
            <p className="post__x">{post.excerpt}</p>
            <div className="post__by">
              <span className="avatar" aria-hidden="true">
                {post.author_name
                  .split(' ')
                  .map((w) => w[0])
                  .join('')
                  .slice(0, 2)}
              </span>
              <span>
                <b>{post.author_name}</b>
                {post.author_role && <small>{post.author_role}</small>}
              </span>
              <p className="actu__meta">
                <time dateTime={post.published_at}>{formatDate(post.published_at)}</time>
                <span>{post.readTime} min read</span>
              </p>
            </div>
          </div>
        </header>

        <div className="wrap">
          <Cover post={post} className="post__cover" />

          <div className="post__grid">
            <div className="post__body">
              <div className="prose">
                <Markdown>{partA}</Markdown>
              </div>
              {partB && (
                <>
                  <OfferBox offer={offer} source={`post-mid:${post.slug}`} compact />
                  <div className="prose">
                    <Markdown>{partB}</Markdown>
                  </div>
                </>
              )}

              <Share url={url} title={post.title} />
              <OfferBox offer={offer} source={`post-end:${post.slug}`} id="offer" />
            </div>

            <aside className="post__aside">
              <div className="post__sticky">
                {toc.length > 1 && (
                  <nav className="toc" aria-label="In this article">
                    <p className="tag tag--plain">In this article</p>
                    <ol>
                      {toc.map((h) => (
                        <li key={h.id}>
                          <a href={`#${h.id}`}>{h.text}</a>
                        </li>
                      ))}
                    </ol>
                  </nav>
                )}
                <div className="side-cta">
                  <p className="tag">{OFFERS[offer].kicker}</p>
                  <p className="side-cta__t">{OFFERS[offer].title}</p>
                  <a className="btn-contact" href="#offer" data-cta="sidebar">
                    {OFFERS[offer].button}
                    <span className="ar">
                      <Arrow />
                    </span>
                  </a>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </article>

      {related.length > 0 && (
        <section className="blist blist--related" aria-labelledby="t-rel">
          <div className="wrap">
            <div className="rel__head">
              <h2 id="t-rel" className="rel__t">
                Keep <em>reading</em>
              </h2>
              <Link className="news__all" href="/blog">
                View all articles <Arrow />
              </Link>
            </div>
            <div className="grid">
              {related.map((p, i) => (
                <PostCard key={p.slug} post={p} i={i} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
