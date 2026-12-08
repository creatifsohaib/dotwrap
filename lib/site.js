export const SITE = {
  name: 'dotwrap',
  url: (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(/\/$/, ''),
  description: 'Print tips from the press floor: packaging, signage, labels and promo print that actually sells.',
};

export const CATEGORIES = {
  packaging: { label: 'Packaging & labels', color: 'var(--citron)' },
  signage: { label: 'Large format & signage', color: 'var(--papaye)' },
  commercial: { label: 'Commercial print', color: 'var(--lavande)' },
  promo: { label: 'Promo & custom', color: 'var(--vert)' },
  guides: { label: 'File setup guides', color: 'var(--rose)' },
};

export const categoryLabel = (c) => CATEGORIES[c]?.label || c;

// Each post picks one offer; this is what its CTAs push.
export const OFFERS = {
  quote: {
    kicker: 'Free quote',
    title: 'Get a price in 24 hours',
    text: 'Send us what you need to print. A real person replies with a price and a proof date, no account needed.',
    button: 'Get my quote',
    kind: 'quote',
  },
  samples: {
    kicker: 'Free sample pack',
    title: 'Feel the paper before you order',
    text: 'We post a pack of our best-selling stocks and finishes, free. Pick your favourite with your own hands.',
    button: 'Send me samples',
    kind: 'samples',
  },
  checklist: {
    kicker: 'Free checklist',
    title: 'The print-ready file checklist',
    text: 'The 12 checks our pre-press team runs on every file. Get it by email and stop paying for reprints.',
    button: 'Email me the checklist',
    kind: 'checklist',
  },
};

export function slugify(s) {
  return String(s)
    .toLowerCase()
    .replace(/[`*_~[\]()]/g, '')
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function formatDate(d) {
  return new Date(d).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
}
