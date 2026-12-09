// Everything on the homepage that can be edited in /admin → "Home page".
// HOME_DEFAULTS is what the page shows until something is saved (and what "Reset" goes back to).
// HOME_SECTIONS describes the admin form for each part of the page.
// Saved content lives in Supabase: table site_content, row key = 'home' (see supabase/home.sql).
// In any text, wrap words in *stars* to give them the highlight style of that title.

import { slugify } from './site.js';

export const PALETTE = ['lavande', 'papaye', 'citron', 'vert', 'rose', 'noir'];
export const SHAPES = ['star', 'circle', 'arch', 'squircle', 'tri', 'plus'];
export const SERVICE_ICONS = ['sceau', 'fleur', 'etoile', 'trefle'];
export const CATEGORY_ARTS = ['flyer', 'banner', 'acrylic'];

// Default projects under each service: the original design rotated colours and shapes like this.
const ROT_SH = ['circle', 'star', 'arch', 'squircle', 'plus', 'tri'];
const ROT_PAL = [['#BCA8D1', '#121414'], ['#FC622A', '#FDF8F5'], ['#CCEA2C', '#121414'], ['#A6E091', '#121414'], ['#FAD2CF', '#FC622A'], ['#F4EFE7', '#FC622A']];
const ROT_LABEL = ['Business cards', 'Flyers', 'Stickers', 'Labels', 'Banners', 'Boxes'];
const projects = (c, names, images = []) =>
  names.map((name, i) => ({
    label: ROT_LABEL[(i + c) % 6],
    name,
    bg: ROT_PAL[(i + c) % 6][0],
    fg: ROT_PAL[(i + c) % 6][1],
    shape: ROT_SH[(i + c * 2) % 6],
    image: images[i] ? `/home/stock/${images[i]}.jpg` : '',
  }));

