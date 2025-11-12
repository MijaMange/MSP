-- Normalize Denver Infra product slugs to canonical values used by content scripts
-- Run this FIRST, then run the content scripts you already have (seed_all_denver_products_complete.sql + part2 + part3)

DO $$
DECLARE
  denver_site_id UUID;
BEGIN
  SELECT id INTO denver_site_id FROM public.sites WHERE domain = 'denverinfra.com' LIMIT 1;

  -- Stronglink
  UPDATE public.products SET slug = 'stronglink' 
   WHERE site_id = denver_site_id AND slug IN ('stronglink-email-security','stronglink-email');

  -- AWS
  UPDATE public.products SET slug = 'aws' 
   WHERE site_id = denver_site_id AND slug IN ('amazon-web-services','aws-cloud-solutions','aws-cloud');

  -- Microsoft Azure
  UPDATE public.products SET slug = 'azure' 
   WHERE site_id = denver_site_id AND slug IN ('microsoft-azure','microsoft-azure-security','azure-cloud');

  -- Google Cloud Platform
  UPDATE public.products SET slug = 'google-cloud-platform' 
   WHERE site_id = denver_site_id AND slug IN ('gcp','google-cloud');

  -- Google Workspace
  UPDATE public.products SET slug = 'google-workspace' 
   WHERE site_id = denver_site_id AND slug IN ('g-suite','gsuite');

  -- Microsoft 365
  UPDATE public.products SET slug = 'm365' 
   WHERE site_id = denver_site_id AND slug IN ('microsoft-365','office-365','o365');

  -- HubSpot CRM / Marketing
  UPDATE public.products SET slug = 'hubspot-crm' 
   WHERE site_id = denver_site_id AND slug IN ('hubspot');
  UPDATE public.products SET slug = 'hubspot-marketing' 
   WHERE site_id = denver_site_id AND slug IN ('hubspot-marketing-hub');

  -- Zoho CRM
  UPDATE public.products SET slug = 'zoho-crm' 
   WHERE site_id = denver_site_id AND slug IN ('zoho');

  -- Barracuda Email Security
  UPDATE public.products SET slug = 'barracuda' 
   WHERE site_id = denver_site_id AND slug IN ('barracuda-email-security','barracuda-email');

  -- Bill.com
  UPDATE public.products SET slug = 'billcom' 
   WHERE site_id = denver_site_id AND slug IN ('bill-dot-com','bill');

  -- Sanity: ensure slugs are unique per site
  -- If any duplicates occur after normalization, keep the one with latest updated_at
  DELETE FROM public.products p
  USING (
    SELECT site_id, slug, id,
           ROW_NUMBER() OVER (PARTITION BY site_id, slug ORDER BY updated_at DESC NULLS LAST, created_at DESC) AS rn
    FROM public.products
    WHERE site_id = denver_site_id
  ) d
  WHERE p.id = d.id AND d.rn > 1;

END $$;

-- Verify
SELECT slug, name, category
FROM public.products
WHERE site_id = (SELECT id FROM public.sites WHERE domain = 'denverinfra.com' LIMIT 1)
ORDER BY slug;