# Denver Infrastructure - Preview Setup Guide

## Database Seeding Instructions

### Step 1: Run the Seed Script

1. Open Supabase Dashboard for your project
2. Go to **SQL Editor**
3. Create a new query
4. Copy the contents of `seed_denver_infra.sql`
5. Paste and run the script
6. Verify the output shows all entries were created

### Step 2: Verify in Preview

1. Open your Lovable preview (any lovableproject.com URL)
2. The app will automatically detect the preview environment
3. It will load Denver Infrastructure site (site_id: 369ea937-2da2-4735-b32c-a09bd514a6da)
4. You should see:
   - Header with "Denver Infrastructure" branding
   - Hero section with custom headline
   - Banner carousel with 6 partner logos (Stronglink always first)

### Step 3: Test with ?domain Parameter (Optional)

If you want to test domain-specific loading in preview:

```
https://your-preview.lovableproject.com/?domain=denverinfra.com
```

This will load the site by domain lookup instead of auto-mapping.

## What Gets Loaded

### Settings Entry
- Brand name: Denver Infrastructure
- Logo: /stronglink-logo.svg
- Carousel: 6 items, no shuffle

### Header Entry
- Logo and brand name

### Hero Entry
- Custom headline and subheadline for home page

### Partners Entry
- 6 preferred partner banners from /public:
  1. Stronglink (always first)
  2. Microsoft 365
  3. Google Workspace
  4. AWS
  5. HubSpot
  6. Salesforce

### Theme Entry
- Custom color scheme for Denver Infrastructure

## Available Partner Banners

All these images are in `/public/*-banner-medium.png`:
- stronglink-banner-medium.png
- aws-banner-medium.png
- azure-banner-medium.png
- google-cloud-banner-medium.png
- google-workspace-banner-medium.png
- hubspot-banner-medium.png
- mailchimp-banner-medium.png
- microsoft-365-banner-medium.png
- salesforce-banner-medium.png
- shopify-banner-medium.png
- slack-banner-medium.png
- workday-banner-medium.png
- zoho-banner-medium.png

## How Auto-Detection Works

### Preview Environment
When hostname contains:
- `localhost`
- `lovable.app`
- `lovable.dev`
- `lovableproject.com`
- `vercel.app`

The app automatically uses **Denver Infrastructure** (site_id: 369ea937-2da2-4735-b32c-a09bd514a6da)

### Production Environment
Uses `window.location.hostname` to look up the site in the `sites` table.

## Customizing Partner Banners

Edit the `partners` entry in the database:

```sql
UPDATE public.entries
SET data = jsonb_build_object(
  'banners', jsonb_build_array(
    'stronglink-banner-medium.png',
    'your-custom-partner.png',
    -- add more...
  ),
  'limit', 8,  -- show up to 8 banners
  'shuffle', true  -- randomly shuffle (except stronglink)
)
WHERE site_id = '369ea937-2da2-4735-b32c-a09bd514a6da'
  AND kind = 'partners'
  AND slug = 'default';
```

**Note:** Stronglink is always displayed first, regardless of shuffle setting.

## Troubleshooting

### "Site Not Configured" in Preview
- Verify you ran the seed script
- Check that site_id `369ea937-2da2-4735-b32c-a09bd514a6da` exists in `sites` table
- Clear browser cache and reload

### No Partner Banners Showing
- Verify the `partners` entry exists in database
- Check console for errors
- Ensure image files exist in `/public/` folder

### Wrong Brand Name/Logo
- Check `settings` entry has correct `brandName` and `logoUrl`
- Verify `header` entry has `logoUrl` set
- Clear browser cache

### Theme Not Applied
- Check `theme` entry exists with `colors` object
- Verify HSL color values are correct format
- Open DevTools and check CSS variables on `<html>` element

## Production Deployment

When deploying to production with a custom domain:

1. Update `domain` field in `sites` table to match your domain
2. Connect custom domain in Lovable project settings
3. App will automatically use hostname-based lookup (no auto-mapping)
