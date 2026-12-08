-- dotwrap blog — run this once in Supabase → SQL Editor → New query → Run.

-- ============ POSTS ============
create table if not exists public.posts (
  id              uuid primary key default gen_random_uuid(),
  slug            text not null unique,
  title           text not null,
  excerpt         text not null default '',
  content         text not null default '',          -- Markdown
  category        text not null default 'guides',    -- packaging | signage | commercial | promo | guides
  author_name     text not null default 'dotwrap team',
  author_role     text default 'Print studio',
  cover_image     text,                               -- optional image URL (Supabase Storage or any https URL)
  cover_bg        text default 'papaye',              -- papaye | citron | vert | lavande | rose | noir
  cover_shape     text default 'star',                -- star | circle | arch | squircle | tri | plus
  cta_variant     text default 'quote',               -- quote | samples | checklist  (which offer this post pushes)
  featured        boolean not null default false,
  published       boolean not null default false,
  published_at    timestamptz not null default now(),
  seo_title       text,
  seo_description text,
  created_at      timestamptz not null default now(),
  updated_at      timestamptz not null default now()
);

create index if not exists posts_published_idx on public.posts (published, published_at desc);
create index if not exists posts_category_idx  on public.posts (category);

create or replace function public.touch_updated_at() returns trigger language plpgsql as $$
begin new.updated_at = now(); return new; end $$;

drop trigger if exists posts_touch on public.posts;
create trigger posts_touch before update on public.posts
  for each row execute function public.touch_updated_at();

-- ============ LEADS (newsletter, quote requests, checklist downloads) ============
create table if not exists public.leads (
  id          uuid primary key default gen_random_uuid(),
  email       text not null,
  name        text,
  message     text,
  kind        text not null default 'newsletter',   -- newsletter | quote | checklist | samples
  source      text,                                 -- which CTA converted, e.g. "post:hero-cta" / "blog:newsletter"
  page_path   text,
  created_at  timestamptz not null default now()
);

create index if not exists leads_created_idx on public.leads (created_at desc);

-- ============ ROW LEVEL SECURITY ============
alter table public.posts enable row level security;
alter table public.leads enable row level security;

-- Anyone can read published posts. Writing posts happens in the Supabase dashboard (or with the service key).
drop policy if exists "public read published posts" on public.posts;
create policy "public read published posts" on public.posts
  for select using (published = true and published_at <= now());

-- Anyone can submit a lead, nobody can read them through the public API.
drop policy if exists "public insert leads" on public.leads;
create policy "public insert leads" on public.leads
  for insert with check (
    char_length(email) between 5 and 254
    and email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'
    and coalesce(char_length(message), 0) <= 4000
  );

-- Handy view for checking which CTAs convert best (dashboard → SQL editor: select * from lead_stats;)
create or replace view public.lead_stats with (security_invoker = true) as
  select kind, source, count(*) as leads, max(created_at) as last_lead
  from public.leads group by kind, source order by leads desc;
