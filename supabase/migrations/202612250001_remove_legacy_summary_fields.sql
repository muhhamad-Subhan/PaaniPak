-- Remove obsolete summary fields from projects that ran the earlier schema.
-- This deletes values stored in these optional columns.
alter table if exists public.reports
  drop column if exists ai_summary,
  drop column if exists ai_suggested_category;