export const HOME_DEFAULTS = {
  seo: {
    title: 'dotwrap — Professional Printing Agency',
    description:
      'dotwrap prints business cards, packaging, labels, stickers, signage and promo products. Low minimum orders, free proofs, a price within 24 hours.',
  },
  nav: {
    cta: 'Get a quote',
    productsLabel: 'Products',
    productsLead: 'Everything we print',
    productsAll: 'All products',
    servicesLabel: 'Services',
    servicesLead: 'Everything you need, printed',
    workLabel: 'Work',
    workLead: 'Every industry, every size',
    workAll: 'View all work',
    resourcesLabel: 'Resources',
    resourcesLead: 'Help before you order',
    resources: [
      { title: 'Journal', text: 'Print tips from the press floor', color: 'lavande', href: '/blog' },
      { title: 'File setup guide', text: 'Send print-ready files, first time', color: 'citron', href: '/blog/print-ready-file-checklist' },
      { title: 'FAQ', text: 'Formats, bleed, minimums, shipping', color: 'vert', href: '/#faq' },
      { title: 'Contact us', text: 'Call, email or visit the studio', color: 'papaye', href: '/#contact' },
    ],
    aboutLabel: 'About',
    aboutLead: '',
    work: [
      { title: 'Retail & hospitality', text: 'Menus, packaging and in-store displays', color: 'vert', href: '#selected-works' },
      { title: 'Corporate & events', text: 'Stationery, signage and exhibition kits', color: 'lavande', href: '#selected-works' },
      { title: 'View all work', text: 'Every job we have printed', color: 'papaye', href: '#selected-works' },
    ],
    about: [
      { title: 'Our print studio', text: 'Presses, people and process since 2012', color: 'citron', href: '#team' },
      { title: 'Careers', text: 'Join the team', color: 'papaye', href: '#team' },
    ],
  },
  hero: {
    lead: 'The printing agency where',
    word1: 'print',
    word2: 'meets',
    word3: 'precision',
    screenReader: 'dotwrap, professional printing agency',
    manifesto:
      'We print everything, from *business cards* to *large banners,* with *sharp colour,* *premium stock* and *fast turnaround* on every order.',
    clocks: [
      { city: 'London', tz: 'Europe/London' },
      { city: 'New York', tz: 'America/New_York' },
      { city: 'Dubai', tz: 'Asia/Dubai' },
      { city: 'Singapore', tz: 'Asia/Singapore' },
      { city: 'Sydney', tz: 'Australia/Sydney' },
    ],
    // Behind the scenes, in the hero card: a dotwrap intro, then sample stock clips. Replace them with your own in /admin → Hero.
    reel: ['intro', 'office', 'press', 'paper', 'screen', 'digital'].map((k) => ({ video: `/home/reel/${k}.mp4` })),
  },
  clients: {
    hidden: false,
    logos: ['Master Tiles', 'Jojo', 'JAFF', 'client_04', 'Client 05', 'Client 06', 'Client 07', 'Client 08'].map((name) => ({ name, image: '' })),
  },
  categories: {
    hidden: false,
    kicker: 'Shop by category',
    title: 'Popular categories',
    intro: 'Everything you need to print, from everyday essentials to custom packaging.',
    button: 'View all categories',
    buttonHref: '/categories',
    pageKicker: 'All categories',
    pageTitle: 'Everything we *print*',
    pageIntro: 'Pick a category and get a price within 24 hours. Not sure what you need? Tell us in the form below.',
    items: [
      { name: 'Business Cards', count: '24 products', label: 'Print', bg: '#BCA8D1', fg: '#121414', image: '/home/cat-1.jpg', alt: 'Printed business cards and enamel pin backing cards', position: '50% 42%', art: '', href: '',
        intro: 'Thick, sharp and memorable cards that people keep.',
        description: 'From classic 400 gsm cards to soft-touch, foil and painted edges, we print business cards that feel as good as they look.\n\nSend us your design or let our designers build one from your logo. You approve a proof before anything goes to press.',
        highlights: ['350–800 gsm stocks', 'Matte, gloss and soft-touch finishes', 'Foil, spot UV and painted edges', 'From 100 cards'] },
      { name: 'Flyers', count: '18 products', label: 'Print', bg: '#F9E2E1', fg: '#121414', image: '/home/stock/stick4.jpg', alt: 'Printed flyers in blue and pink', position: '50% 50%', art: 'flyer', href: '',
        intro: 'Flyers and leaflets for launches, menus and mail drops.',
        description: 'A5, A4, DL or a custom size, single or double sided, folded or flat. Sharp colour on every sheet and fast turnaround for events.',
        highlights: ['A6 to A3 and custom sizes', 'Folded and flat', 'Gloss, silk and uncoated stocks', 'From 50 pieces'] },
      { name: 'Stickers', count: '32 products', label: 'Print', bg: '#CCEA2C', fg: '#121414', image: '/home/cat-2.jpg', alt: 'Die-cut stickers in different shapes', position: '50% 40%', art: '', href: '',
        intro: 'Die-cut stickers in any shape, for packaging, laptops and giveaways.',
        description: 'Vinyl and paper stickers cut to any shape, in matte, gloss or holographic. Waterproof options for bottles and outdoor use.',
        highlights: ['Any shape, die-cut or kiss-cut', 'Matte, gloss and holographic', 'Waterproof vinyl', 'Sheets or single stickers'] },
      { name: 'Labels', count: '27 products', label: 'Print', bg: '#A6E091', fg: '#121414', image: '/home/cat-3.jpg', alt: 'Product label and sticker set', position: '50% 50%', art: '', href: '',
        intro: 'Product labels on rolls or sheets, ready for your bottles and jars.',
        description: 'Roll labels for hand or machine application, with consistent colour across every reprint so your range always matches.',
        highlights: ['Roll and sheet labels', 'Paper, vinyl and clear films', 'Pantone colour matching', 'Variable data and barcodes'] },
      { name: 'Banners', count: '15 products', label: 'Print', bg: '#121414', fg: '#F4EFE7', image: '/home/stock/banner1.jpg', alt: 'A large-format printer printing a banner', position: '50% 55%', art: 'banner', href: '',
        intro: 'Banners and roll-ups that get seen across a busy room.',
        description: 'PVC, mesh and fabric banners for events, shop fronts and trade shows, with eyelets, pole pockets or roll-up stands.',
        highlights: ['PVC, mesh and fabric', 'Roll-up and pop-up stands', 'Indoor and outdoor inks', 'Any size'] },
      { name: 'Acrylic Signs', count: '12 products', label: 'Print', bg: '#FC622A', fg: '#FDF8F5', image: '/home/stock/sign1.jpg', alt: 'Frosted glass door with a printed meeting room sign', position: '50% 40%', art: 'acrylic', href: '',
        intro: 'Acrylic and rigid signs for receptions, offices and shops.',
        description: 'Clear, frosted or coloured acrylic with direct print or vinyl, plus stand-off fixings for a clean finish on any wall.',
        highlights: ['Clear, frosted and coloured acrylic', 'Stand-off fixings included', 'Indoor and outdoor', 'Custom shapes'] },
      { name: 'Packaging Boxes', count: '21 products', label: 'Print', bg: '#EAE3D8', fg: '#121414', image: '/home/cat-4.jpg', alt: 'Custom packaging boxes and printed notebooks', position: '50% 45%', art: '', href: '',
        intro: 'Custom boxes that protect your product and help it sell.',
        description: 'Mailer boxes, product boxes and rigid gift boxes sized to your product, printed inside and out.\n\nOrder a short run to test, then scale up with exactly the same colours.',
        highlights: ['Mailer, folding and rigid boxes', 'Printed inside and out', 'Inserts and sleeves', 'From 50 boxes'] },
    ],
  },
  showcase: {
    hidden: false,
    slides: [
      ['#FC622A', '#FDF8F5', 'circle', 'Business cards', 'cards2'],
      ['#BCA8D1', '#121414', 'star', 'Flyers', 'brochure2'],
      ['#CCEA2C', '#121414', 'arch', 'Stickers', 'stick1'],
      ['#121414', '#FC622A', 'squircle', 'Labels', 'label1'],
      ['#A6E091', '#121414', 'plus', 'Banners', 'banner1'],
      ['#FAD2CF', '#FC622A', 'tri', 'Packaging', 'box1'],
    ].map(([bg, fg, shape, tag, img]) => ({ tag, bg, fg, shape, image: `/home/stock/${img}.jpg` })),
  },
  services: {
    hidden: false,
    kicker: 'Services',
    title: 'Our *print services*',
    button: 'Get a quote',
    items: [
      {
        title: 'Commercial print',
        tagline: 'Print your essentials',
        color: 'lavande',
        icon: 'sceau',
        text: 'Business cards, flyers, brochures, letterheads and catalogues, printed on premium stock with sharp, consistent colour.',
        deliverables: ['Business cards', 'Flyers & leaflets', 'Brochures & catalogues', 'Stationery'],
        projects: projects(0, ['Embossed business cards', 'Tri-fold brochures', 'Letterhead set', 'Menu printing', 'Annual report', 'Postcard mailers'], ['cards1', 'brochure1', 'note1', 'menu1', 'press1', 'brochure2']),
      },
      {
        title: 'Large format & signage',
        tagline: 'Make your brand impossible to miss',
        color: 'papaye',
        icon: 'fleur',
        text: 'Banners, posters, roll-ups, window graphics and acrylic signs built to stand out, indoors and out.',
        deliverables: ['Banners & posters', 'Roll-up stands', 'Acrylic & rigid signs', 'Window & vehicle graphics'],
        projects: projects(1, ['Event banners', 'Roll-up stands', 'Window graphics', 'Acrylic reception sign', 'A1 posters', 'Van wrap'], ['banner1', 'press3', 'shop2', 'sign1', 'poster1', 'shop1']),
      },
      {
        title: 'Packaging & labels',
        tagline: 'Package your product properly',
        color: 'citron',
        icon: 'etoile',
        text: 'Custom boxes, labels, stickers and bags that protect your product and help it sell on the shelf.',
        deliverables: ['Packaging boxes', 'Labels & stickers', 'Paper bags', 'Inserts & sleeves'],
        projects: projects(2, ['Mailer boxes', 'Product labels', 'Die-cut stickers', 'Paper bags', 'Candle boxes', 'Hang tags'], ['box2', 'label1', 'stick1', 'tote1', 'box1', 'label2']),
      },
      {
        title: 'Promo & custom',
        tagline: 'Put your brand in their hands',
        color: 'vert',
        icon: 'trefle',
        text: 'T-shirts, mugs, tote bags, notebooks and branded merchandise, made to order in any quantity.',
        deliverables: ['Apparel & totes', 'Mugs & drinkware', 'Notebooks', 'Gift sets'],
        projects: projects(3, ['Custom tees', 'Branded mugs', 'Tote bags', 'Notebooks', 'Gift sets', 'Lanyards'], ['tee1', 'mug2', 'tote2', 'note1', 'box1', 'stick2']),
      },
    ],
  },
  work: {
    hidden: false,
    kicker: 'Work',
    title: 'Trusted with their print *projects*',
    intro: 'Since 2012 we’ve printed millions of pieces for more than 5,000 businesses, from first-time founders to national brands.',
    link: 'View all our work',
    end: 'All our printed work',
    cards: [
      { type: 'job', client: 'Nova Coffee', place: 'Hospitality', service: 'Commercial print', title: '2,000 menus and cup sleeves for a new café launch', bg: '#BCA8D1', fg: '#121414', shape: 'star', image: '/home/stock/menu2.jpg', channel: '', prefix: '', number: '', decimals: '0', unit: '', text: '' },
      { type: 'job', client: 'Atlas Fitness', place: 'Retail', service: 'Large format & signage', title: 'Window graphics and banners for a three-branch rollout', bg: '#A6E091', fg: '#121414', shape: 'arch', image: '/home/stock/shop1.jpg', channel: '', prefix: '', number: '', decimals: '0', unit: '', text: '' },
      { type: 'stat', client: 'Lumen Skincare', place: 'Beauty', service: '', title: '', bg: '', fg: '', shape: '', image: '', channel: 'Packaging', prefix: '×', number: '2.4', decimals: '1', unit: 'faster reorders', text: 'After switching to custom rigid boxes, repeat orders arrived 2.4 times faster and returns dropped sharply.' },
      { type: 'job', client: 'Harbor Events', place: 'Events', service: 'Promo & custom', title: 'Branded lanyards, tees and totes for a 3,000-guest conference', bg: '#CCEA2C', fg: '#121414', shape: 'squircle', image: '/home/stock/tote2.jpg', channel: '', prefix: '', number: '', decimals: '0', unit: '', text: '' },
      { type: 'job', client: 'Fresh Crate', place: 'Food & beverage', service: 'Packaging & labels', title: 'Compostable boxes and labels for a meal-kit brand', bg: '#FC622A', fg: '#FDF8F5', shape: 'circle', image: '/home/stock/box2.jpg', channel: '', prefix: '', number: '', decimals: '0', unit: '', text: '' },
    ],
  },
  selected: {
    hidden: false,
    kicker: 'Featured projects',
    title: 'Selected Works',
    outro: ['We could', 'keep going,', 'but there’s a', 'whole page', 'for that.'],
    pills: ['The plot thickens', 'Very convenient', 'There’s more'],
    button: 'See all projects',
    buttonHref: '/work',
    pageKicker: 'Our work',
    pageTitle: 'Selected *work*',
    pageIntro: 'Case studies from the press floor: what our clients needed, what we designed and printed, and how it turned out.',
    // Sample case studies: replace them with your real projects in /admin → Home page → Selected works.
    items: [
      ['Embossed Cards', 'Business cards', '#FF5400', '#F9E2E1', 'star', '#FDE1FD', '#FF5400', 'circle', {
        client: 'Lumen Skincare', industry: 'Beauty', year: '2026',
        summary: 'Business cards with a blind-embossed logo and soft-touch finish for a skincare brand’s launch.',
        challenge: 'Lumen was launching in department stores and needed cards for buyers and press that felt as premium as the product: tactile, minimal and unmistakably theirs.',
        deliverables: ['Business cards for 6 team members', 'Blind-embossed logo', 'Soft-touch laminate on 600 gsm board', 'Matching compliment slips'],
        results: [{ value: '600 gsm', label: 'Duplexed board' }, { value: '5 days', label: 'Brief to delivery' }, { value: '1,500', label: 'Cards printed' }],
        quote: 'Buyers kept running their thumbs over the logo. The cards started conversations for us.',
        quoteBy: 'Founder, Lumen Skincare',
        image: '/home/stock/cards2.jpg',
        gallery: [{ image: '/home/stock/cards1.jpg', caption: 'Soft-touch cards with the blind-embossed logo' }, { image: '/home/stock/press2.jpg', caption: 'Matching the brand colours on press' }, { image: '/home/stock/box1.jpg', caption: 'Packed in kraft boxes for the launch' }] }],
      ['Menu & Flyer Set', 'Flyers', '#BCA8D1', '#121414', 'arch', '#CCEA2C', '#121414', 'squircle', {
        client: 'Nova Coffee', industry: 'Hospitality', year: '2026',
        summary: 'Menus, flyers and cup sleeves for a new café, designed as one family and delivered before opening day.',
        challenge: 'Nova had three weeks to opening, a new brand and nothing printed. Everything had to match: menus, launch flyers, loyalty cards and cup sleeves.',
        deliverables: ['A3 wall menu and table menus', '2,000 launch flyers', 'Loyalty cards', 'Printed cup sleeves'],
        results: [{ value: '2,000', label: 'Flyers delivered' }, { value: '4', label: 'Items in one order' }, { value: '3 weeks', label: 'Brief to opening day' }],
        quote: 'One order, one proof round, and everything arrived matching. Exactly what we needed before launch.',
        quoteBy: 'Owner, Nova Coffee',
        image: '/home/stock/menu2.jpg',
        gallery: [{ image: '/home/stock/menu1.jpg', caption: 'Table menus on clipboards' }, { image: '/home/stock/brochure1.jpg', caption: 'Folded launch flyers' }, { image: '/home/stock/mug2.jpg', caption: 'Cups ready for the printed sleeves' }] }],
      ['Die-cut Stickers', 'Stickers', '#A6E091', '#121414', 'circle', '#FC622A', '#FDF8F5', 'plus', {
        client: 'Harbor Events', industry: 'Events', year: '2025',
        summary: 'Custom die-cut sticker packs for a 3,000-guest conference: giveaways people actually kept.',
        challenge: 'Harbor wanted a giveaway that guests would use after the event, in the conference colours, without a huge budget.',
        deliverables: ['5 sticker designs, die-cut to shape', 'Waterproof matte vinyl', 'Backing cards for the packs', '3,000 packs, hand-collated'],
        results: [{ value: '15,000', label: 'Stickers printed' }, { value: '3,000', label: 'Packs collated' }, { value: '0', label: 'Left over after day 1' }],
        quote: 'The sticker packs were gone by lunch on day one. We are already planning next year’s.',
        quoteBy: 'Event lead, Harbor Events',
        image: '/home/stock/stick1.jpg',
        gallery: [{ image: '/home/stock/stick2.jpg', caption: 'The five designs, die-cut to shape' }, { image: '/home/stock/stick4.jpg', caption: 'Printed backing cards for the packs' }, { image: '/home/stock/press2.jpg', caption: 'Matching the conference colours' }] }],
      ['Label Range', 'Labels', '#CCEA2C', '#121414', 'squircle', '#BCA8D1', '#121414', 'star', {
        client: 'Fresh Crate', industry: 'Food & beverage', year: '2025',
        summary: 'A label system for twelve sauces and spreads, with colour that matches on every reprint.',
        challenge: 'Fresh Crate’s labels came from three suppliers and never matched on the shelf. They needed one system that could grow with new flavours.',
        deliverables: ['Label templates for 12 products', 'Pantone-matched flavour colours', 'Roll labels for machine application', 'Barcodes and batch codes'],
        results: [{ value: '12', label: 'Products relabelled' }, { value: '1', label: 'Colour reference for every run' }, { value: '30%', label: 'Lower cost per label' }],
        quote: 'Our shelf finally looks like one brand. Reorders take two minutes.',
        quoteBy: 'Operations, Fresh Crate',
        image: '/home/stock/label1.jpg',
        gallery: [{ image: '/home/stock/label2.jpg', caption: 'The range on the shelf' }, { image: '/home/stock/label3.jpg', caption: 'One label system for every jar' }, { image: '/home/stock/press1.jpg', caption: 'On press, one colour reference for every run' }] }],
      ['Event Banners', 'Large format', '#121414', '#FF5400', 'plus', '#F9E2E1', '#121414', 'arch', {
        client: 'Atlas Fitness', industry: 'Retail', year: '2026',
        summary: 'Window graphics, banners and roll-ups for a three-branch rollout, installed in one weekend.',
        challenge: 'Atlas was opening three gyms at once and needed every branch to look the same from the street, on day one.',
        deliverables: ['Window graphics for 3 shop fronts', 'Outdoor PVC banners', 'Roll-up stands for the front desks', 'Floor graphics'],
        results: [{ value: '3', label: 'Branches in one weekend' }, { value: '48 m²', label: 'Window graphics' }, { value: '+40%', label: 'Walk-ins in month one' }],
        quote: 'You can spot our gyms from the end of the street now. Install was done before we opened.',
        quoteBy: 'Marketing, Atlas Fitness',
        image: '/home/stock/banner1.jpg',
        gallery: [{ image: '/home/stock/press3.jpg', caption: 'Banners on our large-format press' }, { image: '/home/stock/shop1.jpg', caption: 'Shop-front graphics on opening day' }, { image: '/home/stock/poster1.jpg', caption: 'Posters for the launch week' }] }],
      ['Acrylic Signage', 'Signs', '#FC622A', '#FDF8F5', 'tri', '#A6E091', '#121414', 'circle', {
        client: 'Northline Studio', industry: 'Corporate', year: '2025',
        summary: 'A reception sign and wayfinding in frosted acrylic for a design studio’s new office.',
        challenge: 'Northline wanted their new office to feel finished from the first visit, with signs that matched the interior, not stickers on walls.',
        deliverables: ['Frosted acrylic reception sign', 'Room and floor signs', 'Stand-off fixings', 'On-site install'],
        results: [{ value: '1.8 m', label: 'Reception sign' }, { value: '14', label: 'Wayfinding signs' }, { value: '1 day', label: 'Install' }],
        quote: 'Clients comment on the sign before they say hello.',
        quoteBy: 'Director, Northline Studio',
        image: '/home/stock/sign1.jpg',
        gallery: [{ image: '/home/stock/shop2.jpg', caption: 'Window graphics at the entrance' }, { image: '/home/stock/press2.jpg', caption: 'Choosing the finish and colours' }, { image: '/home/stock/note1.jpg', caption: 'Matching stationery for the front desk' }] }],
    ].map(([name, category, bg, fg, shape, hoverBg, hoverFg, hoverShape, cs]) => ({
      name, category, bg, fg, shape, hoverBg, hoverFg, hoverShape, image: '', slug: '', process: [], gallery: [], ...cs,
    })),
  },
  testimonials: {
    hidden: false,
    kicker: 'Testimonials',
    title: 'Hear it from *our customers*',
    hint: 'Hover to pause · tap a reel to play · drag to scroll',
    items: [
      { name: 'Anna M.', role: 'Café owner', quote: 'The colours matched our brand perfectly, first time.', bg: '#FF5400', fg: '#F9E2E1', shape: 'star', seconds: '14', video: '', poster: '' },
      { name: 'Karim B.', role: 'Marketing lead', quote: 'Cards, boxes and banners from one team saved us weeks.', bg: '#BCA8D1', fg: '#121414', shape: 'arch', seconds: '18', video: '', poster: '' },
      { name: 'Sofia L.', role: 'Boutique founder', quote: 'Our packaging finally feels as premium as our product.', bg: '#A6E091', fg: '#121414', shape: 'circle', seconds: '22', video: '', poster: '' },
      { name: 'Marc D.', role: 'Event manager', quote: 'Delivered two days early, and every piece was flawless.', bg: '#CCEA2C', fg: '#121414', shape: 'squircle', seconds: '16', video: '', poster: '' },
      { name: 'Lina R.', role: 'Operations manager', quote: 'Reordering our labels now takes two minutes.', bg: '#FC622A', fg: '#FDF8F5', shape: 'plus', seconds: '12', video: '', poster: '' },
      { name: 'Omar T.', role: 'Brand designer', quote: 'Their proofing caught things we had completely missed.', bg: '#F9E2E1', fg: '#FF5400', shape: 'tri', seconds: '20', video: '', poster: '' },
    ],
  },
  team: {
    hidden: false,
    kicker: 'The team',
    title: 'Meet the people\nbehind the work.',
    intro: 'One team, one print floor. The people who answer your calls and check every proof.',
    note: 'The team · 2026',
    members: [
      { name: 'Muhammad Sohaib', role: 'Co-Founder & Director', bio: 'Leads the studio and production floor. Your first call for large orders, packaging and anything custom.', phone: '+92 302 4221130', email: 'sohaib@dotwrap.com', photo: '', color: '#CFC3EA' },
      { name: 'Rafaqat Ali', role: 'Co-Founder & Director', bio: 'Looks after clients and delivery. He makes sure every proof is right and every job ships on time.', phone: '+92 321 4424802', email: 'rafaqat.ali@dotwrap.com', photo: '', color: '#F6D9C9' },
      { name: 'Hafiz Nouman', role: 'Team Member', bio: 'Part of the dotwrap team, helping bring every job from file to finished print.', phone: '', email: '', photo: '', color: '#CDE8D2' },
      { name: 'Ahmed Mobin', role: 'Team Member', bio: 'Part of the dotwrap team, making sure every order is checked, packed and shipped right.', phone: '', email: '', photo: '', color: '#FBE3A6' },
    ],
  },
  faq: {
    hidden: false,
    kicker: 'Frequently asked questions',
    title: 'Things you might ask',
    items: [
      ['What file formats do you accept?', 'PDF is best, ideally with fonts embedded or outlined. We also accept AI, PSD, INDD and high-resolution PNG or JPG. Not sure? Send what you have and we’ll check it for free.'],
      ['Do you offer design help?', 'Yes. If you don’t have artwork ready, our designers can build it from your brief, logo and brand colours, or tidy up a file you already have.'],
      ['What is bleed, and do I need it?', 'Bleed is a small extra margin of artwork beyond the trim line, so colour runs cleanly to the edge after cutting. We recommend 3 mm on every side and we’ll flag it if it’s missing.'],
      ['How long does printing take?', 'Most standard jobs ship within two to four working days after proof approval. Large format and custom packaging can take a little longer, and rush options are available on many products.'],
      ['Is there a minimum order quantity?', 'Many products start from a single piece, such as banners and signs. Cards, flyers and stickers have small minimums, and the price per piece drops as quantities go up.'],
      ['Can I see a proof before you print?', 'Always. You’ll get a digital proof to approve, and a physical sample is available for bigger jobs or colour-critical work.'],
      ['Do you ship worldwide?', 'Yes. We ship to most countries with tracked delivery, and we can split larger orders across several addresses.'],
      ['Can you match my brand colours?', 'We work from Pantone references and CMYK values, and calibrate our presses regularly. For critical colours, ask for a printed swatch first.'],
    ].map(([q, a]) => ({ q, a })),
  },
  news: {
    hidden: false,
    kicker: 'News',
    title: 'Print tips *from the press floor*',
    link: 'View all articles',
    count: '6',
  },
  quote: {
    kicker: 'Free quote · reply in 24 h',
    title: 'Ready to *print it?*',
    points: ['Low minimum orders, from 50 pieces', 'Free proof before anything goes to press', 'Worldwide shipping, on time or we reprint'],
    namePlaceholder: 'Your name',
    emailPlaceholder: 'Your email',
    messagePlaceholder: 'What do you need printed? Quantity, size, deadline…',
    button: 'Get my quote',
    trust: 'No spam. A real person replies with a price and a proof date.',
    done: 'Thanks! We’ll reply with a price within 24 hours.',
  },
  footer: {
    caption: '*dotwrap* prints everything, on time, from a low minimum order.',
    servicesLabel: 'Services',
    aboutLabel: 'About',
    about: [
      { label: 'About us', href: '#team' },
      { label: 'Our presses', href: '#expertises' },
      { label: 'Join us', href: '#team' },
      { label: 'Work', href: '#realisations' },
      { label: 'Journal', href: '/blog' },
      { label: 'File setup guide', href: '/blog/print-ready-file-checklist' },
    ],
    locationsLabel: 'Locations',
    contactLabel: 'Get in touch',
    contact: [
      { label: '+00 000 000 000', href: '#' },
      { label: 'Get a quote', href: '#quote' },
      { label: 'LinkedIn', href: '#' },
      { label: 'Instagram', href: '#' },
    ],
    copyright: '© 2026 dotwrap.',
    bottomLink: { label: 'Worldwide shipping', href: '#faq' },
    legal: [
      { label: 'Legal notice', href: '#' },
      { label: 'Privacy policy', href: '#' },
      { label: 'Terms of sale', href: '#' },
      { label: 'Cookie settings', href: '#' },
    ],
  },
};

