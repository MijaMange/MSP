-- Add new product fields for denverinfra.com structure
-- Based on CSV structure from Make_MSP_Content_databas

-- Add new columns to products table
ALTER TABLE public.products 
ADD COLUMN IF NOT EXISTS product_h1 TEXT,
ADD COLUMN IF NOT EXISTS product_subheading TEXT,
ADD COLUMN IF NOT EXISTS product_setup TEXT,
ADD COLUMN IF NOT EXISTS product_icons TEXT,
ADD COLUMN IF NOT EXISTS product_alt_texts TEXT,
ADD COLUMN IF NOT EXISTS product_video TEXT,
ADD COLUMN IF NOT EXISTS product_highlights JSONB,
ADD COLUMN IF NOT EXISTS product_specs TEXT,
ADD COLUMN IF NOT EXISTS product_long_description TEXT,
ADD COLUMN IF NOT EXISTS product_faq JSONB,
ADD COLUMN IF NOT EXISTS product_reviews_1 TEXT,
ADD COLUMN IF NOT EXISTS product_reviews_2 TEXT,
ADD COLUMN IF NOT EXISTS product_reviews_3 TEXT,
ADD COLUMN IF NOT EXISTS product_related TEXT,
ADD COLUMN IF NOT EXISTS product_geo_delivery TEXT,
ADD COLUMN IF NOT EXISTS product_policy_trust TEXT,
ADD COLUMN IF NOT EXISTS meta_title TEXT,
ADD COLUMN IF NOT EXISTS meta_description TEXT,
ADD COLUMN IF NOT EXISTS og_title TEXT,
ADD COLUMN IF NOT EXISTS og_description TEXT;

-- Add comment to describe the structure
COMMENT ON COLUMN public.products.product_h1 IS 'Main H1 heading for the product page';
COMMENT ON COLUMN public.products.product_subheading IS 'Subheading/tagline for the product';
COMMENT ON COLUMN public.products.product_setup IS 'Setup/delivery information';
COMMENT ON COLUMN public.products.product_highlights IS 'Array of key highlights (Performance, Security, etc.)';
COMMENT ON COLUMN public.products.product_specs IS 'Technical specifications as formatted text';
COMMENT ON COLUMN public.products.product_long_description IS 'Detailed product description';
COMMENT ON COLUMN public.products.product_faq IS 'Array of FAQ items (Q&A format)';
COMMENT ON COLUMN public.products.product_reviews_1 IS 'Customer review 1';
COMMENT ON COLUMN public.products.product_reviews_2 IS 'Customer review 2';
COMMENT ON COLUMN public.products.product_reviews_3 IS 'Customer review 3';
COMMENT ON COLUMN public.products.product_related IS 'Comma-separated list of related products';
COMMENT ON COLUMN public.products.product_geo_delivery IS 'Geographic delivery information';
COMMENT ON COLUMN public.products.product_policy_trust IS 'Trust and policy information';
COMMENT ON COLUMN public.products.meta_title IS 'SEO meta title';
COMMENT ON COLUMN public.products.meta_description IS 'SEO meta description';
COMMENT ON COLUMN public.products.og_title IS 'Open Graph title';
COMMENT ON COLUMN public.products.og_description IS 'Open Graph description';
