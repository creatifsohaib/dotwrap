import Link from 'next/link';
import { Arrow, Cover } from './Icons';
import { categoryLabel, formatDate } from '@/lib/site';

export default function PostCard({ post, i = 0 }) {
  return (
    <article className="actu" data-reveal style={{ '--i': i % 3 }}>
      <div className="actu__media">
        <Cover post={post} />
        <span className="actu__go" aria-hidden="true">
          <Arrow />
        </span>
      </div>
      <p className="actu__meta">
        <span className="actu__cat">{categoryLabel(post.category)}</span>
        <time dateTime={post.published_at}>{formatDate(post.published_at)}</time>
        <span>{post.readTime} min read</span>
      </p>
      <h3 className="actu__t">
        <Link href={`/blog/${post.slug}`}>{post.title}</Link>
      </h3>
    </article>
  );
}

export function FeaturedCard({ post }) {
  return (
    <article className="feat" data-reveal>
      <div className="feat__media">
        <Cover post={post} />
      </div>
      <div className="feat__body">
        <p className="tag">Featured · {categoryLabel(post.category)}</p>
        <h2 className="feat__t">
          <Link href={`/blog/${post.slug}`}>{post.title}</Link>
        </h2>
        <p className="feat__x">{post.excerpt}</p>
        <p className="actu__meta">
          <span>{post.author_name}</span>
          <time dateTime={post.published_at}>{formatDate(post.published_at)}</time>
          <span>{post.readTime} min read</span>
        </p>
        <span className="btn-all btn-all--dark" aria-hidden="true">
          Read the article
          <span className="ar">
            <Arrow />
          </span>
        </span>
      </div>
    </article>
  );
}
