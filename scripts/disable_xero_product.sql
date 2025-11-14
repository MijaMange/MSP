-- Inaktivera Xero-produkten tillfälligt
-- Kör detta i Supabase SQL Editor

-- Sätt Xero som inaktiv
UPDATE public.products
SET active = false
WHERE slug = 'xero'
  AND site_id = '369ea937-2da2-4735-b32c-a09bd514a6da';

-- Verifiera
SELECT name, slug, active 
FROM public.products
WHERE slug = 'xero'
  AND site_id = '369ea937-2da2-4735-b32c-a09bd514a6da';

-- För att aktivera igen senare:
-- UPDATE public.products SET active = true WHERE slug = 'xero' AND site_id = '369ea937-2da2-4735-b32c-a09bd514a6da';
