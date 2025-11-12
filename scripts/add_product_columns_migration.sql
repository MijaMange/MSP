-- Add missing product columns to products table
-- Run this in Lovable Cloud → Database → SQL Editor BEFORE running the product update script

ALTER TABLE public.products
ADD COLUMN IF NOT EXISTS product_subheading TEXT,
ADD COLUMN IF NOT EXISTS product_setup TEXT,
ADD COLUMN IF NOT EXISTS product_reviews_1 TEXT,
ADD COLUMN IF NOT EXISTS product_reviews_2 TEXT,
ADD COLUMN IF NOT EXISTS product_reviews_3 TEXT,
ADD COLUMN IF NOT EXISTS product_geo_delivery TEXT,
ADD COLUMN IF NOT EXISTS product_policy_trust TEXT,
ADD COLUMN IF NOT EXISTS product_meta_title TEXT,
ADD COLUMN IF NOT EXISTS product_meta_description TEXT,
ADD COLUMN IF NOT EXISTS product_og_title TEXT,
ADD COLUMN IF NOT EXISTS product_og_description TEXT;

-- Verify columns were added
SELECT column_name, data_type 
FROM information_schema.columns 
WHERE table_name = 'products' 
AND table_schema = 'public'
ORDER BY column_name;
