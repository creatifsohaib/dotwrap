import Link from 'next/link';
import PostCard, { FeaturedCard } from './PostCard';
import LeadForm from './LeadForm';
import { Star } from './Icons';
import { CATEGORIES } from '@/lib/site';

function Split({ words }) {
  // The space goes between the word boxes: inside an inline-block box it would be dropped.
  return words.map((w, i) => (
    <span key={i}>
      <span className="sw">
        <span className="sw__in" style={{ '--i': i }}>
          {w}
        </span>
      </span>{' '}
    </span>
  ));
}

export default function BlogIndex({ posts, category }) {
  const featured = !category ? posts.find((p) => p.featured) || posts[0] : null;
  const rest = posts.filter((p) => p !== featured);
  // CTA band goes after the first row of cards: the point most readers reach.
  const first = rest.slice(0, 3);
  const more = rest.slice(3);
  const cat = category ? CATEGORIES[category] : null;

  return (
    <>
      <section className="bhero">
        <div className="wrap">
          <div className="head" data-reveal>
            <p className="head__k">
              <span className="head__n">06</span> {cat ? cat.label : 'The dotwrap Journal'}
            </p>
            <h1 className="head__t">
              {cat ? (
                <Split words={cat.label.split(' ')} />
              ) : (
                <>
                  <Split words={['Print', 'tips']} />
                  <span className="sw">
                    <span className="sw__in baila" style={{ '--i': 2 }}>
                      that sell
                    </span>
                  </span>
                  <Star />
                </>
              )}
            </h1>
            <div className="head__side">
              <p className="bhero__lead">
                Straight from the press floor: what makes packaging fly off shelves, signage stop people and print
                files go through first time.
              </p>
              <LeadForm kind="newsletter" source={`blog-hero${category ? ':' + category : ''}`} button="Get tips" />
              <p className="bhero__proof">Join 3,400+ founders &amp; marketers. One email a fortnight.</p>
            </div>
          </div>

          <nav className="chips" aria-label="Categories">
            <Link href="/blog" className={`chip${!category ? ' is-on' : ''}`}>
              All
            </Link>
            {Object.entries(CATEGORIES).map(([slug, c]) => (
              <Link
                key={slug}
                href={`/blog/category/${slug}`}
                className={`chip${category === slug ? ' is-on' : ''}`}
              >
                <i className="dot" style={{ background: c.color }} />
                {c.label}
              </Link>
            ))}
          </nav>
        </div>
      </section>

      <section className="blist">
        <div className="wrap">
          {featured && <FeaturedCard post={featured} />}

          {posts.length === 0 && (
            <p className="blist__empty">
              No articles here yet. <Link href="/blog">See all articles</Link>
            </p>
          )}

          {first.length > 0 && (
            <div className="grid">
              {first.map((p, i) => (
                <PostCard key={p.slug} post={p} i={i} />
              ))}
            </div>
          )}

          <aside className="band" data-reveal aria-label="Free sample pack">
            <div className="band__art" aria-hidden="true">
              <i className="sh-star" />
            </div>
            <div className="band__txt">
              <p className="tag tag--plain">Free sample pack</p>
              <p className="band__t">Feel our stocks &amp; finishes before you order.</p>
            </div>
            <LeadForm kind="samples" source="blog-band" button="Send me samples" withName />
          </aside>

          {more.length > 0 && (
            <div className="grid">
              {more.map((p, i) => (
                <PostCard key={p.slug} post={p} i={i} />
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
