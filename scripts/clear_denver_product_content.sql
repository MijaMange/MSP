-- Clear all content fields for denverinfra.com products
-- This removes misaligned content while keeping name, brand, and product_subheading
-- Run this after fix_denver_correct_names.sql

UPDATE public.products
SET
  -- Keep these fields (already fixed):
  -- name, brand, product_subheading
  
  -- Clear base description to prevent wrong content showing
  description = COALESCE(product_subheading, ''),
  
  -- Clear all extended content fields
  product_h1 = NULL,
  product_setup = NULL,
  product_icons = NULL,
  product_alt_texts = NULL,
  product_video = NULL,
  product_highlights = NULL,
  product_specs = NULL,
  product_long_description = NULL,
  product_faq = NULL,
  product_reviews_1 = NULL,
  product_reviews_2 = NULL,
  product_reviews_3 = NULL,
  product_related = NULL,
  product_geo_delivery = NULL,
  product_policy_trust = NULL,
  
  -- Clear meta fields (will be backfilled later)
  product_meta_title = NULL,
  product_meta_description = NULL,
  product_og_title = NULL,
  product_og_description = NULL,
  
  updated_at = NOW()
WHERE site_id = (SELECT id FROM public.sites WHERE domain = 'denverinfra.com' LIMIT 1);

-- Verification: Show cleaned products
SELECT 
  slug,
  name,
  brand,
  product_subheading,
  description,
  CASE 
    WHEN product_long_description IS NOT NULL THEN 'HAS CONTENT'
    ELSE 'CLEAN'
  END as content_status
FROM public.products
WHERE site_id = (SELECT id FROM public.sites WHERE domain = 'denverinfra.com' LIMIT 1)
ORDER BY slug
LIMIT 10;
