-- Update Denver Infra promo entries to match uploaded banners
-- Run this in Supabase SQL Editor

-- First, delete existing promo entries for denverinfra.com to avoid duplicates
DELETE FROM public.entries 
WHERE site_id = '369ea937-2da2-4735-b32c-a09bd514a6da' 
  AND kind = 'promo';

-- Insert new promo entries with correct banner paths
INSERT INTO public.entries (site_id, kind, slug, data, weight, active)
VALUES
  -- Stronglink (always first)
  (
    '369ea937-2da2-4735-b32c-a09bd514a6da',
    'promo',
    'home-stronglink',
    '{"image": "/stronglink-banner-medium.png", "href": "/products/stronglink"}'::jsonb,
    10,
    true
  ),
  
  -- AWS
  (
    '369ea937-2da2-4735-b32c-a09bd514a6da',
    'promo',
    'home-aws',
    '{"image": "/aws-banner-medium.png", "href": "/partners/aws"}'::jsonb,
    20,
    true
  ),
  
  -- HubSpot
  (
    '369ea937-2da2-4735-b32c-a09bd514a6da',
    'promo',
    'home-hubspot',
    '{"image": "/hubspot-banner-medium.png", "href": "/partners/hubspot"}'::jsonb,
    30,
    true
  ),
  
  -- Salesforce
  (
    '369ea937-2da2-4735-b32c-a09bd514a6da',
    'promo',
    'home-salesforce',
    '{"image": "/salesforce-banner-medium.png", "href": "/partners/salesforce"}'::jsonb,
    40,
    true
  ),
  
  -- Google Cloud
  (
    '369ea937-2da2-4735-b32c-a09bd514a6da',
    'promo',
    'home-google-cloud',
    '{"image": "/google-cloud-banner-medium.png", "href": "/partners/google-cloud"}'::jsonb,
    50,
    true
  ),
  
  -- Shopify (new)
  (
    '369ea937-2da2-4735-b32c-a09bd514a6da',
    'promo',
    'home-shopify',
    '{"image": "/shopify-banner-medium.png", "href": "/partners/shopify"}'::jsonb,
    60,
    true
  ),
  
  -- Zoho CRM (new)
  (
    '369ea937-2da2-4735-b32c-a09bd514a6da',
    'promo',
    'home-zoho',
    '{"image": "/zoho-banner-medium.png", "href": "/partners/zoho"}'::jsonb,
    70,
    true
  ),
  
  -- Monday.com (new)
  (
    '369ea937-2da2-4735-b32c-a09bd514a6da',
    'promo',
    'home-monday',
    '{"image": "/monday-banner-medium.png", "href": "/partners/monday"}'::jsonb,
    80,
    true
  ),
  
  -- Dropbox Business (new)
  (
    '369ea937-2da2-4735-b32c-a09bd514a6da',
    'promo',
    'home-dropbox',
    '{"image": "/dropbox-banner-medium.png", "href": "/partners/dropbox"}'::jsonb,
    90,
    true
  ),
  
  -- Microsoft Azure (new)
  (
    '369ea937-2da2-4735-b32c-a09bd514a6da',
    'promo',
    'home-azure',
    '{"image": "/microsoft-azure-banner-medium.png", "href": "/partners/azure"}'::jsonb,
    100,
    true
  );

-- Verify the entries
SELECT kind, slug, data->>'image' as banner_path, weight 
FROM public.entries 
WHERE site_id = '369ea937-2da2-4735-b32c-a09bd514a6da' 
  AND kind = 'promo'
ORDER BY weight ASC;
