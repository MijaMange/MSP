-- scripts/enable_entries_public_read.sql
-- Enable public read access to active site content entries
-- Safe to run multiple times

-- Ensure RLS is enabled
alter table if exists public.entries enable row level security;

-- Allow anonymous (public) SELECT on active entries
create policy if not exists "Public can read active entries" 
  on public.entries
  for select
  to anon
  using (active = true);

-- Optional: allow service role full access (already implicit if using service key)
-- No changes needed here for client usage.

-- Verify: should return rows when run as anon role
-- (In Supabase SQL editor, switch to anon role to test)
select kind, slug, active from public.entries where active = true limit 10;