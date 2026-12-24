-- PaaniPak MVP schema
-- Run in the Supabase SQL Editor on a fresh project.
-- If you already created tables, do not blindly rerun this file; migrate deliberately.

create extension if not exists pgcrypto;

create table public.reports (
  id uuid primary key default gen_random_uuid(),
  reporter_id uuid not null references auth.users(id) on delete restrict,
  category text not null check (
    category in (
      'water_shortage',
      'pipeline_leak',
      'urban_flooding',
      'water_accessibility',
      'other'
    )
  ),
  description text not null check (char_length(trim(description)) between 10 and 1000),
  area text not null check (char_length(trim(area)) between 2 and 100),
  latitude double precision not null check (latitude between 24.7 and 25.2),
  longitude double precision not null check (longitude between 66.8 and 67.4),
  severity text not null default 'medium' check (severity in ('low', 'medium', 'high')),
  status text not null default 'open' check (status in ('open', 'investigating', 'resolved')),
  ai_summary text,
  ai_suggested_category text check (
    ai_suggested_category is null or ai_suggested_category in (
      'water_shortage',
      'pipeline_leak',
      'urban_flooding',
      'water_accessibility',
      'other'
    )
  ),
  created_at timestamptz not null default now()
);

create table public.confirmations (
  id uuid primary key default gen_random_uuid(),
  report_id uuid not null references public.reports(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  created_at timestamptz not null default now(),
  unique (report_id, user_id)
);

create index reports_created_at_idx on public.reports(created_at desc);
create index reports_category_idx on public.reports(category);
create index reports_status_idx on public.reports(status);
create index reports_location_idx on public.reports(latitude, longitude);
create index confirmations_report_idx on public.confirmations(report_id);

alter table public.reports enable row level security;
alter table public.confirmations enable row level security;

-- Public read access; only authenticated anonymous sessions can insert.
grant select on public.reports to anon, authenticated;
grant insert on public.reports to authenticated;
grant select on public.confirmations to anon, authenticated;
grant insert on public.confirmations to authenticated;

create policy "Reports are publicly readable"
on public.reports
for select
to anon, authenticated
using (true);

create policy "Users can submit reports as themselves"
on public.reports
for insert
to authenticated
with check (reporter_id = (select auth.uid()));

create policy "Confirmations are publicly readable"
on public.confirmations
for select
to anon, authenticated
using (true);

create policy "Users can confirm as themselves"
on public.confirmations
for insert
to authenticated
with check (user_id = (select auth.uid()));

-- No public UPDATE or DELETE policy is provided intentionally.
-- Public users cannot change report status or remove reports.