/** The usual four steps of a job, used when a project has no steps of its own. */
export function defaultProcess(name, category) {
  const what = String(category || name || 'the job').toLowerCase();
  return [
    { title: 'Brief', text: `We started with a call: who the ${what} were for, where they would be used, the quantities and the deadline.`, image: '' },
    { title: 'Design & proof', text: 'Our designers built the artwork from the brand guidelines, then sent a digital proof and printed samples of the stocks and finishes to choose from.', image: '' },
    { title: 'Print & finish', text: 'Printed on our own presses, colour-checked against the approved proof, then finished and quality-checked by hand.', image: '' },
    { title: 'Delivery', text: 'Packed, shipped and delivered on the agreed date, with the files kept on record for quick reorders.', image: '' },
  ];
}

/** Selected-works projects that have a name, each with a unique URL slug for /work/[slug]. */
export const worksWithSlugs = (items) => withSlugs(items);

/** Category cards that have a name, each with a unique URL slug for /categories/[slug]. */
export const categoriesWithSlugs = (items) => withSlugs(items);

function withSlugs(items) {
  const seen = new Set();
  return (Array.isArray(items) ? items : [])
    .filter((it) => String(it?.name || '').trim())
    .map((it) => {
      const base = slugify(String(it.slug || '').trim() || it.name) || 'category';
      let slug = base;
      for (let n = 2; seen.has(slug); n++) slug = `${base}-${n}`;
      seen.add(slug);
      return { ...it, slug };
    });
}

