# dotwrap — Journal (CRO blog)

Next.js (React) site: the dotwrap homepage plus a conversion-focused blog, with posts and leads in Supabase, deployed on Vercel.

## What's in it

| Route | What it is |
| --- | --- |
| `/` | Homepage: `home/index.html` served by `app/route.js`. The News carousel shows the 6 latest blog posts, product and service links open the quote form pre-filled, and the quote form saves to `leads` |
| `/blog` | Listing: hero with newsletter signup, category chips, featured post, cards, sample-pack CTA band |
| `/blog/category/[cat]` | Same listing filtered by category (SEO-friendly URLs) |
| `/blog/[slug]` | Article: reading-progress bar, table of contents, sticky sidebar CTA, mid-article offer, end-of-article offer, slide-in offer at 55%, sticky mobile CTA, share buttons, related posts |
| `/admin` | Login for blog editors: write, save as draft, publish and edit their own posts (see "Blog editor login" below) |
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

Cabinet Grotesk, Geist and Instrument Sans load from Fontshare / Google Fonts. The wavy display font **Baila** isn't on a public CDN: put your licensed file at `public/fonts/Baila-Regular.woff2`. Until then Chango is used as a stand-in, same as the homepage file.

## Editing the homepage

The homepage lives in `home/index.html` (plain HTML/CSS/JS, so the scroll animations stay exactly as designed). Edit it directly; images are in `public/home/`.
`indexdotwrap.html` is the original design file and is no longer used by the site.

Still placeholder in the homepage: the footer phone number (`+00 000 000 000`), LinkedIn/Instagram links, legal pages, client logos and the showreel/project tiles (see the comments in the file).
