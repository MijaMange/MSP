-- Backfill NULL meta fields for denverinfra.com products
-- Run this in Supabase SQL Editor

-- Update products with NULL or empty meta fields
UPDATE public.products
SET
  product_meta_title = COALESCE(
    NULLIF(product_meta_title, ''),
    COALESCE(name, slug) || ' – ' || category || ' | denverinfra.com'
  ),
  product_meta_description = COALESCE(
    NULLIF(product_meta_description, ''),
    SUBSTRING(
      COALESCE(
        product_subheading,
        product_setup,
        product_long_description,
        'Enterprise solutions for ' || COALESCE(name, slug)
      ),
      1, 160
    )
  ),
  product_og_title = COALESCE(
    NULLIF(product_og_title, ''),
    COALESCE(name, slug) || ' – ' || category
  ),
  product_og_description = COALESCE(
    NULLIF(product_og_description, ''),
    SUBSTRING(
      COALESCE(
        product_subheading,
        product_setup,
        product_long_description,
        'Professional ' || COALESCE(name, slug) || ' solutions'
      ),
      1, 160
    )
  ),
  updated_at = NOW()
WHERE site_id = (SELECT id FROM public.sites WHERE domain = 'denverinfra.com')
  AND (
    product_meta_title IS NULL OR product_meta_title = '' OR
    product_meta_description IS NULL OR product_meta_description = '' OR
    product_og_title IS NULL OR product_og_title = '' OR
    product_og_description IS NULL OR product_og_description = ''
  );

-- Verification query
SELECT 
  slug,
  name,
  product_meta_title,
  product_meta_description,
  LENGTH(product_meta_description) as desc_length
FROM public.products
WHERE site_id = (SELECT id FROM public.sites WHERE domain = 'denverinfra.com')
ORDER BY slug;
