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
  UPDATE public.products SET product_subheading = 'Next-generation endpoint protection with AI-driven threat detection, real-time response, and cloud-native architecture.' WHERE site_id = denver_site_id AND slug = 'crowdstrike-endpoint-protection';
  UPDATE public.products SET product_subheading = 'Zero-trust network access with multi-factor authentication for secure remote access to your infrastructure.' WHERE site_id = denver_site_id AND slug = 'duo-security';
  UPDATE public.products SET product_subheading = 'Cloud-native identity and access management platform with single sign-on and adaptive authentication.' WHERE site_id = denver_site_id AND slug = 'okta';
  UPDATE public.products SET product_subheading = 'Comprehensive email and web security gateway protecting organizations from advanced cyber threats.' WHERE site_id = denver_site_id AND slug = 'barracuda';

  -- CRM & Sales
  UPDATE public.products SET product_subheading = 'Complete platform for marketing, sales, and customer service with powerful automation and analytics.' WHERE site_id = denver_site_id AND slug = 'hubspot-crm';
  UPDATE public.products SET product_subheading = 'The world''s #1 CRM platform trusted by 150,000+ companies to grow customer relationships and drive revenue.' WHERE site_id = denver_site_id AND slug = 'salesforce';
  UPDATE public.products SET product_subheading = 'All-in-one CRM suite with sales, marketing, and support tools designed for businesses of all sizes.' WHERE site_id = denver_site_id AND slug = 'zoho-crm';
  UPDATE public.products SET product_subheading = 'Sales CRM focused on pipeline management with intuitive interface and smart automation features.' WHERE site_id = denver_site_id AND slug = 'pipedrive';

  -- IT & Productivity
  UPDATE public.products SET product_subheading = 'Productivity suite trusted by billions with email, docs, drive, calendar, and collaboration tools.' WHERE site_id = denver_site_id AND slug = 'google-workspace';
  UPDATE public.products SET product_subheading = 'Communication platform for modern teams with channels, messaging, calls, and workflow automation.' WHERE site_id = denver_site_id AND slug = 'slack';
  UPDATE public.products SET product_subheading = 'Complete productivity solution with Office apps, Teams, Exchange, and enterprise-grade security.' WHERE site_id = denver_site_id AND slug = 'microsoft-365';
  UPDATE public.products SET product_subheading = 'Work operating system for teams to run projects and workflows with visual boards and automation.' WHERE site_id = denver_site_id AND slug = 'monday';
  UPDATE public.products SET product_subheading = 'Secure cloud storage and file sharing with advanced collaboration and content management features.' WHERE site_id = denver_site_id AND slug = 'dropbox-business';
  UPDATE public.products SET product_subheading = 'Collaborative project management suite with wikis, issue tracking, and agile boards for modern teams.' WHERE site_id = denver_site_id AND slug = 'atlassian-suite';

  -- E-commerce & Marketing
  UPDATE public.products SET product_subheading = 'Powerful e-commerce platform trusted by millions of merchants worldwide to sell online and in-person.' WHERE site_id = denver_site_id AND slug = 'shopify';
  UPDATE public.products SET product_subheading = 'All-in-one marketing platform for email campaigns, automation, landing pages, and audience management.' WHERE site_id = denver_site_id AND slug = 'mailchimp';
  UPDATE public.products SET product_subheading = 'Flexible e-commerce platform for growing businesses with customizable features and multi-channel selling.' WHERE site_id = denver_site_id AND slug = 'bigcommerce';
  UPDATE public.products SET product_subheading = 'E-commerce email and SMS marketing platform with advanced segmentation and personalization for online stores.' WHERE site_id = denver_site_id AND slug = 'klaviyo';

  -- Cloud & Infrastructure
  UPDATE public.products SET product_subheading = 'Enterprise cloud infrastructure and managed services with global reach and comprehensive solutions.' WHERE site_id = denver_site_id AND slug = 'aws-cloud-solutions';
  UPDATE public.products SET product_subheading = 'Enterprise cloud computing platform with integrated services for compute, storage, AI, and analytics.' WHERE site_id = denver_site_id AND slug = 'google-cloud-platform';
  UPDATE public.products SET product_subheading = 'Enterprise cloud platform with AI, machine learning, IoT, and hybrid cloud capabilities.' WHERE site_id = denver_site_id AND slug = 'microsoft-azure-security';

  -- Finance & Accounting
  UPDATE public.products SET product_subheading = 'Expense management and corporate card platform that makes spending easy to control and reporting automatic.' WHERE site_id = denver_site_id AND slug = 'expensify';
  UPDATE public.products SET product_subheading = 'Cloud accounting software for small businesses with invoicing, expense tracking, and financial reporting.' WHERE site_id = denver_site_id AND slug = 'xero';
  UPDATE public.products SET product_subheading = 'Industry-leading accounting software with payroll, inventory, and comprehensive financial management tools.' WHERE site_id = denver_site_id AND slug = 'quickbooks';
  UPDATE public.products SET product_subheading = 'Automated accounts payable and receivable platform streamlining invoice processing and payments.' WHERE site_id = denver_site_id AND slug = 'billcom';
  UPDATE public.products SET product_subheading = 'Simple accounting and invoicing software designed specifically for self-employed professionals and freelancers.' WHERE site_id = denver_site_id AND slug = 'freshbooks';

  -- HR & People
  UPDATE public.products SET product_subheading = 'All-in-one HR software for small and medium businesses with hiring, onboarding, and people management.' WHERE site_id = denver_site_id AND slug = 'bamboohr';
  UPDATE public.products SET product_subheading = 'Enterprise cloud applications for finance, HR, and planning with real-time insights and unified data.' WHERE site_id = denver_site_id AND slug = 'workday';
  UPDATE public.products SET product_subheading = 'Modern hiring platform with applicant tracking, interview scheduling, and collaborative recruitment tools.' WHERE site_id = denver_site_id AND slug = 'greenhouse';
  UPDATE public.products SET product_subheading = 'All-in-one payroll, benefits, and HR platform designed for growing businesses and startups.' WHERE site_id = denver_site_id AND slug = 'gusto';
  UPDATE public.products SET product_subheading = 'Global payroll and compliance platform for hiring and managing remote teams across 150+ countries.' WHERE site_id = denver_site_id AND slug = 'deel';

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
