-- Add categories to all Denver products
-- Run this after fix_denver_correct_names.sql

-- Cloud Infrastructure
UPDATE public.products SET category = 'Cloud & Infrastructure' WHERE slug IN (
  'amazon-web-services',
  'aws-cloud-solutions',
  'google-cloud-platform',
  'microsoft-azure'
) AND site_id = (SELECT id FROM public.sites WHERE domain = 'denverinfra.com' LIMIT 1);

-- Security Solutions
UPDATE public.products SET category = 'Security Solutions' WHERE slug IN (
  'barracuda-email-security',
  'crowdstrike-endpoint-protection',
  'duo-security',
  'microsoft-azure-security',
  'okta-identity-management',
  'stronglink-email-security'
) AND site_id = (SELECT id FROM public.sites WHERE domain = 'denverinfra.com' LIMIT 1);

-- IT & Productivity
UPDATE public.products SET category = 'IT & Productivity' WHERE slug IN (
  'atlassian-suite',
  'box',
  'dropbox-business',
  'google-workspace',
  'microsoft-365',
  'slack',
  'zoom'
) AND site_id = (SELECT id FROM public.sites WHERE domain = 'denverinfra.com' LIMIT 1);

-- CRM & Sales
UPDATE public.products SET category = 'CRM & Sales' WHERE slug IN (
  'hubspot-crm',
  'hubspot-marketing',
  'hubspot-marketing-hub',
  'pipedrive',
  'salesforce',
  'zoho-crm'
) AND site_id = (SELECT id FROM public.sites WHERE domain = 'denverinfra.com' LIMIT 1);

-- HR & People
UPDATE public.products SET category = 'HR & People' WHERE slug IN (
  'bamboohr',
  'deel',
  'greenhouse',
  'gusto',
  'workday'
) AND site_id = (SELECT id FROM public.sites WHERE domain = 'denverinfra.com' LIMIT 1);

-- Finance & Accounting
UPDATE public.products SET category = 'Finance & Accounting' WHERE slug IN (
  'bill-com',
  'expensify',
  'freshbooks',
  'quickbooks-online',
  'xero'
) AND site_id = (SELECT id FROM public.sites WHERE domain = 'denverinfra.com' LIMIT 1);

-- E-commerce & Marketing
UPDATE public.products SET category = 'E-commerce & Marketing' WHERE slug IN (
  'bigcommerce',
  'klaviyo',
  'mailchimp',
  'shopify'
) AND site_id = (SELECT id FROM public.sites WHERE domain = 'denverinfra.com' LIMIT 1);

-- Verification
SELECT 
  slug,
  name,
  category,
  brand
FROM public.products
WHERE site_id = (SELECT id FROM public.sites WHERE domain = 'denverinfra.com' LIMIT 1)
ORDER BY category, name;
