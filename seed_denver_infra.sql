-- Seed data for Denver Infrastructure (site_id: 369ea937-2da2-4735-b32c-a09bd514a6da)
-- Run this in Supabase SQL Editor

-- 1. Ensure site exists and has correct locale
UPDATE public.sites
SET locale = 'en'
WHERE id = '369ea937-2da2-4735-b32c-a09bd514a6da';

-- 2. Insert/update essential entries for Denver Infra
INSERT INTO public.entries (site_id, kind, slug, data)
VALUES
  -- Settings entry with brand name and logo
  (
    '369ea937-2da2-4735-b32c-a09bd514a6da',
    'settings',
    'default',
    jsonb_build_object(
      'brandName', 'Denver Infrastructure',
      'logoUrl', '/stronglink-logo.svg',
      'carousel', jsonb_build_object(
        'limit', 6,
        'shuffle', false
      )
    )
  ),
  
  -- Header entry with logo
  (
    '369ea937-2da2-4735-b32c-a09bd514a6da',
    'header',
    'default',
    jsonb_build_object(
      'logoUrl', '/stronglink-logo.svg',
      'brandName', 'Denver Infrastructure'
    )
  ),
  
  -- Hero entry for home page
  (
    '369ea937-2da2-4735-b32c-a09bd514a6da',
    'hero',
    'home',
    jsonb_build_object(
      'headline', 'Enterprise IT Solutions for Modern Business',
      'sub', 'Comprehensive managed IT services, cybersecurity, and cloud infrastructure for Denver-area businesses.',
      'image', '/hero-soft-3.jpg'
    )
  ),
  
  -- Partners entry with preferred banners
  (
    '369ea937-2da2-4735-b32c-a09bd514a6da',
    'partners',
    'default',
    jsonb_build_object(
      'banners', jsonb_build_array(
        'stronglink-banner-medium.png',
        'microsoft-365-banner-medium.png',
        'google-workspace-banner-medium.png',
        'aws-banner-medium.png',
        'hubspot-banner-medium.png',
        'salesforce-banner-medium.png'
      ),
      'limit', 6,
      'shuffle', false
    )
  ),
  
  -- Theme entry with colors
  (
    '369ea937-2da2-4735-b32c-a09bd514a6da',
    'theme',
    'default',
    jsonb_build_object(
      'colors', jsonb_build_object(
        'background', '0 0% 100%',
        'foreground', '222.2 84% 4.9%',
        'primary', '210 100% 50%',
        'primary-foreground', '210 40% 98%',
        'secondary', '210 40% 96.1%',
        'secondary-foreground', '222.2 47.4% 11.2%',
        'muted', '210 40% 96.1%',
        'muted-foreground', '215.4 16.3% 46.9%',
        'accent', '210 40% 96.1%',
        'accent-foreground', '222.2 47.4% 11.2%',
        'border', '214.3 31.8% 91.4%',
        'input', '214.3 31.8% 91.4%',
        'ring', '210 100% 50%',
        'card', '0 0% 100%',
        'card-foreground', '222.2 84% 4.9%'
      )
    )
  )
ON CONFLICT (site_id, kind, slug) 
DO UPDATE SET 
  data = EXCLUDED.data,
  updated_at = NOW();

-- Verify the data was inserted
SELECT 
  kind,
  slug,
  jsonb_pretty(data) as data
FROM public.entries
WHERE site_id = '369ea937-2da2-4735-b32c-a09bd514a6da'
ORDER BY kind, slug;
