// /categories: every category from /admin → Home page → Categories, as cards.
import QuotePrefill from '@/components/QuotePrefill';
import { Star } from '@/components/Icons';
import { getHomeContent } from '@/lib/home-data';
import { CATEGORY_ART } from '@/lib/home-assets';
import { CATEGORY_ARTS } from '@/lib/home-content';

export const revalidate = 60; // admin saves show up right away (revalidated), otherwise within a minute

export async function generateMetadata() {
  const { categories: c } = await getHomeContent();
  const title = (c.pageTitle || 'All categories').replace(/\*/g, '');
  return { title: { absolute: `${title} · dotwrap` }, description: c.pageIntro || c.intro, alternates: { canonical: '/categories' } };
}

const hex = (v, fb) => (/^#[0-9a-f]{3,8}$/i.test(String(v || '').trim()) ? String(v).trim() : fb);
const media = (v) => (/^(https?:\/\/|\/(?!\/))/i.test(String(v || '').trim()) ? String(v).trim() : '');
const link = (v) => (/^(https?:\/\/|\/(?!\/)|#|mailto:|tel:)/i.test(String(v || '').trim()) ? String(v).trim() : '');

function Title({ text }) {
  // "Everything we *print*": starred words in the handwritten font, words rise one by one.
  const parts = String(text || '').split(/(\*[^*]+\*)/).filter(Boolean);
  let i = 0;
  return parts.flatMap((p, k) =>
    p.startsWith('*') && p.endsWith('*')
      ? [
          <span className="sw" key={k}>
            <span className="sw__in baila" style={{ '--i': i++ }}>
              {p.slice(1, -1)}
            </span>{' '}
          </span>,
        ]
      : p
          .split(/\s+/)
          .filter(Boolean)
          .map((w, j) => (
            <span className="sw" key={`${k}-${j}`}>
              <span className="sw__in" style={{ '--i': i++ }}>
                {w}
              </span>{' '}
            </span>
          ))
  );
}

export default async function CategoriesPage() {
  const { categories: c } = await getHomeContent();
  const items = (c.items || []).filter((it) => String(it.name || '').trim());

  return (
    <>
      <section className="bhero">
        <div className="wrap">
          <div className="head" data-reveal>
            <p className="head__k">
              <span className="head__n">01</span> {c.pageKicker || c.kicker}
            </p>
            <h1 className="head__t">
              <Title text={c.pageTitle || 'All categories'} />
              <Star />
            </h1>
            <div className="head__side">
              <p className="bhero__lead">{c.pageIntro || c.intro}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="blist" aria-label="Categories">
        <div className="wrap">
          {items.length === 0 ? (
            <p className="blist__empty">No categories yet.</p>
          ) : (
            <ul className="ccats">
              {items.map((it, i) => {
                const img = media(it.image);
                const art = !img && CATEGORY_ARTS.includes(it.art) ? CATEGORY_ART[it.art] : '';
                const href = link(it.href);
                const pos = /^[\d.]+%\s+[\d.]+%$/.test(String(it.position || '').trim()) ? it.position.trim() : undefined;
                return (
                  <li className="ccat" key={i} data-reveal style={{ '--i': i % 3 }}>
                    <div
                      className={`ccat__a${img ? ' ccat__a--img' : ''}`}
                      style={{ '--bg': hex(it.bg, '#BCA8D1'), '--fg': hex(it.fg, '#121414') }}
                    >
                      <div className="ccat__top">
                        <span>{String(i + 1).padStart(2, '0')}</span>
                        <span>{it.label}</span>
                      </div>
                      {img && (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img className="ccat__img" src={img} alt={it.alt || ''} loading="lazy" decoding="async" style={pos ? { objectPosition: pos } : undefined} />
                      )}
                      {art && <div className="ccat__ill" aria-hidden="true" dangerouslySetInnerHTML={{ __html: art }} />}
                      <div className="ccat__bot">
                        <h2 className="ccat__n">
                          {href ? (
                            <a className="ccat__link" href={href}>
                              {it.name}
                            </a>
                          ) : (
                            <a className="ccat__link" href="#quote" data-product={it.name} data-cta="categories">
                              {it.name}
                            </a>
                          )}
                          {it.count && <span className="ccat__m">{it.count}</span>}
                        </h2>
                        <span className="ccat__go" aria-hidden="true">
                          <svg viewBox="0 0 16 16" fill="none">
                            <path d="M1 8h13M9 3l5 5-5 5" stroke="currentColor" strokeWidth="1.7" />
                          </svg>
                        </span>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </section>
      <QuotePrefill />
    </>
  );
}
