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

-- Editors see their own posts, drafts included (published posts are already public).
drop policy if exists "editors read own posts" on public.posts;
create policy "editors read own posts" on public.posts
  for select to authenticated using (public.is_editor() and created_by = auth.uid());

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
