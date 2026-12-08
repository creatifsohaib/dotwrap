// Starter posts. Used when Supabase isn't connected yet, and pushed to Supabase by `npm run seed`.
// After seeding, write and edit posts in Supabase → Table Editor → posts (content is Markdown).

export const SEED_POSTS = [
  {
    slug: 'packaging-that-sells-on-the-shelf',
    title: 'Packaging that sells on the shelf: 7 print choices that move product',
    excerpt:
      'Shoppers decide in about three seconds. These are the finishes, stocks and layouts that win those seconds without blowing the budget.',
    category: 'packaging',
    author_name: 'Sara Malik',
    author_role: 'Packaging lead',
    cover_bg: 'citron',
    cover_shape: 'squircle',
    cta_variant: 'samples',
    featured: true,
    published: true,
    published_at: '2026-11-28T09:00:00Z',
    content: `Your box has one job before anything else: get picked up. Once it's in a hand, the odds of it reaching the till go up sharply. Here is what we see working on the press floor, job after job.

## 1. Pick one hero, not five

A shelf is noisy. The packs that sell have **one** thing the eye lands on first: the product name, a bold colour block or a single photo. Everything else is supporting cast.

- One focal point on the front face
- Brand mark in the same spot across the whole range
- Claims ("vegan", "refillable") grouped together, not scattered

## 2. Spend on touch, save on ink

Soft-touch lamination or an uncoated textured stock makes people *hold* the pack longer. That costs less than adding a fifth colour, and it does more.

## 3. Use spot gloss to guide the eye

A spot UV or gloss varnish on the logo or product name catches the shop lights as people walk by. Use it on one element only, or it stops working.

## 4. Make the colour consistent across runs

Nothing kills trust faster than a range where every reprint is a slightly different orange. Ask for a **Pantone match** and a press proof on your first run, then keep that proof as the reference.

## 5. Size the box to the product

Air inside the box costs you twice: more board and more shipping. A snug fit also feels more premium when it's opened.

## 6. Design the side panels

Products often sit side-on. Put the product name on at least one side panel so it still reads when it's turned.

## 7. Test with a short run first

Digital print lets you order 50 to 250 boxes before committing to thousands. Put them in front of real customers, then scale what works.

> **Quick win:** order a sample pack and compare three stocks side by side under shop lighting before you sign off the artwork.`,
  },
  {
    slug: 'print-ready-file-checklist',
    title: 'The print-ready file checklist: stop paying for reprints',
    excerpt:
      'Bleed, resolution, colour mode, fonts. The 12 checks our pre-press team runs on every file, and how to do them yourself in five minutes.',
    category: 'guides',
    author_name: 'Omar Rauf',
    author_role: 'Pre-press',
    cover_bg: 'rose',
    cover_shape: 'plus',
    cta_variant: 'checklist',
    featured: false,
    published: true,
    published_at: '2026-11-20T09:00:00Z',
    content: `Most reprints aren't the printer's fault or the designer's: they come from a file that looked fine on screen. Run these checks before you send anything.

## Bleed and safe area

Add **3 mm bleed** on every edge where colour or images touch the trim. Keep text and logos at least **4 mm inside** the trim line. Cutting machines move a fraction of a millimetre; bleed hides that.

## Resolution

Photos should be **300 dpi at the size they print**. A 72 dpi web image scaled up will look soft or pixelated, however good it looks on your monitor.

## Colour mode

- Use **CMYK** for anything printed in full colour
- Use **Pantone** spot colours only when we've agreed a spot-colour job
- Rich black (C40 M30 Y30 K100) for large black areas, plain K100 for small text

## Fonts and lines

Outline or embed all fonts. Keep lines at **0.25 pt or thicker**; hairlines can disappear on press.

## Export settings

Export a **PDF/X-4** with crop marks and bleed included. One PDF per job, pages in order, no spreads unless we ask for them.

## The final five-second check

Print it at 100% on your office printer. Hold it at arm's length. Typos and tiny text jump out on paper in a way they never do on a screen.`,
  },
  {
    slug: 'trade-show-signage-that-gets-visitors',
    title: 'Trade show signage that pulls people into your stand',
    excerpt:
      'Visitors walk past at 1.5 metres a second. Here is how to size, word and place your banners so they stop.',
    category: 'signage',
    author_name: 'Leo Fernandes',
    author_role: 'Large format',
    cover_bg: 'papaye',
    cover_shape: 'tri',
    cta_variant: 'quote',
    featured: false,
    published: true,
    published_at: '2026-11-12T09:00:00Z',
    content: `A stand has a few seconds to make someone slow down. Big, clear and high wins every time.

## Put the message above head height

The top 50 cm of your backwall is the only part visible across a busy hall. Your name and **one line saying what you do** go there.

## Seven words or fewer

If a visitor can't read the headline in the time it takes to walk past, it's too long. Save the detail for the brochure.

## Contrast beats colour

Dark text on light, or light on dark. Mid-grey on mid-blue disappears under hall lighting.

## Choose the right material

- **Fabric tension frames**: crease-free, light to ship, reusable
- **Roller banners**: cheap and quick, good for secondary messages
- **Foamex boards**: rigid, great for counters and wayfinding

## Plan the floor too

A printed floor graphic at the edge of your stand quietly says "come in". It's one of the cheapest upgrades we print.

## Order early, proof everything

Large format jobs need a proof sign-off. Build in at least **five working days** before the show so there's time to fix anything.`,
  },
  {
    slug: 'business-cards-people-keep',
    title: 'Business cards people actually keep',
    excerpt:
      'Most cards end up in the bin within a week. A heavier stock, one bold side and a reason to keep it change that.',
    category: 'commercial',
    author_name: 'Sara Malik',
    author_role: 'Packaging lead',
    cover_bg: 'lavande',
    cover_shape: 'circle',
    cta_variant: 'samples',
    featured: false,
    published: true,
    published_at: '2026-11-04T09:00:00Z',
    content: `A business card is the cheapest piece of brand you'll ever print, and the one people touch most.

## Weight matters more than you think

Go for **400 gsm or more**. A thin card feels like a flyer; a thick one feels like a decision.

## One side for the brand, one for the details

Let the front breathe: logo, colour, maybe one line. Put name, role and contact on the back.

## Finishes worth paying for

- **Soft-touch laminate**: velvety, memorable
- **Edge painting**: a coloured edge people notice when cards are stacked
- **Foil**: one element only, usually the logo

## Give it a reason to stay

A QR code to your booking page, a discount, or a useful reference (sizes, a mini price list) turns the card into something people keep in their wallet.

## Order in batches

Print 250 to start. You'll want to tweak the design once you've handed out the first few dozen.`,
  },
  {
    slug: 'branded-merch-that-gets-used',
    title: 'Branded merch that gets used, not binned',
    excerpt:
      'The best promo items earn a place on a desk for years. How to pick products, decoration and quantities that pay back.',
    category: 'promo',
    author_name: 'Leo Fernandes',
    author_role: 'Large format',
    cover_bg: 'vert',
    cover_shape: 'arch',
    cta_variant: 'quote',
    featured: false,
    published: true,
    published_at: '2026-10-27T09:00:00Z',
    content: `Merch only works if someone uses it. Every day it sits on a desk is a free impression.

## Pick useful over clever

Tote bags, good pens, notebooks and water bottles get used. Novelty items get a laugh and then a bin.

## Make the logo small

Big logos make people embarrassed to use the item in public. A small, well-placed mark looks like a brand they *chose*.

## Match the decoration to the product

- **Screen print**: bold flat colours on fabric
- **Embroidery**: premium feel on caps and workwear
- **Laser engraving**: permanent, perfect for metal and wood

## Order for the event, plus 20%

You'll always meet someone after the event who should have got one.`,
  },
  {
    slug: 'digital-vs-offset-printing',
    title: 'Digital vs offset printing: which one saves you money?',
    excerpt:
      'The crossover point is usually lower than people think. A plain-English guide to picking the right press for your run.',
    category: 'guides',
    author_name: 'Omar Rauf',
    author_role: 'Pre-press',
    cover_bg: 'noir',
    cover_shape: 'star',
    cta_variant: 'quote',
    featured: false,
    published: true,
    published_at: '2026-10-18T09:00:00Z',
    content: `Both presses produce great work. The difference is in how the cost behaves as your quantity goes up.

## How digital pricing works

Digital has almost **no setup cost**, so the price per piece stays roughly flat. Perfect for short runs, personalised print and fast turnarounds.

## How offset pricing works

Offset needs plates and make-ready, so the **first copy is expensive** and every copy after it is cheap. The bigger the run, the better it gets.

## Where the lines cross

For flyers and leaflets, the crossover is usually somewhere between **500 and 2,000 copies**, depending on size and stock. Ask for both prices; we quote them side by side.

## When to choose digital anyway

- You need it in 24 to 48 hours
- Every piece is different (names, codes, versions)
- You're testing a design before a big run

## When offset wins

- Long runs of the same artwork
- Exact Pantone colours
- Special stocks digital presses can't feed`,
  },
];
