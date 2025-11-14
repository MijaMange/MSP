-- Ta bort Xero-produkten tillfälligt
-- Kör detta i Supabase SQL Editor

-- Radera Xero från products-tabellen
DELETE FROM public.products
WHERE slug = 'xero'
  AND site_id = '369ea937-2da2-4735-b32c-a09bd514a6da';

-- Verifiera att den är borta
SELECT name, slug 
FROM public.products
WHERE slug = 'xero'
  AND site_id = '369ea937-2da2-4735-b32c-a09bd514a6da';

-- För att lägga till igen senare, se scripts/upsert_denver_products_fixed.sql (Xero-sektionen)
