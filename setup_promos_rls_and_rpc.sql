-- ========================================
-- RLS Policies and RPC Function for Promos
-- ========================================
-- Kör denna SQL i Supabase SQL Editor

-- Enable RLS on tables if not already enabled
alter table public.sites enable row level security;
alter table public.entries enable row level security;

-- Drop existing policies if they exist
drop policy if exists "Allow anon read access to sites" on public.sites;
drop policy if exists "Allow anon read access to entries" on public.entries;

-- Create RLS policies for anonymous read access
create policy "Allow anon read access to sites"
on public.sites
for select
to anon
using (true);

create policy "Allow anon read access to entries"
on public.entries
for select
to anon
using (true);

-- Drop function if exists
drop function if exists public.api_promos_by_domain(text, text);

-- Create RPC function to fetch promos by domain and slug
create or replace function public.api_promos_by_domain(
  p_domain text,
  p_slug text
)
returns table (
  id uuid,
  site_id uuid,
  kind text,
  slug text,
  weight int,
  active boolean,
  data jsonb
)
language sql
stable
security definer
set search_path = public
as $$
  select 
    e.id,
    e.site_id,
    e.kind,
    e.slug,
    e.weight,
    e.active,
    e.data
  from public.entries e
  join public.sites s on s.id = e.site_id
  where s.domain = p_domain
    and e.kind = 'promo'
    and e.active = true
    and (
      e.slug = p_slug
      or e.slug like p_slug || '-%'
      or e.slug = 'all'
      or e.slug like 'all-%'
      or e.slug = 'default'
      or e.slug like 'default-%'
    )
  order by e.weight asc, e.slug asc, e.id asc;
$$;

-- Test query (optional - ta bort kommentaren för att testa)
-- select * from public.api_promos_by_domain('example.com', 'home');
