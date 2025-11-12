-- AUTO-DETECT mismatched product content for Denver Infra
-- This script finds products where slug doesn't match name/brand

-- STEP 1: Find all mismatches (run this first to see the problem)
WITH site AS (
  SELECT id FROM public.sites WHERE domain = 'denverinfra.com' LIMIT 1
),
mismatches AS (
  SELECT 
    slug,
    name,
    brand,
    category,
    -- Check if slug matches the expected pattern
    CASE 
      WHEN slug != LOWER(REGEXP_REPLACE(COALESCE(name, brand), '[^a-zA-Z0-9]+', '-', 'g'))
      THEN '❌ MISMATCH'
      ELSE '✅ OK'
    END as status,
    SUBSTRING(product_subheading, 1, 60) as content_preview
  FROM public.products
  WHERE site_id = (SELECT id FROM site)
)
SELECT * FROM mismatches
WHERE status = '❌ MISMATCH'
ORDER BY slug;

-- STEP 2: Show ALL products to understand the pattern
SELECT 
  slug,
  name,
  brand,
  SUBSTRING(product_subheading, 1, 50) as subheading,
  SUBSTRING(product_long_description, 1, 50) as description
FROM public.products
WHERE site_id = (SELECT id FROM public.sites WHERE domain = 'denverinfra.com')
ORDER BY slug;

-- STEP 3: If you see the pattern (content rotated), we can create a fix script
-- The fix would involve creating a temporary backup and swapping content correctly
