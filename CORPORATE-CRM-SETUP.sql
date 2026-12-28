-- Run in your intended Supabase project after reviewing access roles.
create table if not exists public.corporate_leads (
 id uuid primary key default gen_random_uuid(),
 reference text not null unique, company text not null, email text not null, country text not null,
 phone text, service text not null, timeline text, requirements text not null,
 source text not null default 'corporate_website', status text not null default 'new',
 assigned_to uuid, consent_at timestamptz not null, created_at timestamptz not null default now()
);
alter table public.corporate_leads enable row level security;
-- Intentionally no public SELECT/INSERT/UPDATE policies.
-- The backend uses the server-only service-role key.
-- Add audited, role-specific CRM policies separately; do not grant ordinary staff access.
create index if not exists corporate_leads_created_at_idx on public.corporate_leads(created_at desc);
