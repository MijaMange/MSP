-- Populate hero CTA button text for all Denver Infra services
-- Uses kind = 'hero_cta' and simpler structure (just button_text)

DO $$
DECLARE
  site_uuid UUID;
BEGIN
  -- Get denverinfra.com site ID
  SELECT id INTO site_uuid FROM public.sites WHERE domain = 'denverinfra.com' LIMIT 1;

  IF site_uuid IS NULL THEN
    RAISE EXCEPTION 'denverinfra.com site not found';
  END IF;

  -- Insert hero CTA entries for all services
  INSERT INTO public.entries (site_id, slug, kind, data, updated_at)
  VALUES
    -- Cloud Infrastructure
    (site_uuid, 'aws-cloud', 'hero_cta', '{"button_text": "Start Building on AWS"}'::jsonb, NOW()),
    (site_uuid, 'microsoft-azure', 'hero_cta', '{"button_text": "Deploy on Azure"}'::jsonb, NOW()),
    (site_uuid, 'google-cloud', 'hero_cta', '{"button_text": "Get Started with GCP"}'::jsonb, NOW()),
    
    -- IT & Productivity
    (site_uuid, 'google-workspace', 'hero_cta', '{"button_text": "Switch to Workspace"}'::jsonb, NOW()),
    (site_uuid, 'microsoft-365', 'hero_cta', '{"button_text": "Upgrade to Microsoft 365"}'::jsonb, NOW()),
    (site_uuid, 'slack', 'hero_cta', '{"button_text": "Start Collaborating"}'::jsonb, NOW()),
    (site_uuid, 'monday', 'hero_cta', '{"button_text": "Try monday.com"}'::jsonb, NOW()),
    (site_uuid, 'dropbox', 'hero_cta', '{"button_text": "Get Dropbox Business"}'::jsonb, NOW()),
    
    -- CRM & Sales
    (site_uuid, 'salesforce', 'hero_cta', '{"button_text": "Start with Salesforce"}'::jsonb, NOW()),
    (site_uuid, 'hubspot', 'hero_cta', '{"button_text": "Grow with HubSpot"}'::jsonb, NOW()),
    (site_uuid, 'zoho', 'hero_cta', '{"button_text": "Try Zoho CRM"}'::jsonb, NOW()),
    (site_uuid, 'mailchimp', 'hero_cta', '{"button_text": "Start Marketing"}'::jsonb, NOW()),
    
    -- E-Commerce
    (site_uuid, 'shopify', 'hero_cta', '{"button_text": "Start Your Store"}'::jsonb, NOW()),
    (site_uuid, 'bigcommerce', 'hero_cta', '{"button_text": "Launch Your Business"}'::jsonb, NOW()),
    
    -- HR & People
    (site_uuid, 'workday', 'hero_cta', '{"button_text": "Transform HR"}'::jsonb, NOW()),
    (site_uuid, 'bamboohr', 'hero_cta', '{"button_text": "Simplify HR"}'::jsonb, NOW()),
    
    -- Finance
    (site_uuid, 'expensify', 'hero_cta', '{"button_text": "Automate Expenses"}'::jsonb, NOW()),
    
    -- Security
    (site_uuid, 'stronglink-email-security', 'hero_cta', '{"button_text": "Protect Your Email"}'::jsonb, NOW())
  
  ON CONFLICT (site_id, slug, kind) 
  DO UPDATE SET 
    data = EXCLUDED.data,
    updated_at = NOW();

  RAISE NOTICE 'Hero CTA entries populated successfully';
END $$;
