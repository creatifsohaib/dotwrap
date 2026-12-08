-- dotwrap: HOMEPAGE EDITING IN /admin
-- Lets "site admins" edit everything on the homepage (texts, categories, services, work, team, FAQ, footer…),
-- upload images for it, and edit any blog post. Ordinary editors keep their posts-only rights.
--
-- Run once in Supabase → SQL Editor → New query → Run (after schema.sql and editors.sql). Safe to run again.
-- Then make someone a site admin with:  npm run create-editor -- you@example.com 'a-strong-password' --admin
-- (or in SQL: update editors set is_admin = true where user_id = (select id from auth.users where email = 'you@example.com');)

-- ============ WHO IS A SITE ADMIN ============
alter table public.editors add column if not exists is_admin boolean not null default false;

create or replace function public.is_site_admin() returns boolean
  language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.editors where user_id = auth.uid() and is_admin);
$$;
revoke all on function public.is_site_admin() from public;
grant execute on function public.is_site_admin() to authenticated;

-- ============ HOMEPAGE CONTENT ============
-- One row per page (key = 'home'). data is the JSON the admin form saves; anything missing uses lib/home-content.js.
create table if not exists public.site_content (
  key        text primary key,
  data       jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now(),
  updated_by uuid default auth.uid() references auth.users (id) on delete set null
);
alter table public.site_content enable row level security;

drop trigger if exists site_content_touch on public.site_content;
create trigger site_content_touch before update on public.site_content
  for each row execute function public.touch_updated_at();

grant select on public.site_content to anon, authenticated;
grant insert, update on public.site_content to authenticated;

drop policy if exists "public read site content" on public.site_content;
create policy "public read site content" on public.site_content for select using (true);

drop policy if exists "admins insert site content" on public.site_content;
create policy "admins insert site content" on public.site_content
  for insert to authenticated with check (public.is_site_admin());

drop policy if exists "admins update site content" on public.site_content;
create policy "admins update site content" on public.site_content
  for update to authenticated using (public.is_site_admin()) with check (public.is_site_admin());

-- ============ SITE ADMINS CAN EDIT ANY BLOG POST ============
drop policy if exists "admins update any post" on public.posts;
create policy "admins update any post" on public.posts
  for update to authenticated using (public.is_site_admin()) with check (public.is_site_admin());

-- ============ IMAGE UPLOADS (public bucket "site") ============
insert into storage.buckets (id, name, public)
values ('site', 'site', true)
on conflict (id) do update set public = true;

drop policy if exists "admins upload site files" on storage.objects;
create policy "admins upload site files" on storage.objects
  for insert to authenticated with check (bucket_id = 'site' and public.is_site_admin());

drop policy if exists "admins update site files" on storage.objects;
create policy "admins update site files" on storage.objects
  for update to authenticated using (bucket_id = 'site' and public.is_site_admin());
