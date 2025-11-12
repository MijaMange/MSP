-- FINAL FIX: Set correct name, brand, and subheading based on slug
-- Source: Correct CSV mapping with slug → product data
-- This resets all product core fields to match their slug identity

WITH denver_site AS (
  SELECT id FROM public.sites WHERE domain = 'denverinfra.com' LIMIT 1
)

-- Amazon Web Services
UPDATE public.products SET
  name = 'Amazon Web Services',
  brand = 'Amazon Web Services',
  product_subheading = 'Fast deployment with clear ROI.',
  updated_at = NOW()
WHERE slug = 'amazon-web-services' AND site_id = (SELECT id FROM denver_site);

-- Atlassian Suite  
UPDATE public.products SET
  name = 'Atlassian Suite',
  brand = 'Atlassian',
  product_subheading = 'Scalable, secure, and easy to manage.',
  updated_at = NOW()
WHERE slug = 'atlassian-suite' AND site_id = (SELECT id FROM denver_site);

-- AWS Cloud Solutions
UPDATE public.products SET
  name = 'AWS Cloud Solutions',
  brand = 'Amazon Web Services',
  product_subheading = 'Enterprise-grade cloud infrastructure and managed services.',
  updated_at = NOW()
WHERE slug = 'aws-cloud-solutions' AND site_id = (SELECT id FROM denver_site);

-- BambooHR
UPDATE public.products SET
  name = 'BambooHR',
  brand = 'BambooHR',
  product_subheading = 'Optimized for modern workflows.',
  updated_at = NOW()
WHERE slug = 'bamboohr' AND site_id = (SELECT id FROM denver_site);

-- Barracuda Email Security
UPDATE public.products SET
  name = 'Barracuda Email Security',
  brand = 'Barracuda',
  product_subheading = 'Optimized for modern workflows.',
  updated_at = NOW()
WHERE slug = 'barracuda-email-security' AND site_id = (SELECT id FROM denver_site);

-- BigCommerce
UPDATE public.products SET
  name = 'BigCommerce',
  brand = 'BigCommerce',
  product_subheading = 'Cost‑effective without compromise.',
  updated_at = NOW()
WHERE slug = 'bigcommerce' AND site_id = (SELECT id FROM denver_site);

-- Bill.com
UPDATE public.products SET
  name = 'Bill.com',
  brand = 'Bill.com',
  product_subheading = 'Automated invoice processing, approvals, and payments.',
  updated_at = NOW()
WHERE slug = 'bill-com' AND site_id = (SELECT id FROM denver_site);

-- Box
UPDATE public.products SET
  name = 'Box',
  brand = 'Box',
  product_subheading = 'Optimized for modern workflows.',
  updated_at = NOW()
WHERE slug = 'box' AND site_id = (SELECT id FROM denver_site);

-- CrowdStrike Endpoint Protection
UPDATE public.products SET
  name = 'CrowdStrike Endpoint Protection',
  brand = 'CrowdStrike',
  product_subheading = 'Optimized for modern workflows.',
  updated_at = NOW()
WHERE slug = 'crowdstrike-endpoint-protection' AND site_id = (SELECT id FROM denver_site);

-- Deel
UPDATE public.products SET
  name = 'Deel',
  brand = 'Deel',
  product_subheading = 'Built for reliability and performance.',
  updated_at = NOW()
WHERE slug = 'deel' AND site_id = (SELECT id FROM denver_site);

-- Dropbox Business
UPDATE public.products SET
  name = 'Dropbox Business',
  brand = 'Dropbox',
  product_subheading = 'Fast deployment with clear ROI.',
  updated_at = NOW()
WHERE slug = 'dropbox-business' AND site_id = (SELECT id FROM denver_site);

-- Duo Security
UPDATE public.products SET
  name = 'Duo Security',
  brand = 'Cisco',
  product_subheading = 'Built for reliability and performance.',
  updated_at = NOW()
WHERE slug = 'duo-security' AND site_id = (SELECT id FROM denver_site);

-- Expensify
UPDATE public.products SET
  name = 'Expensify',
  brand = 'Expensify',
  product_subheading = 'Cost‑effective without compromise.',
  updated_at = NOW()
WHERE slug = 'expensify' AND site_id = (SELECT id FROM denver_site);

-- FreshBooks
UPDATE public.products SET
  name = 'FreshBooks',
  brand = 'FreshBooks',
  product_subheading = 'Scalable, secure, and easy to manage.',
  updated_at = NOW()
WHERE slug = 'freshbooks' AND site_id = (SELECT id FROM denver_site);

-- Google Cloud Platform
UPDATE public.products SET
  name = 'Google Cloud Platform',
  brand = 'Google',
  product_subheading = 'Cost‑effective without compromise.',
  updated_at = NOW()
WHERE slug = 'google-cloud-platform' AND site_id = (SELECT id FROM denver_site);

-- Google Workspace
UPDATE public.products SET
  name = 'Google Workspace',
  brand = 'Google',
  product_subheading = 'Fast deployment with clear ROI.',
  updated_at = NOW()
WHERE slug = 'google-workspace' AND site_id = (SELECT id FROM denver_site);

-- Greenhouse
UPDATE public.products SET
  name = 'Greenhouse',
  brand = 'Greenhouse',
  product_subheading = 'Optimized for modern workflows.',
  updated_at = NOW()
WHERE slug = 'greenhouse' AND site_id = (SELECT id FROM denver_site);

-- Gusto
UPDATE public.products SET
  name = 'Gusto',
  brand = 'Gusto',
  product_subheading = 'Fast deployment with clear ROI.',
  updated_at = NOW()
WHERE slug = 'gusto' AND site_id = (SELECT id FROM denver_site);

