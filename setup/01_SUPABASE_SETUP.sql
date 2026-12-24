-- Run in the SQL Editor of a separate Supabase project for Serve Ease Celebrations.
-- No admin password or service role key belongs in this file.
begin;
create table if not exists public.se_celebration_admins (
  user_id uuid primary key references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);
alter table public.se_celebration_admins enable row level security;
revoke all on public.se_celebration_admins from anon, authenticated;

-- The allowlist is managed by the project owner in SQL Editor only.
create or replace function public.se_is_celebration_admin()
returns boolean language sql stable security definer set search_path = ''
as $$ select exists(select 1 from public.se_celebration_admins a where a.user_id=(select auth.uid())); $$;
revoke all on function public.se_is_celebration_admin() from public, anon, authenticated;
grant execute on function public.se_is_celebration_admin() to authenticated;

create table if not exists public.se_celebrations (
  id text primary key check (id ~ '^[a-z0-9]+(-[a-z0-9]+)*$' and length(id)<=100),
  title text not null check (length(trim(title)) between 1 and 150),
  region text not null check (length(trim(region)) between 1 and 80),
  emoji text not null default '🌍' check (length(emoji)<=16),
  event_date date not null,
  annual boolean not null default true,
  greeting text not null check (length(trim(greeting)) between 1 and 1200),
  priority smallint not null default 4 check (priority between 1 and 9),
  poster_paths text[] not null default '{}' check (cardinality(poster_paths)<=6),
  status text not null default 'draft' check(status in ('draft','published')),
  publish_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.se_celebrations enable row level security;
revoke all on public.se_celebrations from anon, authenticated;
grant select on public.se_celebrations to anon, authenticated;
grant insert, update, delete on public.se_celebrations to authenticated;

drop policy if exists se_public_read on public.se_celebrations;
create policy se_public_read on public.se_celebrations for select to anon, authenticated
using (status='published' and publish_at<=now());
drop policy if exists se_admin_manage on public.se_celebrations;
create policy se_admin_manage on public.se_celebrations for all to authenticated
using ((select public.se_is_celebration_admin()))
with check ((select public.se_is_celebration_admin()));

-- Keep posters in a private bucket so unpublished images are not public.
insert into storage.buckets(id,name,public,file_size_limit,allowed_mime_types)
values('se-celebration-posters','se-celebration-posters',false,5242880,array['image/jpeg','image/png','image/webp'])
on conflict(id) do update set public=false,file_size_limit=excluded.file_size_limit,allowed_mime_types=excluded.allowed_mime_types;

drop policy if exists se_posters_public_read on storage.objects;
create policy se_posters_public_read on storage.objects for select to anon, authenticated
using (bucket_id='se-celebration-posters' and exists (
  select 1 from public.se_celebrations c
  where c.status='published' and c.publish_at<=now() and storage.objects.name=any(c.poster_paths)
));
drop policy if exists se_posters_admin_read on storage.objects;
create policy se_posters_admin_read on storage.objects for select to authenticated
using (bucket_id='se-celebration-posters' and (select public.se_is_celebration_admin()));
drop policy if exists se_posters_admin_insert on storage.objects;
create policy se_posters_admin_insert on storage.objects for insert to authenticated
with check (bucket_id='se-celebration-posters' and (storage.foldername(name))[1]='posters' and (select public.se_is_celebration_admin()));
drop policy if exists se_posters_admin_delete on storage.objects;
create policy se_posters_admin_delete on storage.objects for delete to authenticated
using (bucket_id='se-celebration-posters' and (select public.se_is_celebration_admin()));
-- Files use unique random names. No UPDATE policy is needed.
commit;
