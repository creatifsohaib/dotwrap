# dotwrap — Journal (CRO blog)

Next.js (React) site: the dotwrap homepage plus a conversion-focused blog, with posts and leads in Supabase, deployed on Vercel.

## What's in it

| Route | What it is |
| --- | --- |
| `/` | Homepage: `home/index.html` served by `app/route.js`. The News carousel shows the 6 latest blog posts, product and service links open the quote form pre-filled, and the quote form saves to `leads` |
| `/blog` | Listing: hero with newsletter signup, category chips, featured post, cards, sample-pack CTA band |
| `/blog/category/[cat]` | Same listing filtered by category (SEO-friendly URLs) |
| `/blog/[slug]` | Article: reading-progress bar, table of contents, sticky sidebar CTA, mid-article offer, end-of-article offer, slide-in offer at 55%, sticky mobile CTA, share buttons, related posts |
| `/admin` | Login for editors. **Blog posts** tab: write, save as draft, publish and edit posts. **Home page** tab (site admins): edit everything on the homepage (see "Editing the homepage" below) |
| `/api/lead` | Saves every form submission to the `leads` table |
| `/sitemap.xml`, `/robots.txt`, `/blog/rss.xml` | SEO |

**Conversion bits (CRO):** every post picks one offer in `cta_variant` (`quote`, `samples` or `checklist`), and all of that post's CTAs push that offer.
Every lead is saved with a `source` (e.g. `post-mid:packaging-that-sells-on-the-shelf`, `blog-hero`, `footer-quote`), so you can see which CTA converts:

```sql
select * from lead_stats;
```

## Run locally

Needs Node.js 20.6+ (`brew install node`).

```bash
npm install
npm run dev        # http://localhost:3000
```

Without a `.env.local` the blog runs on the 6 starter posts in `lib/seed-posts.mjs` and form submissions are only logged.

## Connect Supabase

1. Create a project at supabase.com.
2. **SQL Editor → New query**, paste `supabase/schema.sql`, Run.
3. **Project Settings → API**: copy the URL, `anon` key and `service_role` key into `.env.local` (see `.env.example`).
4. `npm run seed` to upload the starter posts.
5. Write posts in **Table Editor → posts**. `content` is Markdown; use `## Heading` for sections (they become the table of contents). Set `published = true` to go live. New posts appear on the site within 60 seconds, no redeploy.

## Blog editor login (add posts only)

Give someone a login that can write blog posts and nothing else (no deleting, no other people's posts, no leads):

1. **SQL Editor → New query**, paste `supabase/editors.sql`, Run (once).
2. `npm run create-editor -- writer@example.com 'a-strong-password'`
3. They log in at **`/admin`**, write the post (Markdown), tick **Published** and save. It's live within 60 seconds.

Recommended: Supabase → **Authentication → Sign In / Providers** → turn off **Allow new users to sign up**, so only accounts you create can log in. (Even if someone signs up, they can't write posts unless they're in the `editors` table.)
To take the rights away: `delete from editors where user_id = (select id from auth.users where email = 'writer@example.com');`

Cover images: leave `cover_image` empty to get a coloured shape tile (`cover_bg` + `cover_shape`), or paste an image URL (e.g. from Supabase Storage, public bucket).

## Deploy to Vercel

1. Push this repo to GitHub.
2. vercel.com → **Add New → Project** → import the repo (framework: Next.js is detected automatically).
3. **Environment Variables**: add `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY` and `NEXT_PUBLIC_SITE_URL` (your domain). The service-role key is only for `npm run seed`, don't add it to Vercel.
4. Deploy.

## Fonts

Cabinet Grotesk (logo), Satoshi (body) and Bricolage Grotesque (headings) load from Fontshare / Google Fonts. The wavy display font **Baila** isn't on a public CDN: put your licensed file at `public/fonts/Baila-Regular.woff2`. Until then Chango is used as a stand-in, same as the homepage file.

## Editing the homepage

Everything on the homepage can be edited in **`/admin` → Home page**: hero text and clocks, client logos, categories, showcase tiles, services (and their example projects), work case studies, selected works, testimonials, team, FAQ, the blog section, the quote form, the top menu, the footer and SEO. Images can be uploaded straight from the form. Any section can be hidden.

Setup (once):

1. **SQL Editor → New query**, paste `supabase/home.sql`, Run (after `schema.sql` and `editors.sql`).
2. Give yourself site-admin rights: `npm run create-editor -- you@example.com 'a-strong-password' --admin`
   (an existing account keeps its password). Site admins can also edit every blog post.

Saving updates the homepage right away. Until something is saved, the page shows the defaults in `lib/home-content.js`.

How it works: `home/index.html` (plain HTML/CSS/JS, so the scroll animations stay exactly as designed) has `{{tokens}}` that `lib/home-render.js` fills from the saved content (Supabase table `site_content`, row `home`). Images are in `public/home/` or the Supabase Storage bucket `site`.
`indexdotwrap.html` is the original design file and is no longer used by the site.
