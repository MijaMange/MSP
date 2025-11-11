-- scripts/update_denver_promos.sql
-- Seedar/uppdaterar banner-slides (promo) för Denver Infra
-- Kör denna i Supabase SQL Editor

-- UPSERT promo entries för site Denver Infra
INSERT INTO public.entries (site_id, kind, slug, data, weight, active)
VALUES
  -- Stronglink (alltid först)
  (
    '369ea937-2da2-4735-b32c-a09bd514a6da'::uuid,
    'promo',
    'home-stronglink',
    '{"image": "/stronglink-banner-medium.png"}'::jsonb,
    10,
    true
  ),
  
  -- AWS
  (
    '369ea937-2da2-4735-b32c-a09bd514a6da'::uuid,
    'promo',
    'home-aws',
    '{"image": "/aws-banner-medium.png"}'::jsonb,
    20,
    true
  ),
  
  -- HubSpot
  (
    '369ea937-2da2-4735-b32c-a09bd514a6da'::uuid,
    'promo',
    'home-hubspot',
    '{"image": "/hubspot-banner-medium.png"}'::jsonb,
    30,
    true
  ),
  
  -- Salesforce
  (
    '369ea937-2da2-4735-b32c-a09bd514a6da'::uuid,
    'promo',
    'home-salesforce',
    '{"image": "/salesforce-banner-medium.png"}'::jsonb,
    40,
    true
  ),
  
  -- Google Cloud
  (
    '369ea937-2da2-4735-b32c-a09bd514a6da'::uuid,
    'promo',
    'home-google-cloud',
    '{"image": "/google-cloud-banner-medium.png"}'::jsonb,
    50,
    true
  ),
  
  -- Shopify
  (
    '369ea937-2da2-4735-b32c-a09bd514a6da'::uuid,
    'promo',
    'home-shopify',
    '{"image": "/shopify-banner-medium.png"}'::jsonb,
    60,
    true
  ),
  
  -- Zoho CRM
  (
    '369ea937-2da2-4735-b32c-a09bd514a6da'::uuid,
    'promo',
    'home-zoho',
    '{"image": "/zoho-banner-medium.png"}'::jsonb,
    70,
    true
  ),
  
  -- Monday.com
  (
    '369ea937-2da2-4735-b32c-a09bd514a6da'::uuid,
    'promo',
    'home-monday',
    '{"image": "/monday-banner-medium.png"}'::jsonb,
    80,
    true
  ),
  
  -- Dropbox Business
  (
    '369ea937-2da2-4735-b32c-a09bd514a6da'::uuid,
    'promo',
    'home-dropbox',
    '{"image": "/dropbox-banner-medium.png"}'::jsonb,
    90,
    true
  ),
  
  -- Microsoft Azure
  (
    '369ea937-2da2-4735-b32c-a09bd514a6da'::uuid,
    'promo',
    'home-azure',
    '{"image": "/microsoft-azure-banner-medium.png"}'::jsonb,
    100,
    true
  )
ON CONFLICT (site_id, kind, slug) 
DO UPDATE SET 
  data = EXCLUDED.data,
  weight = EXCLUDED.weight,
  active = EXCLUDED.active;

-- Verifiera entries
SELECT kind, slug, data->>'image' as banner_path, weight, active
FROM public.entries 
WHERE site_id = '369ea937-2da2-4735-b32c-a09bd514a6da' 
  AND kind = 'promo'
ORDER BY weight ASC;
