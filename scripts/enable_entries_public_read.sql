-- scripts/enable_entries_public_read.sql
-- Enable public read access to active site content entries
-- Safe to run multiple times

-- Ensure RLS is enabled
alter table if exists public.entries enable row level security;

-- Drop existing policy if it exists, then create it
drop policy if exists "Public can read active entries" on public.entries;

create policy "Public can read active entries" 
  on public.entries
  for select
  to anon
  using (active = true);

-- Verify: should return rows when run as anon role
select kind, slug, active from public.entries where active = true limit 10;