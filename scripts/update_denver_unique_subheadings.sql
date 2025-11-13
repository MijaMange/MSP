-- Update all denverinfra.com products with unique product_subheading values
-- This ensures no two products share the same generic subheading

DO $$
DECLARE
  denver_site_id UUID;
BEGIN
  -- Get the site_id for denverinfra.com
  SELECT id INTO denver_site_id FROM public.sites WHERE domain = 'denverinfra.com' LIMIT 1;

  -- Security Solutions
  UPDATE public.products SET product_subheading = 'Advanced email security solution protecting against phishing, malware, and data breaches with AI-powered threat detection.' WHERE site_id = denver_site_id AND slug = 'stronglink-email-security';

  -- CRM & Sales
  UPDATE public.products SET product_subheading = 'Complete platform for marketing, sales, and customer service with powerful automation and analytics.' WHERE site_id = denver_site_id AND slug = 'hubspot-crm';
  UPDATE public.products SET product_subheading = 'The world''s #1 CRM platform trusted by 150,000+ companies to grow customer relationships and drive revenue.' WHERE site_id = denver_site_id AND slug = 'salesforce';
  UPDATE public.products SET product_subheading = 'All-in-one CRM suite with sales, marketing, and support tools designed for businesses of all sizes.' WHERE site_id = denver_site_id AND slug = 'zoho-crm';

  -- IT & Productivity
  UPDATE public.products SET product_subheading = 'Productivity suite trusted by billions with email, docs, drive, calendar, and collaboration tools.' WHERE site_id = denver_site_id AND slug = 'google-workspace';
  UPDATE public.products SET product_subheading = 'Communication platform for modern teams with channels, messaging, calls, and workflow automation.' WHERE site_id = denver_site_id AND slug = 'slack';
  UPDATE public.products SET product_subheading = 'Complete productivity solution with Office apps, Teams, Exchange, and enterprise-grade security.' WHERE site_id = denver_site_id AND slug = 'microsoft-365';
  UPDATE public.products SET product_subheading = 'Work operating system for teams to run projects and workflows with visual boards and automation.' WHERE site_id = denver_site_id AND slug = 'monday';
  UPDATE public.products SET product_subheading = 'Secure cloud storage and file sharing with advanced collaboration and content management features.' WHERE site_id = denver_site_id AND slug = 'dropbox-business';

  -- E-commerce & Marketing
  UPDATE public.products SET product_subheading = 'Powerful e-commerce platform trusted by millions of merchants worldwide to sell online and in-person.' WHERE site_id = denver_site_id AND slug = 'shopify';
  UPDATE public.products SET product_subheading = 'All-in-one marketing platform for email campaigns, automation, landing pages, and audience management.' WHERE site_id = denver_site_id AND slug = 'mailchimp';

  -- Cloud & Infrastructure
  UPDATE public.products SET product_subheading = 'Enterprise cloud infrastructure and managed services with global reach and comprehensive solutions.' WHERE site_id = denver_site_id AND slug = 'aws-cloud-solutions';
  UPDATE public.products SET product_subheading = 'Enterprise cloud computing platform with integrated services for compute, storage, AI, and analytics.' WHERE site_id = denver_site_id AND slug = 'google-cloud-platform';
  UPDATE public.products SET product_subheading = 'Enterprise cloud platform with AI, machine learning, IoT, and hybrid cloud capabilities.' WHERE site_id = denver_site_id AND slug = 'microsoft-azure-security';

  -- Finance & Accounting
  UPDATE public.products SET product_subheading = 'Expense management and corporate card platform that makes spending easy to control and reporting automatic.' WHERE site_id = denver_site_id AND slug = 'expensify';

  -- HR & People
  UPDATE public.products SET product_subheading = 'All-in-one HR software for small and medium businesses with hiring, onboarding, and people management.' WHERE site_id = denver_site_id AND slug = 'bamboohr';
  UPDATE public.products SET product_subheading = 'Enterprise cloud applications for finance, HR, and planning with real-time insights and unified data.' WHERE site_id = denver_site_id AND slug = 'workday';

END $$;

-- Verify the updates
SELECT 
  slug,
  name,
  category,
  SUBSTRING(product_subheading, 1, 80) || '...' as subheading_preview,
  CASE 
    WHEN product_subheading IS NULL THEN '❌ Missing'
    WHEN product_subheading IN (
      'Fast deployment with clear ROI.',
      'Scalable, secure, and easy to manage.',
      'Cost‑effective without compromise.',
      'Optimized for modern workflows.',
      'Built for reliability and performance.'
    ) THEN '⚠️ Generic'
    ELSE '✅ Unique'
  END as status
FROM public.products
WHERE site_id = (SELECT id FROM public.sites WHERE domain = 'denverinfra.com' LIMIT 1)
ORDER BY category, name;
