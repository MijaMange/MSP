-- scripts/auto_realign_denver_products.sql
-- Auto-detect and realign mismatched product content for denverinfra.com
-- 1) Preview suspected mismatches based on brand/name keywords in content
-- 2) Optionally APPLY the realignment to copy content to the correct slug
-- Safe to run multiple times; updates only when a confident match is found

-- STEP 0: Pick site
WITH site AS (
  SELECT id FROM public.sites WHERE domain = 'denverinfra.com' LIMIT 1
),
-- STEP 1: Define brand/slug map with useful keywords (extend as needed)
brand_map AS (
  SELECT * FROM (
    VALUES
      ('amazon-web-services',       'Amazon Web Services', ARRAY['Amazon Web Services','AWS','EC2','S3']::text[]),
      ('aws-cloud-solutions',       'AWS Cloud Solutions', ARRAY['AWS Cloud Solutions','AWS','Amazon Web Services']::text[]),
      ('atlassian-suite',           'Atlassian Suite',     ARRAY['Atlassian','Jira','Confluence']::text[]),
      ('bamboohr',                  'BambooHR',            ARRAY['BambooHR']::text[]),
      ('barracuda-email-security',  'Barracuda Email Security', ARRAY['Barracuda']::text[]),
      ('bigcommerce',               'BigCommerce',         ARRAY['BigCommerce']::text[]),
      ('bill-com',                  'Bill.com',            ARRAY['Bill.com']::text[]),
      ('box',                       'Box',                 ARRAY['Box']::text[]),
      ('crowdstrike-endpoint-protection','CrowdStrike Endpoint Protection', ARRAY['CrowdStrike']::text[]),
      ('deel',                      'Deel',                ARRAY['Deel']::text[]),
      ('dropbox-business',          'Dropbox Business',    ARRAY['Dropbox']::text[]),
      ('duo-security',              'Duo Security',        ARRAY['Duo Security','Cisco Duo']::text[]),
      ('expensify',                 'Expensify',           ARRAY['Expensify']::text[]),
      ('freshbooks',                'FreshBooks',          ARRAY['FreshBooks']::text[]),
      ('google-cloud-platform',     'Google Cloud Platform', ARRAY['Google Cloud Platform','GCP']::text[]),
      ('google-workspace',          'Google Workspace',    ARRAY['Google Workspace','G Suite']::text[]),
      ('greenhouse',                'Greenhouse',          ARRAY['Greenhouse']::text[]),
      ('gusto',                     'Gusto',               ARRAY['Gusto']::text[]),
      ('hubspot-crm',               'HubSpot CRM',         ARRAY['HubSpot CRM','HubSpot']::text[]),
      ('hubspot-marketing',         'HubSpot Marketing',   ARRAY['HubSpot Marketing']::text[]),
      ('hubspot-marketing-hub',     'HubSpot Marketing Hub', ARRAY['HubSpot Marketing Hub']::text[]),
      ('microsoft-365',             'Microsoft 365',       ARRAY['Microsoft 365','Office 365']::text[]), 
      ('microsoft-azure',           'Microsoft Azure',     ARRAY['Microsoft Azure','Azure']::text[]),
      ('okta-identity-management',  'Okta Identity Management', ARRAY['Okta']::text[]),
      ('pipedrive',                 'Pipedrive',           ARRAY['Pipedrive']::text[]),
      ('quickbooks-online',         'QuickBooks Online',   ARRAY['QuickBooks']::text[]),
      ('salesforce',                'Salesforce',          ARRAY['Salesforce']::text[]),
      ('shopify',                   'Shopify',             ARRAY['Shopify']::text[]),
      ('xero',                      'Xero',                ARRAY['Xero']::text[]),
      ('zoho-crm',                  'Zoho CRM',            ARRAY['Zoho CRM','Zoho']::text[])
  ) AS t(slug, canonical_name, keywords)
),
-- STEP 2: Detect which row currently contains content that mentions a brand different from its own slug
content_matches AS (
  SELECT 
    p.id,
    p.slug,
    p.name,
    p.brand,
    p.product_subheading,
    p.product_long_description,
    bm.slug AS target_slug,
    bm.canonical_name,
    -- Confidence score: count of keyword hits
    (
      SELECT COUNT(1)
      FROM unnest(bm.keywords) kw
      WHERE (
        p.product_subheading ILIKE '%'||kw||'%' OR 
        p.product_long_description ILIKE '%'||kw||'%'
      )
    ) AS hits
  FROM public.products p
  JOIN site s ON p.site_id = s.id
  JOIN brand_map bm 
    ON (
      -- Hit if any keyword is present in content
      EXISTS (
        SELECT 1 FROM unnest(bm.keywords) kw
        WHERE (
          p.product_subheading ILIKE '%'||kw||'%' OR 
          p.product_long_description ILIKE '%'||kw||'%'
        )
      )
    )
),
-- STEP 3: Keep confident mismatches only (not already on the correct slug)
confident_mismatches AS (
  SELECT *, ROW_NUMBER() OVER (PARTITION BY target_slug ORDER BY hits DESC) AS rnk
  FROM content_matches
  WHERE slug <> target_slug AND hits >= 1
),
-- STEP 4: Choose the best source row per target
best_source AS (
  SELECT * FROM confident_mismatches WHERE rnk = 1
)
-- PREVIEW: See what will be copied where (FROM -> TO)
SELECT 
  src.slug AS from_slug,
  src.name AS from_name,
  src.hits AS confidence_hits,
  bm.slug AS to_slug,
  bm.canonical_name AS to_name,
  SUBSTRING(src.product_subheading,1,80) AS subheading_preview,
  SUBSTRING(src.product_long_description,1,120) AS description_preview
