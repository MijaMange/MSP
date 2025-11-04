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
drop policy if exists "Allow anon read promo entries" on public.entries;

-- Create RLS policies for anonymous read access
create policy "Allow anon read access to sites"
on public.sites
for select
to anon
using (true);

create policy "Allow anon read promo entries"
on public.entries
for select
to anon
using (kind = 'promo' and active = true);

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
  with norm as (
    select
      -- strip protocol, leading www., port/path, lowercase
      lower(
        regexp_replace(
          regexp_replace(
            regexp_replace(p_domain, '^\\s*https?://', '', 'i'),
            '^www\\.',
            '',
            'i'
          ),
          '[:/].*$',
          ''
        )
      ) as dom,
      lower(p_slug) as slug
  )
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
  cross join norm n
  where lower(s.domain) = n.dom
    and e.kind = 'promo'
    and e.active = true
    and (
      lower(e.slug) = n.slug
      or lower(e.slug) like n.slug || '-%'
      or lower(e.slug) = 'all'
      or lower(e.slug) like 'all-%'
      or lower(e.slug) = 'default'
      or lower(e.slug) like 'default-%'
    )
  order by e.weight asc, e.slug asc, e.id asc;
$$;

-- Ensure anon/authenticated can execute the RPC
grant execute on function public.api_promos_by_domain(text, text) to anon, authenticated;

-- Test query (optional - ta bort kommentaren för att testa)
-- select * from public.api_promos_by_domain('example.com', 'home');
