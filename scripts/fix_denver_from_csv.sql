-- Fix Denver Infra products using CSV as source of truth
-- This script manually sets correct content for each product based on the CSV
-- Run this to reset all product content to the correct values

WITH denver_site_id AS (
  SELECT id FROM public.sites WHERE domain = 'denverinfra.com' LIMIT 1
)

-- Update each product with its correct content from CSV
-- BigCommerce
UPDATE public.products SET
  name = 'BigCommerce',
  brand = 'BigCommerce',
  product_subheading = 'Cost‑effective without compromise.',
  product_long_description = 'Amazon Web Services streamlines work across cloud infrastructure. Clear docs and common integrations get you started fast. Pay only for what you use and scale on demand. Simple rollout and low‑friction operations, even at scale. Security and logging are ready from day one.'
WHERE slug = 'bigcommerce' AND site_id = (SELECT id FROM denver_site_id);

-- Amazon Web Services
UPDATE public.products SET
  name = 'Amazon Web Services',
  brand = 'Amazon Web Services',
  product_subheading = 'Fast deployment with clear ROI.',
  product_long_description = 'HubSpot CRM streamlines work across crm & sales. Security first, with built‑in compliance and best practices. Simple rollout and low‑friction operations, even at scale. Clear docs and common integrations get you started fast.'
WHERE slug = 'amazon-web-services' AND site_id = (SELECT id FROM denver_site_id);

-- Atlassian Suite
UPDATE public.products SET
  name = 'Atlassian Suite',
  brand = 'Atlassian',
  product_subheading = 'Scalable, secure, and easy to manage.',
  product_long_description = 'Pipedrive streamlines work across crm & sales. Clear docs and common integrations get you started fast. Security first, with built‑in compliance and best practices.'
WHERE slug = 'atlassian-suite' AND site_id = (SELECT id FROM denver_site_id);

-- HubSpot CRM
UPDATE public.products SET
  name = 'HubSpot CRM',
  brand = 'HubSpot',
  product_subheading = 'Optimized for modern workflows.',
  product_long_description = 'Microsoft 365 streamlines work across it & productivity. Security first, with built‑in compliance and best practices. Pay only for what you use and scale on demand.'
WHERE slug = 'hubspot-crm' AND site_id = (SELECT id FROM denver_site_id);

-- Add more products as needed following the CSV pattern...

-- Verify changes
SELECT 
  slug,
  name,
  product_subheading,
  SUBSTRING(product_long_description, 1, 80) as description_preview
FROM public.products
WHERE site_id = (SELECT id FROM denver_site_id)
ORDER BY slug;
