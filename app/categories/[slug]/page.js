// /categories/[slug]: one category: picture, about text, highlights, client projects and a pre-filled quote form.
// Everything comes from /admin → Home page → Categories.
import Link from 'next/link';
import { notFound } from 'next/navigation';
import SplitTitle from '@/components/SplitTitle';
import LeadForm from '@/components/LeadForm';
import { Arrow, Star } from '@/components/Icons';
import { hex, media } from '@/components/CategoryCard';
import { getHomeContent } from '@/lib/home-data';
import { categoriesWithSlugs, CATEGORY_ARTS, HOME_DEFAULTS, SHAPES } from '@/lib/home-content';
import { CATEGORY_ART } from '@/lib/home-assets';

export const revalidate = 60;
// Pages are built on first visit and then cached (refreshed on admin save or after a minute).
export async function generateStaticParams() {
  return [];
}

async function load(slug) {
  const content = await getHomeContent();
  const items = categoriesWithSlugs(content.categories.items);
  return { content, items, item: items.find((it) => it.slug === slug) };
}

const DEFAULT_CATS = categoriesWithSlugs(HOME_DEFAULTS.categories.items);
const STEPS = [
  ['Send your brief', 'Tell us the size, quantity and finish, or just send your file. No account needed.'],
  ['Approve a free proof', 'A real person checks your file and sends a proof. Nothing is printed until you say yes.'],
  ['We print and ship', 'Printed on our own presses and shipped worldwide, on time or we reprint.'],
];
const shapeClass = (v, i) => `sh-${SHAPES.includes(v) ? v : SHAPES[i % SHAPES.length]}`;

/**
 * Work related to a category, taken from what's already in the admin: the projects under matching services,
 * the "Selected works" and the "Work" case studies. Matches on the words of the category name
 * ("Business Cards" → business, card).
 */
function relatedWork(content, name) {
  const words = String(name)
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter((w) => w.length >= 4)
    .map((w) => w.replace(/s$/, ''));
  const hit = (...t) => words.length > 0 && words.some((w) => t.join(' ').toLowerCase().includes(w));
  // Projects whose own name matches come first, then the rest of a matching service's projects.
  const strong = [];
  const weak = [];
  for (const s of content.services.items || []) {
    const whole = hit(s.title, ...(s.deliverables || []));
    for (const p of s.projects || []) {
      const row = { title: p.name, client: s.title, image: p.image, bg: p.bg, fg: p.fg, shape: p.shape };
      if (hit(p.name)) strong.push(row);
      else if (whole) weak.push(row);
    }
  }
  for (const p of content.selected.items || [])
    if (hit(p.name, p.category)) strong.push({ title: p.name, client: p.category, image: p.image, bg: p.bg, fg: p.fg, shape: p.shape });
  for (const k of content.work.cards || [])
    if (k.type !== 'stat' && hit(k.title)) strong.push({ title: k.title, client: k.client, image: k.image, bg: k.bg, fg: k.fg, shape: k.shape });
  const seen = new Set();
  return [...strong, ...weak]
    .filter((p) => p.title && !seen.has(p.title.toLowerCase()) && seen.add(p.title.toLowerCase()))
    .slice(0, 6);
}

const fallbackIntro = (name) => `${name}, printed by dotwrap. Tell us what you need and get a price within 24 hours.`;

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const { item } = await load(slug);
  if (!item) return { title: { absolute: 'Category not found · dotwrap' } };
  const img = media(item.image);
  const def = DEFAULT_CATS.find((d) => d.slug === item.slug);
  return {
    title: { absolute: `${item.name} · dotwrap` },
    description: String(item.intro || '').trim() || def?.intro || fallbackIntro(item.name),
    alternates: { canonical: `/categories/${item.slug}` },
    openGraph: img && /^https?:/.test(img) ? { images: [img] } : undefined,
  };
}

