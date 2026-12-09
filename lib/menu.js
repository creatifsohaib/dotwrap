// The site menu (homepage and every other page), built from the content edited in /admin:
// Products = categories, Services = services, Work = case studies, Resources and About = lists in "Top menu".
import { PALETTE, categoriesWithSlugs, worksWithSlugs } from './home-content.js';

const text = (v) => String(v ?? '').trim();
/** '#team' only works on the homepage: make it '/#team' so it works from every page. */
const link = (v, fb = '/') => {
  const s = text(v);
  if (/^#/.test(s)) return '/' + s;
  return /^(https?:\/\/|\/(?!\/)|mailto:|tel:)/i.test(s) ? s : fb;
};
/** A brand colour name or a hex colour, as CSS. */
export const dotColor = (v) => {
  const s = text(v);
  if (PALETTE.includes(s)) return `var(--${s})`;
  return /^#[0-9a-f]{3,8}$/i.test(s) ? s : 'var(--papaye)';
};

export function buildMenu(c) {
  const n = c.nav || {};
  const cats = categoriesWithSlugs(c.categories?.items);
  const works = worksWithSlugs(c.selected?.items);
  const services = (c.services?.items || []).filter((s) => text(s.title));
  const list = (v) => (Array.isArray(v) ? v : []).filter((m) => text(m.title)).map((m) => ({ ...m, href: link(m.href) }));
  const menu = [];

  if (cats.length)
    menu.push({
      label: n.productsLabel || 'Products',
      href: '/categories',
      lead: n.productsLead,
      items: [
        ...cats.slice(0, 6).map((k) => ({ title: k.name, text: k.count || k.intro, color: k.bg, href: link(k.href, `/categories/${k.slug}`) })),
        { title: n.productsAll || 'All products', text: `${cats.length} categories`, color: 'papaye', href: '/categories' },
      ],
    });
  if (services.length)
    menu.push({
      label: n.servicesLabel || 'Services',
      href: '/#expertises',
      lead: n.servicesLead,
      items: services.map((s) => ({ title: s.title, text: s.tagline, color: s.color, href: '/#expertises' })),
    });
  if (works.length)
    menu.push({
      label: n.workLabel || 'Work',
      href: '/work',
      lead: n.workLead,
      items: [
        ...works.slice(0, 3).map((w) => ({ title: w.name, text: [w.client, w.category].filter(Boolean).join(' · '), color: w.bg, href: `/work/${w.slug}` })),
        { title: n.workAll || 'View all work', text: 'Every case study', color: 'papaye', href: '/work' },
      ],
    });
  const resources = list(n.resources);
  if (resources.length) menu.push({ label: n.resourcesLabel || 'Resources', href: resources[0].href, lead: n.resourcesLead, items: resources });
  const about = list(n.about);
  if (about.length) menu.push({ label: n.aboutLabel || 'About', href: about[0].href, lead: n.aboutLead, items: about });

  return { menu, cta: n.cta || 'Get a quote' };
}
