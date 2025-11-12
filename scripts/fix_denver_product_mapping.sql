-- Fix Denver Infra product content mapping
-- Diagnostic and correction script for mismatched product content

-- First, let's see what we have (DIAGNOSTIC - Run this first)
SELECT 
  slug,
  name,
  brand,
  category,
  SUBSTRING(product_subheading, 1, 50) as subheading_preview,
  SUBSTRING(product_long_description, 1, 50) as description_preview
FROM public.products
WHERE site_id = (SELECT id FROM public.sites WHERE domain = 'denverinfra.com')
ORDER BY slug;

-- If the mapping is wrong, we need to:
-- 1. Export correct data from your CSV
-- 2. Re-run the content update script with correct slug matching
-- OR
-- 3. Manually correct specific mismatches

-- Example: If BigCommerce has Amazon content, fix like this:
/*
UPDATE public.products
SET
  name = 'BigCommerce',
  brand = 'BigCommerce',
  category = 'E-commerce',
  product_subheading = 'Leading cloud e-commerce platform...',
  product_long_description = 'BigCommerce description here...',
  -- ... other fields
  updated_at = NOW()
WHERE slug = 'bigcommerce'
  AND site_id = (SELECT id FROM public.sites WHERE domain = 'denverinfra.com');
*/

-- RECOMMENDED APPROACH:
-- 1. Check if slugs in CSV match actual product slugs
-- 2. Re-run scripts/generate_sql_from_csv.py with correct mapping
-- 3. Verify in products.csv that each row has correct 'slug' column
