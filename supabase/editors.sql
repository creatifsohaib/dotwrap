-- dotwrap: BLOG EDITORS
-- An "editor" can log in at /admin and add blog posts, nothing else:
--   ✓ add new posts            ✓ edit the posts they wrote
--   ✗ delete posts             ✗ touch other people's posts
--   ✗ read or change leads     ✗ anything else in the database
--
-- Run once in Supabase → SQL Editor → New query → Run (after schema.sql). Safe to run again.
-- Then create the user with:  npm run create-editor -- editor@example.com 'a-strong-password'

-- Who wrote each post (seeded / dashboard posts stay null).
alter table public.posts
  add column if not exists created_by uuid default auth.uid() references auth.users (id) on delete set null;

-- The list of people allowed to write posts. Only the service key / dashboard can change it.
create table if not exists public.editors (
  user_id    uuid primary key references auth.users (id) on delete cascade,
  created_at timestamptz not null default now()
);
alter table public.editors enable row level security;
-- No policies on purpose: nobody can read or change this table through the public API.

create or replace function public.is_editor() returns boolean
  language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.editors where user_id = auth.uid());
$$;
revoke all on function public.is_editor() from public;
grant execute on function public.is_editor() to authenticated;

-- When an editor publishes a post, stamp it with the database's clock (not the browser's,
-- which can be ahead and hide the post as "scheduled"). Seed/service-key writes keep their own date.
create or replace function public.stamp_publish_time() returns trigger language plpgsql as $$
begin
  if auth.uid() is not null and new.published
     and (tg_op = 'INSERT' or not coalesce(old.published, false)) then
    new.published_at = now();
  end if;
  return new;
end $$;
drop trigger if exists posts_publish_time on public.posts;
create trigger posts_publish_time before insert or update on public.posts
  for each row execute function public.stamp_publish_time();

-- Table-level access for logged-in users. Newer Supabase projects don't grant this by default.
-- The policies below still decide which rows; without these grants every write is "permission denied".
grant usage on schema public to anon, authenticated;
grant select on public.posts to anon;                          -- the public blog reads published posts
grant select, insert, update on public.posts to authenticated;

-- Editors see every post in /admin, drafts included (they can still only edit their own).
drop policy if exists "editors read own posts" on public.posts;
drop policy if exists "editors read posts" on public.posts;
create policy "editors read posts" on public.posts
  for select to authenticated using (public.is_editor());

-- Editors can add posts, always in their own name.
drop policy if exists "editors insert posts" on public.posts;
create policy "editors insert posts" on public.posts
  for insert to authenticated with check (public.is_editor() and created_by = auth.uid());

-- Editors can fix their own posts. No delete policy = nobody can delete through the API.
drop policy if exists "editors update own posts" on public.posts;
create policy "editors update own posts" on public.posts
  for update to authenticated
  using (public.is_editor() and created_by = auth.uid())
  with check (public.is_editor() and created_by = auth.uid());