export default async function CategoryPage({ params }) {
  const { slug } = await params;
  const { content, items, item } = await load(slug);
  if (!item) notFound();

  // Anything not filled in for this category in /admin falls back to the original text for a category of the
  // same name, then to general text, so the page is never empty.
  const def = DEFAULT_CATS.find((d) => d.slug === item.slug || d.name.toLowerCase() === String(item.name).toLowerCase());
  const intro = String(item.intro || '').trim() || def?.intro || fallbackIntro(item.name);
  const description =
    String(item.description || '').trim() ||
    def?.description ||
    `We print ${item.name.toLowerCase()} for brands of every size, from a first short run to repeat orders in the thousands. Send us your design, or let our designers build one from your logo and brand colours.\n\nEvery order gets a free proof before anything goes to press, sharp and consistent colour, and fast worldwide shipping.`;

  const img = media(item.image);
  const art = !img && CATEGORY_ARTS.includes(item.art) ? CATEGORY_ART[item.art] : '';
  const paragraphs = description
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);
  const own = (Array.isArray(item.highlights) ? item.highlights : []).map((h) => String(h).trim()).filter(Boolean);
  const highlights = own.length ? own : def?.highlights || (content.quote.points || []).filter((p) => String(p).trim());
  const ownProjects = (Array.isArray(item.projects) ? item.projects : []).filter((p) => String(p?.title || p?.client || '').trim() || media(p?.image));
  const projects = ownProjects.length ? ownProjects : relatedWork(content, item.name);
  const others = items.filter((it) => it.slug !== item.slug);

  return (
    <>
      <section className="bhero cdet__hero">
        <div className="wrap cdet__heroin">
          <div className="cdet__intro" data-reveal>
            <nav className="cdet__crumbs" aria-label="Breadcrumb">
              <Link href="/categories">All categories</Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">{item.name}</span>
            </nav>
            <h1 className="head__t cdet__t">
              <SplitTitle text={item.name} />
              <Star />
            </h1>
            <p className="bhero__lead">{intro}</p>
            <div className="cdet__ctas">
              <a className="btn-contact" href="#quote" data-cta="category-hero">
                Get a quote
                <span className="ar">
                  <Arrow />
                </span>
              </a>
              {item.count && <span className="cdet__count">{item.count}</span>}
            </div>
          </div>
          <div className="cdet__media" data-reveal style={{ '--bg': hex(item.bg, '#BCA8D1'), '--fg': hex(item.fg, '#121414'), '--i': 1 }}>
            {img ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={img} alt={item.alt || item.name} />
            ) : art ? (
              <div className="cdet__ill" aria-hidden="true" dangerouslySetInnerHTML={{ __html: art }} />
            ) : (
              <i className="sh-star" aria-hidden="true" />
            )}
          </div>
        </div>
      </section>

      <section className="blist">
        <div className="wrap cdet__cols">
          <div className="cdet__main">
            {(paragraphs.length > 0 || highlights.length > 0) && (
              <div className="cdet__about" data-reveal>
                <p className="tag">About {item.name}</p>
                {paragraphs.map((p, i) => (
                  <p key={i} className="cdet__p">
                    {p}
                  </p>
                ))}
                {highlights.length > 0 && (
                  <ul className="cdet__hl">
                    {highlights.map((h, i) => (
                      <li key={i}>{h}</li>
                    ))}
                  </ul>
                )}
              </div>
            )}

            <div className="cdet__how" data-reveal>
              <h2 className="cdet__h2">How it works</h2>
              <ol className="cdet__steps">
                {STEPS.map(([t, x], i) => (
                  <li key={i}>
                    <span className="cdet__stepn">{String(i + 1).padStart(2, '0')}</span>
                    <h3>{t}</h3>
                    <p>{x}</p>
                  </li>
                ))}
              </ol>
            </div>

            {projects.length > 0 && (
              <div className="cdet__projects">
                <h2 className="cdet__h2" data-reveal>
                  Projects we’ve printed
                </h2>
                <ul className="cdet__pgrid">
                  {projects.map((p, i) => {
                    const pimg = media(p.image);
                    return (
                      <li key={i} className="cproj" data-reveal style={{ '--i': i % 2 }}>
                        <div className="cproj__media" style={{ background: hex(p.bg, hex(item.bg, '#BCA8D1')) }}>
                          {pimg ? (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img src={pimg} alt={p.title || item.name} loading="lazy" decoding="async" />
                          ) : (
                            <i className={shapeClass(p.shape, i)} style={{ background: hex(p.fg, 'rgba(18,20,20,.85)') }} aria-hidden="true" />
                          )}
                        </div>
                        {p.client && <p className="tag">{p.client}</p>}
                        {p.title && <h3 className="cproj__t">{p.title}</h3>}
                        {p.text && <p className="cproj__x">{p.text}</p>}
                      </li>
                    );
                  })}
                </ul>
              </div>
            )}
          </div>

          <aside className="cdet__quote" id="quote" aria-labelledby="cdet-q">
            <p className="tag">Free quote · reply in 24 h</p>
            <h2 className="cdet__qt" id="cdet-q">
              Get a price for {item.name}
            </h2>
            <LeadForm
              kind="quote"
              source={`category:${item.slug}`}
              button="Get my quote"
              withName
              withMessage
              defaultMessage={`I'd like a quote for ${item.name}: `}
              done="Thanks! We’ll reply with a price within 24 hours."
            />
            <p className="cdet__trust">No spam. A real person replies with a price and a proof date.</p>
          </aside>
        </div>

        {others.length > 0 && (
          <div className="wrap cdet__others">
            <h2 className="cdet__h2">Other categories</h2>
            <div className="chips">
              {others.map((o) => (
                <Link key={o.slug} className="chip" href={`/categories/${o.slug}`}>
                  {o.name}
                </Link>
              ))}
              <Link className="chip chip--all" href="/categories">
                All categories →
              </Link>
            </div>
          </div>
        )}
      </section>
    </>
  );
}
