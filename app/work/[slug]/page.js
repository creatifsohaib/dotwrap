// /work/[slug]: one project as a case study: the brief, what we made, start-to-finish steps, photos,
// results, the client's words and a quote form. Edited in /admin → Home page → Selected works.
import Link from 'next/link';
import { notFound } from 'next/navigation';
import SplitTitle from '@/components/SplitTitle';
import LeadForm from '@/components/LeadForm';
import { Arrow, Star } from '@/components/Icons';
import { hex, media } from '@/components/CategoryCard';
import { getWorks, caseStudy } from '@/lib/work';
import { SHAPES } from '@/lib/home-content';

export const revalidate = 60;
export async function generateStaticParams() {
  return [];
}

async function load(slug) {
  const { items } = await getWorks();
  const i = items.findIndex((p) => p.slug === slug);
  return { items, i, p: i < 0 ? null : caseStudy(items[i]) };
}

const shape = (v, fb = 'star') => `sh-${SHAPES.includes(v) ? v : fb}`;

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const { p } = await load(slug);
  if (!p) return { title: { absolute: 'Project not found · dotwrap' } };
  const img = media(p.image);
  return {
    title: { absolute: `${p.name}${p.client ? ` for ${p.client}` : ''} · dotwrap` },
    description: p.summary,
    alternates: { canonical: `/work/${p.slug}` },
    openGraph: img && /^https?:/.test(img) ? { images: [img] } : undefined,
  };
}

export default async function CaseStudyPage({ params }) {
  const { slug } = await params;
  const { items, i, p } = await load(slug);
  if (!p) notFound();

  const img = media(p.image);
  const next = items.length > 1 ? caseStudy(items[(i + 1) % items.length]) : null;
  const facts = [
    ['Client', p.client],
    ['Industry', p.industry],
    ['What', p.category],
    ['Year', p.year],
  ].filter(([, v]) => v);
  const paragraphs = p.challenge.split(/\n\s*\n/).map((x) => x.trim()).filter(Boolean);

  return (
    <>
      <section className="bhero cdet__hero">
        <div className="wrap">
          <div className="cdet__intro cs__intro" data-reveal>
            <nav className="cdet__crumbs" aria-label="Breadcrumb">
              <Link href="/work">Work</Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">{p.name}</span>
            </nav>
            <h1 className="head__t cs__t">
              <SplitTitle text={p.name} />
              <Star />
            </h1>
            <p className="bhero__lead cs__lead">{p.summary}</p>
          </div>
          {facts.length > 0 && (
            <dl className="cs__facts" data-reveal>
              {facts.map(([k, v]) => (
                <div key={k}>
                  <dt>{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
          )}
          <div className="cs__cover" data-reveal style={{ '--bg': hex(p.bg, '#BCA8D1'), '--bg2': hex(p.hoverBg, '#FDE1FD') }}>
            {img ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={img} alt={p.name} />
            ) : (
              <>
                <i className={shape(p.shape)} style={{ background: hex(p.fg, '#121414') }} aria-hidden="true" />
                <i className={shape(p.hoverShape, 'circle')} style={{ background: hex(p.hoverFg, '#121414') }} aria-hidden="true" />
              </>
            )}
          </div>
        </div>
      </section>

      <section className="blist">
        <div className="wrap cdet__cols">
          <div className="cdet__main">
            <div className="cs__block" data-reveal>
              <p className="tag">01 · The brief</p>
              <h2 className="cdet__h2">What {p.client || 'the client'} needed</h2>
              {paragraphs.map((x, k) => (
                <p key={k} className="cdet__p">
                  {x}
                </p>
              ))}
            </div>

            {p.deliverables.length > 0 && (
              <div className="cs__block" data-reveal>
                <p className="tag">02 · What we made</p>
                <ul className="cdet__hl">
                  {p.deliverables.map((d, k) => (
                    <li key={k}>{d}</li>
                  ))}
                </ul>
              </div>
            )}

            <div className="cs__block">
              <p className="tag" data-reveal>
                03 · Start to finish
              </p>
              <h2 className="cdet__h2" data-reveal>
                How we did it
              </h2>
              <ol className="cs__steps">
                {p.process.map((st, k) => {
                  const simg = media(st.image);
                  return (
                    <li key={k} className="cs__step" data-reveal>
                      <span className="cs__stepn">{String(k + 1).padStart(2, '0')}</span>
                      <div>
                        <h3>{st.title}</h3>
                        {st.text && <p>{st.text}</p>}
                        {simg && (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img src={simg} alt={st.title || p.name} loading="lazy" decoding="async" />
                        )}
                      </div>
                    </li>
                  );
                })}
              </ol>
            </div>

            {p.gallery.length > 0 && (
              <div className="cs__block">
                <p className="tag" data-reveal>
                  04 · The work
                </p>
                <ul className="cs__gallery">
                  {p.gallery.map((g, k) => {
                    const gimg = media(g.image);
                    return gimg ? (
                      <li key={k} data-reveal style={{ '--i': k % 2 }}>
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={gimg} alt={g.caption || p.name} loading="lazy" decoding="async" />
                        {g.caption && <p>{g.caption}</p>}
                      </li>
                    ) : null;
                  })}
                </ul>
              </div>
            )}

            {p.results.length > 0 && (
              <div className="cs__block" data-reveal>
                <p className="tag">The result</p>
                <ul className="cs__results">
                  {p.results.map((r, k) => (
                    <li key={k}>
                      <b>{r.value}</b>
                      <span>{r.label}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {p.quote && (
              <figure className="cs__quote" data-reveal>
                <blockquote>“{p.quote}”</blockquote>
                {p.quoteBy && <figcaption>{p.quoteBy}</figcaption>}
              </figure>
            )}
          </div>

          <aside className="cdet__quote" id="quote" aria-labelledby="cs-q">
            <p className="tag">Free quote · reply in 24 h</p>
            <h2 className="cdet__qt" id="cs-q">
              Want something like this?
            </h2>
            <LeadForm
              kind="quote"
              source={`work:${p.slug}`}
              button="Get my quote"
              withName
              withMessage
              defaultMessage={`I'd like something like "${p.name}": `}
              done="Thanks! We’ll reply with a price within 24 hours."
            />
            <p className="cdet__trust">No spam. A real person replies with a price and a proof date.</p>
          </aside>
        </div>

        {next && (
          <div className="wrap cdet__others">
            <Link className="cs__next" href={`/work/${next.slug}`}>
              <span className="tag">Next project</span>
              <span className="cs__nextt">{next.name}</span>
              <span className="cs__nextgo" aria-hidden="true">
                <Arrow />
              </span>
            </Link>
            <p className="cs__all">
              <Link href="/work">See all projects →</Link>
            </p>
          </div>
        )}
      </section>
    </>
  );
}
