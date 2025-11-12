-- scripts/upsert_denver_categories.sql
-- UPSERT categories from products for denverinfra.com
-- Run this BEFORE running the product content update script
-- Safe to run multiple times (idempotent)

-- Insert all unique categories as entries
WITH site AS (
  SELECT id FROM public.sites WHERE domain = 'denverinfra.com' LIMIT 1
),
unique_categories AS (
  SELECT DISTINCT 
    category,
    LOWER(REGEXP_REPLACE(category, '[^a-zA-Z0-9]+', '-', 'g')) AS slug
  FROM public.products
  WHERE site_id = (SELECT id FROM site)
    AND category IS NOT NULL
    AND category != ''
)
INSERT INTO public.entries (site_id, kind, slug, data, weight, active)
SELECT 
  s.id,
  'category',
  c.slug,
  jsonb_build_object(
    'name', c.category,
    'description', 'Enterprise solutions for ' || c.category,
    'icon', 'server'
  ),
  ROW_NUMBER() OVER (ORDER BY c.category) * 10,
  true
FROM unique_categories c
CROSS JOIN site s
ON CONFLICT (site_id, kind, slug) 
DO UPDATE SET
  data = jsonb_strip_nulls(entries.data || EXCLUDED.data),
  active = true;

-- Verify categories
SELECT 
  slug,
  data->>'name' AS category_name,
  data->>'description' AS description,
  weight,
  active
FROM public.entries
WHERE site_id = (SELECT id FROM public.sites WHERE domain = 'denverinfra.com')
  AND kind = 'category'
ORDER BY weight;
