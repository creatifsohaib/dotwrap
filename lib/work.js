// Case studies for /work and /work/[slug], built from /admin → Home page → Selected works.
import { getHomeContent } from './home-data';
import { HOME_DEFAULTS, worksWithSlugs, defaultProcess } from './home-content';

const DEFAULTS = worksWithSlugs(HOME_DEFAULTS.selected.items);
const list = (v) => (Array.isArray(v) ? v : []);
const text = (v) => String(v ?? '').trim();

/**
 * A project with every case-study part filled in. Anything left empty in /admin falls back to the sample
 * text of a default project with the same name, then to general text, so a page is never empty.
 */
export function caseStudy(p) {
  const d = DEFAULTS.find((x) => x.slug === p.slug || x.name.toLowerCase() === text(p.name).toLowerCase()) || {};
  const pick = (k) => text(p[k]) || text(d[k]);
  const pickList = (k, keep) => {
    const own = list(p[k]).filter(keep);
    return own.length ? own : list(d[k]).filter(keep);
  };
  const category = pick('category');
  const client = pick('client');
  const process = list(p.process).filter((s) => text(s?.title) || text(s?.text));
  return {
    ...p,
    category,
    client,
    industry: pick('industry'),
    year: pick('year'),
    summary:
      pick('summary') ||
      `${p.name}: ${category ? category.toLowerCase() : 'print'} we designed and printed${client ? ` for ${client}` : ''}, from the first brief to delivery.`,
    challenge:
      pick('challenge') ||
      `${client || 'The client'} needed ${category ? category.toLowerCase() : 'print'} that looked right, arrived on time and matched the rest of their brand.`,
    deliverables: pickList('deliverables', (x) => text(x)).map(text),
    process: process.length ? process : defaultProcess(p.name, category),
    gallery: list(p.gallery).filter((g) => text(g?.image)),
    results: pickList('results', (r) => text(r?.value)),
    quote: pick('quote'),
    quoteBy: pick('quoteBy'),
  };
}

export async function getWorks() {
  const content = await getHomeContent();
  return { content, items: worksWithSlugs(content.selected.items) };
}
