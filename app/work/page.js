// /work: every project from /admin → Home page → Selected works. Each opens its case study at /work/[slug].
import Link from 'next/link';
import SplitTitle from '@/components/SplitTitle';
import { Star } from '@/components/Icons';
import { hex, media } from '@/components/CategoryCard';
import { getWorks, caseStudy } from '@/lib/work';
import { SHAPES } from '@/lib/home-content';

export const revalidate = 60;

export async function generateMetadata() {
  const { content } = await getWorks();
  const s = content.selected;
  return {
    title: { absolute: `${String(s.pageTitle || 'Selected work').replace(/\*/g, '')} · dotwrap` },
    description: s.pageIntro,
    alternates: { canonical: '/work' },
  };
}

export default async function WorkPage() {
  const { content, items } = await getWorks();
  const s = content.selected;
  return (
    <>
      <section className="bhero">
        <div className="wrap">
          <div className="head" data-reveal>
            <p className="head__k">
              <span className="head__n">03</span> {s.pageKicker || 'Our work'}
            </p>
            <h1 className="head__t">
              <SplitTitle text={s.pageTitle || 'Selected *work*'} />
              <Star />
            </h1>
            <div className="head__side">
              <p className="bhero__lead">{s.pageIntro}</p>
            </div>
          </div>
        </div>
      </section>
      <section className="blist" aria-label="Projects">
        <div className="wrap">
          {items.length === 0 ? (
            <p className="blist__empty">No projects yet.</p>
          ) : (
            <ul className="wgrid">
              {items.map((raw, i) => {
                const p = caseStudy(raw);
                const img = media(p.image);
                return (
                  <li key={p.slug} className="wcard" data-reveal style={{ '--i': i % 3 }}>
                    <Link href={`/work/${p.slug}`} className="wcard__a">
                      <div className="wcard__media" style={{ background: hex(p.bg, '#BCA8D1') }}>
                        {img ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img src={img} alt={p.name} loading="lazy" decoding="async" />
                        ) : (
                          <i className={`sh-${SHAPES.includes(p.shape) ? p.shape : 'star'}`} style={{ background: hex(p.fg, '#121414') }} aria-hidden="true" />
                        )}
                        <span className="wcard__go" aria-hidden="true">
                          <svg viewBox="0 0 16 16" fill="none">
                            <path d="M4 12 12 4M5.5 4H12v6.5" stroke="currentColor" strokeWidth="1.6" />
                          </svg>
                        </span>
                      </div>
                      <p className="tag">
                        {[p.client, p.category].filter(Boolean).join(' · ')}
                      </p>
                      <h2 className="wcard__t">{p.name}</h2>
                      <p className="wcard__x">{p.summary}</p>
                    </Link>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </section>
    </>
  );
}