-- HubSpot CRM
UPDATE public.products SET
  name = 'HubSpot CRM',
  brand = 'HubSpot',
  product_subheading = 'Optimized for modern workflows.',
  updated_at = NOW()
WHERE slug = 'hubspot-crm' AND site_id = (SELECT id FROM denver_site);

-- HubSpot Marketing
UPDATE public.products SET
  name = 'HubSpot Marketing',
  brand = 'HubSpot',
  product_subheading = 'Cost‑effective without compromise.',
  updated_at = NOW()
WHERE slug = 'hubspot-marketing' AND site_id = (SELECT id FROM denver_site);

-- HubSpot Marketing Hub
UPDATE public.products SET
  name = 'HubSpot Marketing Hub',
  brand = 'HubSpot',
  product_subheading = 'Complete inbound marketing tools: email, landing pages, and automation.',
  updated_at = NOW()
WHERE slug = 'hubspot-marketing-hub' AND site_id = (SELECT id FROM denver_site);

-- Klaviyo
UPDATE public.products SET
  name = 'Klaviyo',
  brand = 'Klaviyo',
  product_subheading = 'Optimized for modern workflows.',
  updated_at = NOW()
WHERE slug = 'klaviyo' AND site_id = (SELECT id FROM denver_site);

-- Mailchimp
UPDATE public.products SET
  name = 'Mailchimp',
  brand = 'Mailchimp',
  product_subheading = 'Cost‑effective without compromise.',
  updated_at = NOW()
WHERE slug = 'mailchimp' AND site_id = (SELECT id FROM denver_site);

-- Microsoft 365
UPDATE public.products SET
  name = 'Microsoft 365',
  brand = 'Microsoft',
  product_subheading = 'Built for reliability and performance.',
  updated_at = NOW()
WHERE slug = 'microsoft-365' AND site_id = (SELECT id FROM denver_site);

-- Microsoft Azure
UPDATE public.products SET
  name = 'Microsoft Azure',
  brand = 'Microsoft',
  product_subheading = 'Scalable, secure, and easy to manage.',
  updated_at = NOW()
WHERE slug = 'microsoft-azure' AND site_id = (SELECT id FROM denver_site);

-- Microsoft Azure Security
UPDATE public.products SET
  name = 'Microsoft Azure Security',
  brand = 'Microsoft',
  product_subheading = 'Enterprise cloud platform with 200+ services for hybrid and multi-cloud.',
  updated_at = NOW()
WHERE slug = 'microsoft-azure-security' AND site_id = (SELECT id FROM denver_site);

-- Okta Identity Management
UPDATE public.products SET
  name = 'Okta Identity Management',
  brand = 'Okta',
  product_subheading = 'Optimized for modern workflows.',
  updated_at = NOW()
WHERE slug = 'okta-identity-management' AND site_id = (SELECT id FROM denver_site);

-- Pipedrive
UPDATE public.products SET
  name = 'Pipedrive',
  brand = 'Pipedrive',
  product_subheading = 'Fast deployment with clear ROI.',
  updated_at = NOW()
WHERE slug = 'pipedrive' AND site_id = (SELECT id FROM denver_site);

-- QuickBooks Online
UPDATE public.products SET
  name = 'QuickBooks Online',
  brand = 'Intuit',
  product_subheading = 'Built for reliability and performance.',
  updated_at = NOW()
WHERE slug = 'quickbooks-online' AND site_id = (SELECT id FROM denver_site);

-- Salesforce
UPDATE public.products SET
  name = 'Salesforce',
  brand = 'Salesforce',
  product_subheading = 'Fast deployment with clear ROI.',
  updated_at = NOW()
WHERE slug = 'salesforce' AND site_id = (SELECT id FROM denver_site);

-- Shopify
UPDATE public.products SET
  name = 'Shopify',
  brand = 'Shopify',
  product_subheading = 'Built for reliability and performance.',
  updated_at = NOW()
WHERE slug = 'shopify' AND site_id = (SELECT id FROM denver_site);

-- Slack
UPDATE public.products SET
  name = 'Slack',
  brand = 'Slack',
  product_subheading = 'Optimized for modern workflows.',
  updated_at = NOW()
WHERE slug = 'slack' AND site_id = (SELECT id FROM denver_site);

-- Stronglink Email Security
UPDATE public.products SET
  name = 'Stronglink Email Security',
  brand = 'Stronglink',
  product_subheading = 'Fast deployment with clear ROI.',
  updated_at = NOW()
WHERE slug = 'stronglink-email-security' AND site_id = (SELECT id FROM denver_site);

-- Workday
UPDATE public.products SET
  name = 'Workday',
  brand = 'Workday',
  product_subheading = 'Fast deployment with clear ROI.',
  updated_at = NOW()
WHERE slug = 'workday' AND site_id = (SELECT id FROM denver_site);

-- Xero
UPDATE public.products SET
  name = 'Xero',
  brand = 'Xero',
  product_subheading = 'Built for reliability and performance.',
  updated_at = NOW()
WHERE slug = 'xero' AND site_id = (SELECT id FROM denver_site);

-- Zoho CRM
UPDATE public.products SET
  name = 'Zoho CRM',
  brand = 'Zoho',
  product_subheading = 'Cost‑effective without compromise.',
  updated_at = NOW()
WHERE slug = 'zoho-crm' AND site_id = (SELECT id FROM denver_site);

-- Zoom
UPDATE public.products SET
  name = 'Zoom',
  brand = 'Zoom',
  product_subheading = 'Built for reliability and performance.',
  updated_at = NOW()
WHERE slug = 'zoom' AND site_id = (SELECT id FROM denver_site);

-- Verification: Show updated products
SELECT 
  slug,
  name,
  brand,
  product_subheading
FROM public.products
WHERE site_id = (SELECT id FROM denver_site)
ORDER BY slug;