/** Saved content on top of the defaults, one section at a time (a saved section replaces that section's fields). */
export function mergeHome(saved) {
  const out = {};
  for (const [k, def] of Object.entries(HOME_DEFAULTS)) {
    const s = saved && typeof saved[k] === 'object' && saved[k] ? saved[k] : {};
    out[k] = { ...def, ...s };
  }
  // Sample photos: a saved item with no photo shows the photo of the default item with the same name,
  // until you upload your own in /admin.
  const D = HOME_DEFAULTS;
  out.categories = { ...out.categories, items: fillPhotos(out.categories.items, D.categories.items) };
  out.showcase = { ...out.showcase, slides: fillPhotos(out.showcase.slides, D.showcase.slides, 'tag') };
  out.selected = { ...out.selected, items: fillPhotos(out.selected.items, D.selected.items) };
  out.work = { ...out.work, cards: fillPhotos(out.work.cards, D.work.cards, 'client') };
  if (Array.isArray(out.services.items))
    out.services = {
      ...out.services,
      items: out.services.items.map((sv) => {
        const d = D.services.items.find((x) => same(x.title, sv?.title));
        return d && sv && Array.isArray(sv.projects) ? { ...sv, projects: fillPhotos(sv.projects, d.projects) } : sv;
      }),
    };
  return out;
}

