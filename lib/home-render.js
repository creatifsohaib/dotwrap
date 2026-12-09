// Fills the homepage template (home/index.html, {{tokens}}) with content from lib/home-content.js / Supabase.
// Everything that comes from the admin is escaped here; colours, shapes and links are checked against what's allowed.
import { PALETTE, SHAPES, SERVICE_ICONS, CATEGORY_ARTS, categoriesWithSlugs, worksWithSlugs } from './home-content.js';
import { buildMenu, dotColor } from './menu.js';
import { SERVICE_SHAPES, CATEGORY_ART, AVATARS, TEAM_QR, LOGO_PLACEHOLDERS, FOOTER_CHARS } from './home-assets.js';

const esc = (s = '') =>
  String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const arr = (v) => (Array.isArray(v) ? v : []);
const str = (v) => (v == null ? '' : String(v));
const hex = (v, fb = '#121414') => (/^#[0-9a-f]{3,8}$/i.test(str(v).trim()) ? str(v).trim() : fb);
const pal = (v, fb = 'papaye') => `var(--${PALETTE.includes(v) ? v : fb})`;
const shape = (v, fb = 'star') => `sh-${SHAPES.includes(v) ? v : fb}`;
const pick = (v, list) => (list.includes(v) ? v : list[0]);
const num = (v, fb, min = -Infinity, max = Infinity) => {
  const n = parseFloat(v);
  return Number.isFinite(n) ? Math.min(max, Math.max(min, n)) : fb;
};
/** Links: http(s), site paths, #anchors, mailto: and tel: only. */
export const href = (v, fb = '#') => {
  const s = str(v).trim();
  return /^(https?:\/\/|\/(?!\/)|#|mailto:|tel:)/i.test(s) ? esc(s) : fb;
};
/** Media: http(s) or a path on this site. */
const media = (v) => {
  const s = str(v).trim();
  return /^(https?:\/\/|\/(?!\/))/i.test(s) ? esc(s) : '';
};
const json = (v) => JSON.stringify(v).replace(/</g, '\\u003c');
/** "Our *print services*" → [{t:'Our'}, {t:'print services', em:true}] */
function tokens(text) {
  const out = [];
  str(text)
    .split(/(\*[^*]+\*)/)
    .forEach((part) => {
      if (!part) return;
      if (part.startsWith('*') && part.endsWith('*') && part.length > 2) out.push({ t: part.slice(1, -1).trim(), em: true });
      else part.split(/\s+/).filter(Boolean).forEach((t) => out.push({ t }));
    });
  return out;
}
/** Inline *emphasis* → <tag>…</tag> */
const inline = (text, tag) => esc(text).replace(/\*([^*]+)\*/g, `<${tag}>$1</${tag}>`);
const words = (text, wrap) =>
  tokens(text)
    .map((w, i) => wrap(w, i))
    .join(' ');
const initials = (name) =>
  str(name)
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join('');
const validTz = (tz) => {
  try {
    new Intl.DateTimeFormat('en-GB', { timeZone: tz });
    return !!tz;
  } catch {
    return false;
  }
};
const SECTION_IDS = {
  clients: 'clients',
  categories: 'categories',
  showcase: 'showcase',
  services: 'expertises',
  work: 'realisations',
  selected: 'selected-works',
  testimonials: 'reels',
  team: 'team',
  faq: 'faq',
  news: 'actualites',
};
const ARROW = (w) =>
  `<svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M1 8h13M9 3l5 5-5 5" stroke="currentColor" stroke-width="${w}"/></svg>`;
const plainText = (html) => html.replace(/<[^>]+>/g, '').trim();

export function renderHome(template, c) {
  const services = arr(c.services.items);
  const clocks = arr(c.hero.clocks).filter((k) => validTz(str(k.tz).trim()));

  const CHEV = '<svg viewBox="0 0 10 6" fill="none"><path d="M1 1l4 4 4-4" stroke="currentColor" stroke-width="1.5"/></svg>';
  const GO = '<svg class="sub__go" viewBox="0 0 16 16" fill="none"><path d="M1 8h13M9 3l5 5-5 5" stroke="currentColor" stroke-width="1.6"/></svg>';
  const { menu } = buildMenu(c);
  const navMenu = menu
    .map(
      (m) =>
        `<div class="nav__item" data-sub>\n          <a href="${href(m.href, '/')}">${esc(m.label)}</a>\n` +
        `          <button class="nav__sub-btn" type="button" aria-expanded="false" aria-label="${esc(m.label)} submenu">${CHEV}</button>\n` +
        `          <div class="sub">\n` +
        (m.lead ? `            <p class="sub__lead">${esc(m.lead)}</p>\n` : '') +
        `            <ul>\n${m.items
          .map(
            (it) =>
              `              <li><a href="${href(it.href, '/')}"><span><span class="sub__t"><i class="dot" style="background:${dotColor(it.color)}"></i>${esc(it.title)}</span>${it.text ? `<span class="sub__s">${esc(it.text)}</span>` : ''}</span>${GO}</a></li>`
          )
          .join('\n')}\n            </ul>\n          </div>\n        </div>`
    )
    .join('\n        ');

  const v = {
    seo_title: esc(c.seo.title),
    seo_description: esc(c.seo.description),

    nav_cta: esc(c.nav.cta),
    nav_menu: navMenu,

    hero_sr: esc(c.hero.screenReader),
    hero_lead: esc(c.hero.lead),
    hero_word1: esc(c.hero.word1),
    hero_word2: esc(c.hero.word2),
    hero_word3: esc(c.hero.word3),
    hero_manifesto: esc(c.hero.manifesto),
    hero_reel_json: json(arr(c.hero.reel).map((r) => media(r?.video)).filter(Boolean)),
    hero_clocks: clocks
      .map(
        (k) =>
          `<a class="clock" href="#contact"><span class="clock__city">${esc(k.city)}</span><span class="clock__time" data-tz="${esc(str(k.tz).trim())}">--:--</span></a>`
      )
      .join('\n          '),

    clients: arr(c.clients.logos)
      .map((l) => {
        const img = media(l.image);
        if (img) return `<div class="marq__item"><img src="${img}" alt="${esc(l.name)}" loading="lazy" decoding="async"></div>`;
        const ph = LOGO_PLACEHOLDERS.find((p) => plainText(p) === str(l.name).trim());
        return `<div class="marq__item"><span class="logo">${ph || `<b>${esc(l.name)}</b>`}</span></div>`;
      })
      .join('\n        '),

    cats_kicker: esc(c.categories.kicker),
    cats_title: words(c.categories.title, (w, i) => `<span class="cw"><span style="--i:${i}">${esc(w.t)}</span></span>`),
    cats_intro: esc(c.categories.intro),
    cats_button: esc(c.categories.button),
    // '#quote' was the old default, from before the /categories page existed.
    cats_button_href: str(c.categories.buttonHref).trim() === '#quote' ? '/categories' : href(c.categories.buttonHref, '/categories'),
    cats_items: categoriesWithSlugs(c.categories.items) // cards without a name stay hidden
      .map((it, i) => {
        const img = media(it.image);
        const art = CATEGORY_ARTS.includes(it.art) ? CATEGORY_ART[it.art] : '';
        const name = esc(it.name);
        const link = `<a class="cat__link" href="${str(it.href).trim() ? href(it.href, '#quote') : `/categories/${esc(it.slug)}`}">${name}</a>`;
        const pos = /^[\d.]+%\s+[\d.]+%$/.test(str(it.position).trim()) ? ` style="object-position:${str(it.position).trim()}"` : '';
        return (
          `<li class="cat" style="--i:${i}"><div class="cat__a${img ? ' cat__a--img' : ''}" style="--bg:${hex(it.bg, '#BCA8D1')};--fg:${hex(it.fg)}"><div class="cat__top"><span>${String(i + 1).padStart(2, '0')}</span><span>${esc(it.label)}</span></div>` +
          (img
            ? `<img class="cat__img" src="${img}" alt="${esc(it.alt)}" loading="lazy" decoding="async"${pos}>`
            : art
              ? `<div class="cat__ill" aria-hidden="true">${art}</div>`
              : '') +
          `<div class="cat__bot"><h3 class="cat__n">${link}<span class="cat__m">${esc(it.count)}</span></h3><span class="cat__go" aria-hidden="true">${ARROW(1.7)}</span></div></div></li>`
        );
      })
      .join('\n      '),

    showcase_json: json(
      arr(c.showcase.slides).map((s) => ({ bg: hex(s.bg, '#FC622A'), fg: hex(s.fg), sh: shape(s.shape), tag: esc(s.tag), img: media(s.image) }))
    ),

    svc_kicker: esc(c.services.kicker),
    svc_button: esc(c.services.button),
    svc_title: splitTitle(c.services.title),
    svc_items: services
      .map((s, i) => {
        const t = esc(s.title);
        return [
          `<details class="xep__item" name="xp-accueil"${i === 0 ? ' open' : ''} style="--metier:${pal(s.color)}">`,
          `        <summary class="xep__tete"><span class="xep__forme" aria-hidden="true">${SERVICE_SHAPES[pick(s.icon, SERVICE_ICONS)]}</span><h3 class="xep__t">${t}</h3><span class="xep__plus" aria-hidden="true"></span></summary>`,
          `        <div class="xep__corps">`,
          `          <p class="xep__d">${esc(s.text)}</p>`,
          `          <ul class="xep__p" aria-label="What we deliver">${arr(s.deliverables)
            .filter((d) => str(d).trim())
            .map((d) => `<li>${esc(d)}</li>`)
            .join('')}</ul>`,
          `          <a class="lnk" href="#quote" data-product="${t}">${esc(s.tagline)}<span class="sr-only">: ${t} services</span>${ARROW(1.6)}</a>`,
          `          <div class="xvit" data-xvit></div>`,
          `        </div>`,
          `      </details>`,
        ].join('\n');
      })
      .join('\n      '),
    svc_projects_json: json(
      services.map((s) =>
        arr(s.projects).map((p) => ({ bg: hex(p.bg, '#BCA8D1'), fg: hex(p.fg), sh: shape(p.shape), label: esc(p.label), name: esc(p.name), img: media(p.image) }))
      )
    ),

    work_kicker: esc(c.work.kicker),
    work_title: splitTitle(c.work.title),
    work_intro: esc(c.work.intro),
    work_link: esc(c.work.link),
    work_end: esc(c.work.end),
    work_cards_json: json(
      arr(c.work.cards).map((k) => {
        if (k.type === 'stat') {
          const dec = num(k.decimals, 0, 0, 4);
          return { t: 'n', client: esc(k.client), canal: esc(k.channel), place: esc(k.place), pre: esc(k.prefix), n: num(k.number, 0), dec, unit: esc(k.unit), text: esc(k.text) };
        }
        const svc = services.find((s) => s.title === k.service);
        return {
          t: 'qr',
          client: esc(k.client),
          place: esc(k.place),
          metier: [esc(svc ? svc.title : k.service), pick(svc?.icon, SERVICE_ICONS), pal(svc?.color)],
          title: esc(k.title),
          bg: hex(k.bg, '#BCA8D1'),
          fg: hex(k.fg),
          sh: shape(k.shape),
          img: media(k.image),
        };
      })
    ),

    sel_kicker: esc(c.selected.kicker),
    sel_title: esc(c.selected.title),
    sel_outro: arr(c.selected.outro)
      .filter((l) => str(l).trim())
      .map((l, i) => `<span class="w26__lm"><span class="w26__ln" style="--i:${i}">${esc(l)}</span></span>`)
      .join(''),
    sel_pills: arr(c.selected.pills)
      .filter((l) => str(l).trim())
      .slice(0, 3)
      .map((l, i) => `<span class="w26__pill w26__pill--${i + 1}"><span>${esc(l)}</span></span>`)
      .join(''),
    sel_button: esc(c.selected.button),
    // '#quote' was the old target, from before the /work page existed.
    sel_button_href: !str(c.selected.buttonHref).trim() || str(c.selected.buttonHref).trim() === '#quote' ? '/work' : href(c.selected.buttonHref, '/work'),
    sel_items_json: json(
      worksWithSlugs(c.selected.items).map((p) => [
        esc(p.name),
        esc(p.category),
        hex(p.bg, '#FF5400'),
        hex(p.fg),
        shape(p.shape),
        hex(p.hoverBg, '#FDE1FD'),
        hex(p.hoverFg),
        shape(p.hoverShape, 'circle'),
        media(p.image),
        `/work/${esc(p.slug)}`,
      ])
    ),

    rev_kicker: esc(c.testimonials.kicker),
    rev_title: inline(c.testimonials.title, 'em'),
    rev_hint: esc(c.testimonials.hint),
    rev_items_json: json(
      arr(c.testimonials.items).map((r) => {
        const o = { name: esc(r.name) || ' ', role: esc(r.role), q: esc(r.quote), c: hex(r.bg, '#FF5400'), f: hex(r.fg), sh: shape(r.shape), d: Math.round(num(r.seconds, 15, 1, 59)) };
        if (media(r.video)) o.src = media(r.video);
        if (media(r.poster)) o.poster = media(r.poster);
        return o;
      })
    ),

    team_kicker: esc(c.team.kicker),
    team_title: teamTitle(c.team.title),
    team_intro: esc(c.team.intro),
    team_note: esc(c.team.note),
    team_members: arr(c.team.members).map(teamCard).join('\n'),

    faq_kicker: esc(c.faq.kicker),
    faq_title: esc(c.faq.title),
    faq_items_json: json(arr(c.faq.items).map((f) => [esc(f.q), esc(f.a)])),

    news_kicker: esc(c.news.kicker),
    news_title: words(c.news.title, (w, i) => `<span class="nw"><span style="--i:${i}">${w.em ? `<em>${esc(w.t)}</em>` : esc(w.t)}</span></span>`),
    news_link: esc(c.news.link),

    quote_kicker: esc(c.quote.kicker),
    quote_title: inline(c.quote.title, 'em'),
    quote_points: arr(c.quote.points)
      .filter((p) => str(p).trim())
      .map((p) => `<li>${esc(p)}</li>`)
      .join('\n        '),
    quote_ph_name: esc(c.quote.namePlaceholder),
    quote_ph_email: esc(c.quote.emailPlaceholder),
    quote_ph_message: esc(c.quote.messagePlaceholder),
    quote_button: esc(c.quote.button),
    quote_trust: esc(c.quote.trust),
    quote_done_json: json(esc(c.quote.done)),

    footer_caption: inline(c.footer.caption, 'b'),
    footer_services_label: esc(c.footer.servicesLabel),
    footer_services: services.map((s, i) => `<a href="#expertises">${FOOTER_CHARS[i % FOOTER_CHARS.length]}${esc(s.title)}</a>`).join('\n        '),
    footer_about_label: esc(c.footer.aboutLabel),
    footer_about: links(c.footer.about),
    footer_locations_label: esc(c.footer.locationsLabel),
    footer_locations: clocks
      .map((k) => `<a href="#contact">${esc(k.city)}<span class="c-time" data-tz="${esc(str(k.tz).trim())}"></span></a>`)
      .join(''),
    footer_contact_label: esc(c.footer.contactLabel),
    footer_contact: links(c.footer.contact),
    footer_copyright: esc(c.footer.copyright),
    footer_bottom_link: c.footer.bottomLink?.label ? links([c.footer.bottomLink]) : '',
    footer_legal: links(c.footer.legal),
  };

  let html = template.replace(/\{\{(\w+)\}\}/g, (m, k) => (k in v ? v[k] : m));

  const hidden = Object.entries(SECTION_IDS)
    .filter(([k]) => c[k]?.hidden)
    .map(([, id]) => `#${id}`);
  if (hidden.length) html = html.replace('</head>', `<style>${hidden.join(',')}{display:none!important}</style>\n</head>`);
  return html;
}

function links(list) {
  return arr(list)
    .filter((l) => str(l.label).trim())
    .map((l) => `<a href="${href(l.href, '#')}">${esc(l.label)}</a>`)
    .join('');
}

/** Section titles that rise word by word, *stars* in the handwritten font, ending with the little star. */
function splitTitle(text) {
  const t = tokens(text);
  const sw = (inner, i) => `<span class="sw"><span class="sw__in" style="--i:${i}">${inner}</span></span>`;
  return (
    t.map((w, i) => sw(w.em ? `<span class="baila">${esc(w.t)}</span>` : esc(w.t), i)).join(' ') +
    sw('<span class="etoile" aria-hidden="true"></span>', t.length)
  );
}

function teamTitle(text) {
  const [l1 = '', ...rest] = str(text).split(/\r?\n/);
  const a = tokens(l1.replace(/\*/g, ''));
  const b = tokens(rest.join(' ').replace(/\*/g, ''));
  const tw = (w, i) => `<span class="tw"><span style="--i:${i}">${esc(w.t)}</span></span>`;
  return a.map(tw).join(' ') + (b.length ? `<span class="tl2">${b.map((w, i) => tw(w, a.length + i)).join(' ')}</span>` : '');
}

const ROT = [-2.6, 2.2, -1.8, 2.8];
const TOP = [0, 28, 10, 34];
function teamCard(m, i) {
  const name = esc(m.name);
  const role = esc(m.role);
  const ini = esc(initials(m.name));
  const photo = media(m.photo);
  const phone = str(m.phone).trim();
  const email = str(m.email).trim();
  const tel = phone.replace(/[^\d+]/g, '');
  const rows = [
    phone && tel ? `<a href="tel:${esc(tel)}"><small>Phone</small><span>${esc(phone)}</span></a>` : '',
    email ? `<a href="mailto:${esc(email)}"><small>Email</small><span>${esc(email)}</span></a>` : '',
  ].join('');
  const qr = TEAM_QR[email];
  const foot = !rows
    ? `            <div class="tc__bf" style="margin-top:auto"><p>Contact details<br>coming soon</p></div>`
    : qr
      ? `            <div class="tc__bf"><p>Scan to save<br>contact</p><span class="tc__qr" aria-hidden="true">${qr}</span></div>`
      : '';
  return [
    `      <article class="tc is-swing" tabindex="0" style="--rot:${ROT[i % 4]}deg;--n:${i};--ph:${hex(m.color, '#CFC3EA')};margin-top:${TOP[i % 4]}px" aria-label="${name}, ${role}">`,
    `        <div class="tc__in">`,
    `          <div class="tc__f" aria-hidden="false">`,
    `            <div class="tc__meta"><span>People · ${String(i + 1).padStart(2, '0')}</span><span>dotwrap</span></div>`,
    `            <div class="tc__ph"><span class="tc__init">${ini}</span>${photo ? `<img src="${photo}" alt="${name}" loading="lazy" decoding="async">` : AVATARS[i % AVATARS.length]}</div>`,
    `            <h3 class="tc__nm">${name}</h3><p class="tc__rl">${role}</p>`,
    `            <div class="tc__ft"><span>View profile</span><i class="tc__dot"></i></div>`,
    `          </div>`,
    `          <div class="tc__b">`,
    `            <div class="tc__bh"><span class="tc__av">${ini}</span><span><span class="tc__bn">${name}</span><span class="tc__br">${role}</span></span></div>`,
    `            <p class="tc__bio">${esc(m.bio)}</p>`,
    rows ? `            <div class="tc__rows">${rows}</div>` : '',
    foot,
    `          </div>`,
    `        </div>`,
    `      </article>`,
  ]
    .filter(Boolean)
    .join('\n');
}