FROM best_source src
JOIN brand_map bm ON bm.slug = src.target_slug
ORDER BY to_slug;

-- ==========================
-- STEP 5 (OPTIONAL): APPLY
-- Uncomment the UPDATE block below to copy content to the correct slugs.
-- Review the PREVIEW result above first!
-- ==========================
/*
WITH site AS (
  SELECT id FROM public.sites WHERE domain = 'denverinfra.com' LIMIT 1
),
brand_map AS (
  SELECT * FROM (
    VALUES
      ('amazon-web-services',       'Amazon Web Services', ARRAY['Amazon Web Services','AWS','EC2','S3']::text[]),
      ('aws-cloud-solutions',       'AWS Cloud Solutions', ARRAY['AWS Cloud Solutions','AWS','Amazon Web Services']::text[]),
      ('atlassian-suite',           'Atlassian Suite',     ARRAY['Atlassian','Jira','Confluence']::text[]),
      ('bamboohr',                  'BambooHR',            ARRAY['BambooHR']::text[]),
      ('barracuda-email-security',  'Barracuda Email Security', ARRAY['Barracuda']::text[]),
      ('bigcommerce',               'BigCommerce',         ARRAY['BigCommerce']::text[]),
      ('bill-com',                  'Bill.com',            ARRAY['Bill.com']::text[]),
      ('box',                       'Box',                 ARRAY['Box']::text[]),
      ('crowdstrike-endpoint-protection','CrowdStrike Endpoint Protection', ARRAY['CrowdStrike']::text[]),
      ('deel',                      'Deel',                ARRAY['Deel']::text[]),
      ('dropbox-business',          'Dropbox Business',    ARRAY['Dropbox']::text[]),
      ('duo-security',              'Duo Security',        ARRAY['Duo Security','Cisco Duo']::text[]),
      ('expensify',                 'Expensify',           ARRAY['Expensify']::text[]),
      ('freshbooks',                'FreshBooks',          ARRAY['FreshBooks']::text[]),
      ('google-cloud-platform',     'Google Cloud Platform', ARRAY['Google Cloud Platform','GCP']::text[]),
      ('google-workspace',          'Google Workspace',    ARRAY['Google Workspace','G Suite']::text[]),
      ('greenhouse',                'Greenhouse',          ARRAY['Greenhouse']::text[]),
      ('gusto',                     'Gusto',               ARRAY['Gusto']::text[]),
      ('hubspot-crm',               'HubSpot CRM',         ARRAY['HubSpot CRM','HubSpot']::text[]),
      ('hubspot-marketing',         'HubSpot Marketing',   ARRAY['HubSpot Marketing']::text[]),
      ('hubspot-marketing-hub',     'HubSpot Marketing Hub', ARRAY['HubSpot Marketing Hub']::text[]),
      ('microsoft-365',             'Microsoft 365',       ARRAY['Microsoft 365','Office 365']::text[]), 
      ('microsoft-azure',           'Microsoft Azure',     ARRAY['Microsoft Azure','Azure']::text[]),
      ('okta-identity-management',  'Okta Identity Management', ARRAY['Okta']::text[]),
      ('pipedrive',                 'Pipedrive',           ARRAY['Pipedrive']::text[]),
      ('quickbooks-online',         'QuickBooks Online',   ARRAY['QuickBooks']::text[]),
      ('salesforce',                'Salesforce',          ARRAY['Salesforce']::text[]),
      ('shopify',                   'Shopify',             ARRAY['Shopify']::text[]),
      ('xero',                      'Xero',                ARRAY['Xero']::text[]),
      ('zoho-crm',                  'Zoho CRM',            ARRAY['Zoho CRM','Zoho']::text[])
  ) AS t(slug, canonical_name, keywords)
),
content_matches AS (
  SELECT 
    p.id,
    p.slug,
    p.name,
    p.brand,
    p.product_subheading,
    p.product_setup,
    p.product_highlights,
    p.product_specs,
    p.product_long_description,
    p.product_faq,
    p.product_reviews_1,
    p.product_reviews_2,
    p.product_reviews_3,
    p.product_geo_delivery,
    p.product_policy_trust,
    p.product_meta_title,
    p.product_meta_description,
    p.product_og_title,
    p.product_og_description,
    bm.slug AS target_slug,
    bm.canonical_name,
    (
      SELECT COUNT(1)
      FROM unnest(bm.keywords) kw
      WHERE (
        p.product_subheading ILIKE '%'||kw||'%' OR 
        p.product_long_description ILIKE '%'||kw||'%'
      )
    ) AS hits
  FROM public.products p
  JOIN site s ON p.site_id = s.id
  JOIN brand_map bm 
    ON (
      EXISTS (
        SELECT 1 FROM unnest(bm.keywords) kw
        WHERE (
          p.product_subheading ILIKE '%'||kw||'%' OR 
          p.product_long_description ILIKE '%'||kw||'%'
        )
      )
    )
),
confident_mismatches AS (
  SELECT *, ROW_NUMBER() OVER (PARTITION BY target_slug ORDER BY hits DESC) AS rnk
  FROM content_matches
  WHERE slug <> target_slug AND hits >= 1
),
best_source AS (
  SELECT * FROM confident_mismatches WHERE rnk = 1
),
updated AS (
  UPDATE public.products tgt
  SET
    name = bm.canonical_name,
    brand = bm.canonical_name,
    product_subheading = src.product_subheading,
    product_setup = src.product_setup,
    product_highlights = src.product_highlights,
    product_specs = src.product_specs,
    product_long_description = src.product_long_description,
    product_faq = src.product_faq,
    product_reviews_1 = src.product_reviews_1,
    product_reviews_2 = src.product_reviews_2,
    product_reviews_3 = src.product_reviews_3,
    product_geo_delivery = src.product_geo_delivery,
    product_policy_trust = src.product_policy_trust,
    product_meta_title = src.product_meta_title,
    product_meta_description = src.product_meta_description,
    product_og_title = src.product_og_title,
    product_og_description = src.product_og_description,
    updated_at = NOW()
  FROM best_source src
  JOIN brand_map bm ON bm.slug = src.target_slug
  JOIN site s ON tgt.site_id = s.id
  WHERE tgt.slug = src.target_slug
  RETURNING tgt.slug AS to_slug, src.slug AS from_slug, bm.canonical_name AS applied_name
)
SELECT * FROM updated ORDER BY to_slug;
*/