const same = (a, b) => String(a ?? '').trim().toLowerCase() === String(b ?? '').trim().toLowerCase();
const has = (v) => String(v ?? '').trim() !== '';

function fillPhotos(items, defaults, key = 'name') {
  if (!Array.isArray(items)) return items;
  return items.map((it) => {
    const d = it && typeof it === 'object' && defaults.find((x) => same(x[key], it[key]));
    if (!d) return it;
    const out = { ...it };
    if (!has(it.image) && d.image) {
      out.image = d.image;
      if (!has(it.alt) && d.alt) out.alt = d.alt;
      if (!has(it.position) && d.position) out.position = d.position;
    }
    if (d.gallery?.length && !(Array.isArray(it.gallery) && it.gallery.some((g) => has(g?.image)))) out.gallery = d.gallery;
    return out;
  });
}

// ---------------- admin form description ----------------
// Field types: text, textarea, number, checkbox, color (hex), palette (named brand colour), shape, select, image, video, lines (one per line), list, group
const hide = { k: 'hidden', type: 'checkbox', label: 'Hide this section on the homepage' };
const link = (label = 'Link') => [
  { k: 'label', label },
  { k: 'href', label: 'Goes to (URL, /page or #section)' },
];
const menuItem = [
  { k: 'title', label: 'Title' },
  { k: 'text', label: 'Subtitle' },
  { k: 'color', label: 'Dot colour', type: 'palette' },
  { k: 'href', label: 'Goes to (URL, /page or #section)' },
];

