-- Fix AWS Cloud Solutions category
-- Kör i Supabase SQL Editor

UPDATE public.products
SET category = 'Cloud & Infrastructure'
WHERE slug = 'aws-cloud-solutions'
  AND site_id = (SELECT id FROM public.sites WHERE domain = 'denverinfra.com');

-- Verifiera
SELECT slug, name, category
FROM public.products
WHERE slug = 'aws-cloud-solutions'
  AND site_id = (SELECT id FROM public.sites WHERE domain = 'denverinfra.com');