export const HOME_SECTIONS = [
  {
    key: 'hero',
    label: 'Hero (top of the page)',
    fields: [
      { k: 'lead', label: 'Small line above the big title' },
      { k: 'word1', label: 'Big title: word 1', half: true },
      { k: 'word2', label: 'Big title: word 2', half: true },
      { k: 'word3', label: 'Big title: word 3 (second line)', half: true },
      { k: 'screenReader', label: 'Title for screen readers & Google', half: true },
      { k: 'manifesto', label: 'Sentence that appears on scroll (wrap words in *stars* to highlight them)', type: 'textarea' },
      {
        k: 'clocks',
        label: 'Clocks (city + time zone, e.g. Asia/Karachi)',
        type: 'list',
        item: 'Clock',
        fields: [
          { k: 'city', label: 'City', half: true },
          { k: 'tz', label: 'Time zone', half: true },
        ],
      },
      {
        k: 'reel',
        label: 'Showreel card: video clips, played one after another (behind the scenes: your office, presses, packing). Short muted MP4s, 3–6 seconds each, under 3 MB',
        type: 'list',
        item: 'Clip',
        fields: [{ k: 'video', label: 'Video', type: 'video' }],
      },
    ],
  },
  {
    key: 'clients',
    label: 'Client logos',
    fields: [
      hide,
      {
        k: 'logos',
        label: 'Logos (scrolling strip)',
        type: 'list',
        item: 'Logo',
        fields: [
          { k: 'name', label: 'Client name' },
          { k: 'image', label: 'Logo image (SVG or PNG, leave empty to show the name)', type: 'image' },
        ],
      },
    ],
  },
  {
    key: 'categories',
    label: 'Categories',
    fields: [
      hide,
      { k: 'kicker', label: 'Small label', half: true },
      { k: 'title', label: 'Title', half: true },
      { k: 'intro', label: 'Intro', type: 'textarea' },
      { k: 'button', label: 'Button text', half: true },
      { k: 'buttonHref', label: 'Button goes to (/categories = the all-categories page)', half: true },
      { k: 'pageKicker', label: 'Categories page: small label', half: true },
      { k: 'pageTitle', label: 'Categories page: title (*stars* = handwritten style)', half: true },
      { k: 'pageIntro', label: 'Categories page: intro', type: 'textarea' },
      {
        k: 'items',
        label: 'Category cards (shown on the homepage and on /categories)',
        type: 'list',
        item: 'Category',
        fields: [
          { k: 'name', label: 'Name', half: true },
          { k: 'count', label: 'Small text (e.g. 24 products)', half: true },
          { k: 'label', label: 'Top-right label', half: true },
          { k: 'href', label: 'Goes to (empty = its detail page)', half: true },
          { k: 'bg', label: 'Card colour', type: 'color', half: true },
          { k: 'fg', label: 'Text colour', type: 'color', half: true },
          { k: 'image', label: 'Photo', type: 'image' },
          { k: 'alt', label: 'Photo description (for Google & screen readers)', half: true },
          { k: 'position', label: 'Photo focus (e.g. 50% 40%)', half: true },
          { k: 'art', label: 'Illustration when there is no photo', type: 'select', options: ['', ...CATEGORY_ARTS] },
          { k: 'slug', label: 'Detail page address: /categories/… (empty = made from the name)' },
          { k: 'intro', label: 'Detail page: short line under the title', type: 'textarea' },
          { k: 'description', label: 'Detail page: about this category (empty line = new paragraph)', type: 'textarea' },
          { k: 'highlights', label: 'Detail page: highlights (one per line)', type: 'lines' },
          {
            k: 'projects',
            label: 'Detail page: projects we did for clients',
            type: 'list',
            item: 'Project',
            fields: [
              { k: 'title', label: 'Project title', half: true },
              { k: 'client', label: 'Client', half: true },
              { k: 'text', label: 'What we did', type: 'textarea' },
              { k: 'image', label: 'Photo', type: 'image' },
              { k: 'bg', label: 'Tile colour when there is no photo', type: 'color', half: true },
            ],
          },
        ],
      },
    ],
  },
  {
    key: 'showcase',
    label: 'Showcase strip (sliding tiles)',
    fields: [
      hide,
      {
        k: 'slides',
        label: 'Tiles',
        type: 'list',
        item: 'Tile',
        fields: [
          { k: 'tag', label: 'Label' },
          { k: 'bg', label: 'Background', type: 'color', half: true },
          { k: 'fg', label: 'Shape colour', type: 'color', half: true },
          { k: 'shape', label: 'Shape', type: 'shape', half: true },
          { k: 'image', label: 'Photo (replaces the shape)', type: 'image' },
        ],
      },
    ],
  },
  {
    key: 'services',
    label: 'Services',
    fields: [
      hide,
      { k: 'kicker', label: 'Small label', half: true },
      { k: 'button', label: 'Button text', half: true },
      { k: 'title', label: 'Title (*stars* = handwritten style)' },
      {
        k: 'items',
        label: 'Services (also used in the top menu and footer)',
        type: 'list',
        item: 'Service',
        fields: [
          { k: 'title', label: 'Service name', half: true },
          { k: 'tagline', label: 'Tagline / link text', half: true },
          { k: 'color', label: 'Colour', type: 'palette', half: true },
          { k: 'icon', label: 'Icon', type: 'select', options: SERVICE_ICONS, half: true },
          { k: 'text', label: 'Description', type: 'textarea' },
          { k: 'deliverables', label: 'What we deliver (one per line)', type: 'lines' },
          {
            k: 'projects',
            label: 'Example projects (card slider)',
            type: 'list',
            item: 'Project',
            fields: [
              { k: 'name', label: 'Project name', half: true },
              { k: 'label', label: 'Small label', half: true },
              { k: 'bg', label: 'Background', type: 'color', half: true },
              { k: 'fg', label: 'Shape colour', type: 'color', half: true },
              { k: 'shape', label: 'Shape', type: 'shape', half: true },
              { k: 'image', label: 'Photo (replaces the shape)', type: 'image' },
            ],
          },
        ],
      },
    ],
  },
  {
    key: 'work',
    label: 'Work (case studies)',
    fields: [
      hide,
      { k: 'kicker', label: 'Small label', half: true },
      { k: 'link', label: 'Link text', half: true },
      { k: 'title', label: 'Title (*stars* = handwritten style)' },
      { k: 'intro', label: 'Intro', type: 'textarea' },
      { k: 'end', label: 'Text on the last card', half: true },
      {
        k: 'cards',
        label: 'Cards',
        type: 'list',
        item: 'Card',
        fields: [
          { k: 'type', label: 'Card type', type: 'select', options: ['job', 'stat'], labels: { job: 'Job (picture + title)', stat: 'Big number' }, half: true },
          { k: 'client', label: 'Client', half: true },
          { k: 'place', label: 'Industry tag', half: true },
          { k: 'service', label: 'Service (job cards)', type: 'service', half: true, when: { type: 'job' } },
          { k: 'title', label: 'Job title', type: 'textarea', when: { type: 'job' } },
          { k: 'bg', label: 'Background', type: 'color', half: true, when: { type: 'job' } },
          { k: 'fg', label: 'Shape colour', type: 'color', half: true, when: { type: 'job' } },
          { k: 'shape', label: 'Shape', type: 'shape', half: true, when: { type: 'job' } },
          { k: 'image', label: 'Photo (replaces the shape)', type: 'image', when: { type: 'job' } },
          { k: 'channel', label: 'Tag (e.g. Packaging)', half: true, when: { type: 'stat' } },
          { k: 'prefix', label: 'Before the number (e.g. ×, +, $)', half: true, when: { type: 'stat' } },
          { k: 'number', label: 'Number', type: 'number', half: true, when: { type: 'stat' } },
          { k: 'decimals', label: 'Decimals shown', type: 'number', half: true, when: { type: 'stat' } },
          { k: 'unit', label: 'Under the number', half: true, when: { type: 'stat' } },
          { k: 'text', label: 'Text', type: 'textarea', when: { type: 'stat' } },
        ],
      },
    ],
  },
  {
    key: 'selected',
    label: 'Selected works',
    fields: [
      hide,
      { k: 'kicker', label: 'Small label', half: true },
      { k: 'title', label: 'Title', half: true },
      {
        k: 'items',
        label: 'Projects (each one gets a case-study page at /work/…)',
        type: 'list',
        item: 'Project',
        fields: [
          { k: 'name', label: 'Name', half: true },
          { k: 'category', label: 'Category', half: true },
          { k: 'client', label: 'Client', half: true },
          { k: 'industry', label: 'Industry', half: true },
          { k: 'year', label: 'Year', half: true },
          { k: 'slug', label: 'Page address: /work/… (empty = made from the name)', half: true },
          { k: 'summary', label: 'Case study: one-line summary', type: 'textarea' },
          { k: 'challenge', label: 'Case study: the brief / what the client needed', type: 'textarea' },
          { k: 'deliverables', label: 'Case study: what we made (one per line)', type: 'lines' },
          {
            k: 'process',
            label: 'Case study: start to finish (steps)',
            type: 'list',
            item: 'Step',
            fields: [
              { k: 'title', label: 'Step title' },
              { k: 'text', label: 'What happened', type: 'textarea' },
              { k: 'image', label: 'Photo (optional)', type: 'image' },
            ],
          },
          {
            k: 'gallery',
            label: 'Case study: photos',
            type: 'list',
            item: 'Photo',
            fields: [
              { k: 'image', label: 'Photo', type: 'image' },
              { k: 'caption', label: 'Caption' },
            ],
          },
          {
            k: 'results',
            label: 'Case study: results (big numbers)',
            type: 'list',
            item: 'Result',
            fields: [
              { k: 'value', label: 'Number (e.g. 2,000 or +40%)', half: true },
              { k: 'label', label: 'Label', half: true },
            ],
          },
          { k: 'quote', label: 'Case study: client quote', type: 'textarea' },
          { k: 'quoteBy', label: 'Quote by (name, role)' },
          { k: 'bg', label: 'Background', type: 'color', half: true },
          { k: 'fg', label: 'Shape colour', type: 'color', half: true },
          { k: 'shape', label: 'Shape', type: 'shape', half: true },
          { k: 'hoverBg', label: 'Hover: background', type: 'color', half: true },
          { k: 'hoverFg', label: 'Hover: shape colour', type: 'color', half: true },
          { k: 'hoverShape', label: 'Hover: shape', type: 'shape', half: true },
          { k: 'image', label: 'Cover photo (card + top of the case study)', type: 'image' },
        ],
      },
      { k: 'outro', label: 'Closing text (one line per line)', type: 'lines' },
      { k: 'pills', label: 'Little stickers (up to 3, one per line)', type: 'lines' },
      { k: 'button', label: 'Button text', half: true },
      { k: 'buttonHref', label: 'Button goes to (/work = all projects page)', half: true },
      { k: 'pageKicker', label: 'Work page: small label', half: true },
      { k: 'pageTitle', label: 'Work page: title (*stars* = handwritten style)', half: true },
      { k: 'pageIntro', label: 'Work page: intro', type: 'textarea' },
    ],
  },
  {
    key: 'testimonials',
    label: 'Testimonials',
    fields: [
      hide,
      { k: 'kicker', label: 'Small label', half: true },
      { k: 'title', label: 'Title (*stars* = highlighted)', half: true },
      { k: 'hint', label: 'Hint under the title' },
      {
        k: 'items',
        label: 'Reels',
        type: 'list',
        item: 'Testimonial',
        fields: [
          { k: 'name', label: 'Name', half: true },
          { k: 'role', label: 'Role', half: true },
          { k: 'quote', label: 'Quote', type: 'textarea' },
          { k: 'bg', label: 'Background', type: 'color', half: true },
          { k: 'fg', label: 'Shape colour', type: 'color', half: true },
          { k: 'shape', label: 'Shape', type: 'shape', half: true },
          { k: 'seconds', label: 'Length shown (seconds)', type: 'number', half: true },
          { k: 'video', label: 'Video (vertical MP4, optional)', type: 'video' },
          { k: 'poster', label: 'Video cover image (optional)', type: 'image' },
        ],
      },
    ],
  },
  {
    key: 'team',
    label: 'Team',
    fields: [
      hide,
      { k: 'kicker', label: 'Small label', half: true },
      { k: 'note', label: 'Small note', half: true },
      { k: 'title', label: 'Title (2 lines)', type: 'textarea' },
      { k: 'intro', label: 'Intro', type: 'textarea' },
      {
        k: 'members',
        label: 'People',
        type: 'list',
        item: 'Person',
        fields: [
          { k: 'name', label: 'Name', half: true },
          { k: 'role', label: 'Role', half: true },
          { k: 'bio', label: 'Bio (back of the card)', type: 'textarea' },
          { k: 'phone', label: 'Phone', half: true },
          { k: 'email', label: 'Email', half: true },
          { k: 'color', label: 'Card colour', type: 'color', half: true },
          { k: 'photo', label: 'Photo (leave empty for the illustration)', type: 'image' },
        ],
      },
    ],
  },
  {
    key: 'faq',
    label: 'FAQ',
    fields: [
      hide,
      { k: 'kicker', label: 'Small label', half: true },
      { k: 'title', label: 'Title', half: true },
      {
        k: 'items',
        label: 'Questions',
        type: 'list',
        item: 'Question',
        fields: [
          { k: 'q', label: 'Question' },
          { k: 'a', label: 'Answer', type: 'textarea' },
        ],
      },
    ],
  },
  {
    key: 'news',
    label: 'Blog section (latest posts)',
    note: 'The cards are your latest published blog posts: edit them in the "Blog posts" tab.',
    fields: [
      hide,
      { k: 'kicker', label: 'Small label', half: true },
      { k: 'count', label: 'How many posts to show', type: 'number', half: true },
      { k: 'title', label: 'Title (*stars* = highlighted)' },
      { k: 'link', label: '"View all" link text' },
    ],
  },
  {
    key: 'quote',
    label: 'Quote form',
    fields: [
      { k: 'kicker', label: 'Small label', half: true },
      { k: 'title', label: 'Title (*stars* = highlighted)', half: true },
      { k: 'points', label: 'Bullet points (one per line)', type: 'lines' },
      { k: 'namePlaceholder', label: 'Name field hint', half: true },
      { k: 'emailPlaceholder', label: 'Email field hint', half: true },
      { k: 'messagePlaceholder', label: 'Message field hint' },
      { k: 'button', label: 'Button text', half: true },
      { k: 'trust', label: 'Small text under the button', half: true },
      { k: 'done', label: 'Message after sending' },
    ],
  },
  {
    key: 'nav',
    label: 'Top menu',
    note: 'Products lists your categories (first 6), Services your services and Work your first 3 case studies, automatically. Resources and About are the lists below. The same menu shows on every page.',
    fields: [
      { k: 'cta', label: 'Button text' },
      { k: 'productsLabel', label: 'Products: menu name', half: true },
      { k: 'productsLead', label: 'Products: submenu heading', half: true },
      { k: 'productsAll', label: 'Products: "all" link text', half: true },
      { k: 'servicesLabel', label: 'Services: menu name', half: true },
      { k: 'servicesLead', label: 'Services: submenu heading', half: true },
      { k: 'workLabel', label: 'Work: menu name', half: true },
      { k: 'workLead', label: 'Work: submenu heading', half: true },
      { k: 'workAll', label: 'Work: "all" link text', half: true },
      { k: 'resourcesLabel', label: 'Resources: menu name', half: true },
      { k: 'resourcesLead', label: 'Resources: submenu heading', half: true },
      { k: 'resources', label: 'Resources submenu', type: 'list', item: 'Link', fields: menuItem },
      { k: 'aboutLabel', label: 'About: menu name', half: true },
      { k: 'aboutLead', label: 'About: submenu heading', half: true },
      { k: 'about', label: 'About submenu', type: 'list', item: 'Link', fields: menuItem },
    ],
  },
  {
    key: 'footer',
    label: 'Footer',
    note: 'The Services and Locations columns come from your services and hero clocks.',
    fields: [
      { k: 'caption', label: 'Caption (*stars* = bold)' },
      { k: 'servicesLabel', label: 'Column 1 heading', half: true },
      { k: 'aboutLabel', label: 'Column 2 heading', half: true },
      { k: 'locationsLabel', label: 'Column 3 heading', half: true },
      { k: 'contactLabel', label: 'Column 4 heading', half: true },
      { k: 'about', label: 'Column 2 links', type: 'list', item: 'Link', fields: link() },
      { k: 'contact', label: 'Column 4 links (phone, socials…)', type: 'list', item: 'Link', fields: link() },
      { k: 'copyright', label: 'Copyright', half: true },
      { k: 'bottomLink', label: 'Bottom link', type: 'group', fields: link('Text') },
      { k: 'legal', label: 'Legal links', type: 'list', item: 'Link', fields: link() },
    ],
  },
  {
    key: 'seo',
    label: 'SEO (Google & link previews)',
    fields: [
      { k: 'title', label: 'Page title' },
      { k: 'description', label: 'Description', type: 'textarea' },
    ],
  },
];
