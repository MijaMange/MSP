-- ============================================================
-- Fixed UPSERT script for Denver Infra products
-- Kör detta i Supabase SQL Editor
-- ============================================================

-- Sätt site_id som variabel för enkelhet
DO $$
DECLARE
  denver_site_id uuid;
BEGIN
  -- Hämta site_id för denverinfra.com
  SELECT id INTO denver_site_id 
  FROM public.sites 
  WHERE domain = 'denverinfra.com' 
  LIMIT 1;

  -- Om site inte finns, skapa den
  IF denver_site_id IS NULL THEN
    INSERT INTO public.sites (domain, product, locale)
    VALUES ('denverinfra.com', 'msp', 'en-US')
    RETURNING id INTO denver_site_id;
  END IF;

  -- 1. CrowdStrike Endpoint Protection
  INSERT INTO public.products (
    site_id, name, brand, category, description, features, is_featured, sort_order
  ) VALUES (
    denver_site_id,
    'CrowdStrike Endpoint Protection',
    'CrowdStrike',
    'Security',
    'Cloud-native endpoint protection with AI-powered threat detection and response.',
    '["Next-gen antivirus", "Behavioral analysis", "Threat intelligence", "Zero-day protection"]'::jsonb,
    false,
    710
  )
  ON CONFLICT (site_id, slug) DO UPDATE SET
    name = EXCLUDED.name,
    brand = EXCLUDED.brand,
    category = EXCLUDED.category,
    description = EXCLUDED.description,
    features = EXCLUDED.features,
    is_featured = EXCLUDED.is_featured,
    sort_order = EXCLUDED.sort_order;

  -- 2. Bill.com
  INSERT INTO public.products (
    site_id, name, brand, category, description, features, is_featured, sort_order
  ) VALUES (
    denver_site_id,
    'Bill.com',
    'Bill.com',
    'Finance',
    'Automated accounts payable and receivable platform for businesses.',
    '["AP automation", "Invoice management", "Payment processing", "Approval workflows"]'::jsonb,
    false,
    720
  )
  ON CONFLICT (site_id, slug) DO UPDATE SET
    name = EXCLUDED.name,
    brand = EXCLUDED.brand,
    category = EXCLUDED.category,
    description = EXCLUDED.description,
    features = EXCLUDED.features,
    is_featured = EXCLUDED.is_featured,
    sort_order = EXCLUDED.sort_order;

  -- 3. FreshBooks
  INSERT INTO public.products (
    site_id, name, brand, category, description, features, is_featured, sort_order
  ) VALUES (
    denver_site_id,
    'FreshBooks',
    'FreshBooks',
    'Finance',
    'Cloud accounting software for small businesses and freelancers.',
    '["Invoicing", "Expense tracking", "Time tracking", "Financial reporting"]'::jsonb,
    false,
    730
  )
  ON CONFLICT (site_id, slug) DO UPDATE SET
    name = EXCLUDED.name,
    brand = EXCLUDED.brand,
    category = EXCLUDED.category,
    description = EXCLUDED.description,
    features = EXCLUDED.features,
    is_featured = EXCLUDED.is_featured,
    sort_order = EXCLUDED.sort_order;

  -- 4. Pipedrive
  INSERT INTO public.products (
    site_id, name, brand, category, description, features, is_featured, sort_order
  ) VALUES (
    denver_site_id,
    'Pipedrive',
    'Pipedrive',
    'CRM & Sales',
    'Sales-focused CRM designed to help small teams manage deals and leads.',
    '["Visual pipelines", "Activity reminders", "Email integration", "Sales reporting"]'::jsonb,
    false,
    750
  )
  ON CONFLICT (site_id, slug) DO UPDATE SET
    name = EXCLUDED.name,
    brand = EXCLUDED.brand,
    category = EXCLUDED.category,
    description = EXCLUDED.description,
    features = EXCLUDED.features,
    is_featured = EXCLUDED.is_featured,
    sort_order = EXCLUDED.sort_order;

  -- 5. Atlassian Suite
  INSERT INTO public.products (
    site_id, name, brand, category, description, features, is_featured, sort_order
  ) VALUES (
    denver_site_id,
    'Atlassian Suite',
    'Atlassian',
    'IT & Productivity',
    'Comprehensive suite including Jira, Confluence, and team collaboration tools.',
    '["Project management", "Documentation", "DevOps tools", "Team collaboration"]'::jsonb,
    false,
    760
  )
  ON CONFLICT (site_id, slug) DO UPDATE SET
    name = EXCLUDED.name,
    brand = EXCLUDED.brand,
    category = EXCLUDED.category,
    description = EXCLUDED.description,
    features = EXCLUDED.features,
    is_featured = EXCLUDED.is_featured,
    sort_order = EXCLUDED.sort_order;

  -- 6. Deel
  INSERT INTO public.products (
    site_id, name, brand, category, description, features, is_featured, sort_order
  ) VALUES (
    denver_site_id,
    'Deel',
    'Deel',
    'HR & People',
    'Global payroll and compliance platform for remote teams and contractors.',
    '["International payroll", "Contractor management", "Compliance automation", "Multi-currency"]'::jsonb,
    false,
    780
  )
  ON CONFLICT (site_id, slug) DO UPDATE SET
    name = EXCLUDED.name,
    brand = EXCLUDED.brand,
    category = EXCLUDED.category,
    description = EXCLUDED.description,
    features = EXCLUDED.features,
    is_featured = EXCLUDED.is_featured,
    sort_order = EXCLUDED.sort_order;

  -- 7. Klaviyo
  INSERT INTO public.products (
    site_id, name, brand, category, description, features, is_featured, sort_order
  ) VALUES (
    denver_site_id,
    'Klaviyo',
    'Klaviyo',
    'E-commerce',
    'Email and SMS marketing platform built for e-commerce businesses.',
    '["Email automation", "SMS campaigns", "Customer segmentation", "E-commerce analytics"]'::jsonb,
    false,
    830
  )
  ON CONFLICT (site_id, slug) DO UPDATE SET
    name = EXCLUDED.name,
    brand = EXCLUDED.brand,
    category = EXCLUDED.category,
    description = EXCLUDED.description,
    features = EXCLUDED.features,
    is_featured = EXCLUDED.is_featured,
    sort_order = EXCLUDED.sort_order;

  -- 8. Duo Security
  INSERT INTO public.products (
    site_id, name, brand, category, description, features, is_featured, sort_order
  ) VALUES (
    denver_site_id,
    'Duo Security',
    'Cisco',
    'Security',
    'Multi-factor authentication and secure access platform by Cisco.',
    '["Two-factor authentication", "Single sign-on", "Device trust", "Access policies"]'::jsonb,
    false,
    860
  )
  ON CONFLICT (site_id, slug) DO UPDATE SET
    name = EXCLUDED.name,
    brand = EXCLUDED.brand,
    category = EXCLUDED.category,
    description = EXCLUDED.description,
    features = EXCLUDED.features,
    is_featured = EXCLUDED.is_featured,
    sort_order = EXCLUDED.sort_order;

  -- 9. Barracuda Email Security
  INSERT INTO public.products (
    site_id, name, brand, category, description, features, is_featured, sort_order
  ) VALUES (
    denver_site_id,
    'Barracuda Email Security',
    'Barracuda',
    'Security',
    'Email protection against phishing, malware, and data loss.',
    '["Spam filtering", "Phishing protection", "Email encryption", "Data loss prevention"]'::jsonb,
    false,
    870
  )
  ON CONFLICT (site_id, slug) DO UPDATE SET
    name = EXCLUDED.name,
    brand = EXCLUDED.brand,
    category = EXCLUDED.category,
    description = EXCLUDED.description,
    features = EXCLUDED.features,
    is_featured = EXCLUDED.is_featured,
    sort_order = EXCLUDED.sort_order;

  -- 10. Xero
  INSERT INTO public.products (
    site_id, name, brand, category, description, features, is_featured, sort_order
  ) VALUES (
    denver_site_id,
    'Xero',
    'Xero',
    'Finance',
    'Cloud accounting software for small and medium-sized businesses.',
    '["Online accounting", "Invoicing", "Bank reconciliation", "Financial reporting"]'::jsonb,
    false,
    900
  )
  ON CONFLICT (site_id, slug) DO UPDATE SET
    name = EXCLUDED.name,
    brand = EXCLUDED.brand,
    category = EXCLUDED.category,
    description = EXCLUDED.description,
    features = EXCLUDED.features,
    is_featured = EXCLUDED.is_featured,
    sort_order = EXCLUDED.sort_order;

  -- 11. BigCommerce
  INSERT INTO public.products (
    site_id, name, brand, category, description, features, is_featured, sort_order
  ) VALUES (
    denver_site_id,
    'BigCommerce',
    'BigCommerce',
    'E-commerce',
    'Enterprise e-commerce platform with built-in features and scalability.',
    '["Multi-channel selling", "SEO tools", "Payment processing", "Advanced analytics"]'::jsonb,
    false,
    940
  )
  ON CONFLICT (site_id, slug) DO UPDATE SET
    name = EXCLUDED.name,
    brand = EXCLUDED.brand,
    category = EXCLUDED.category,
    description = EXCLUDED.description,
    features = EXCLUDED.features,
    is_featured = EXCLUDED.is_featured,
    sort_order = EXCLUDED.sort_order;

  -- 12. HubSpot Marketing
  INSERT INTO public.products (
    site_id, name, brand, category, description, features, is_featured, sort_order
  ) VALUES (
    denver_site_id,
    'HubSpot Marketing Hub',
    'HubSpot',
    'CRM & Sales',
    'Marketing automation platform with email, landing pages, and analytics.',
    '["Email marketing", "Landing pages", "Marketing automation", "Lead scoring"]'::jsonb,
    false,
    950
  )
  ON CONFLICT (site_id, slug) DO UPDATE SET
    name = EXCLUDED.name,
    brand = EXCLUDED.brand,
    category = EXCLUDED.category,
    description = EXCLUDED.description,
    features = EXCLUDED.features,
    is_featured = EXCLUDED.is_featured,
    sort_order = EXCLUDED.sort_order;

  -- 13. Okta Identity Management
  INSERT INTO public.products (
    site_id, name, brand, category, description, features, is_featured, sort_order
  ) VALUES (
    denver_site_id,
    'Okta Identity Management',
    'Okta',
    'Security',
    'Identity and access management with single sign-on and MFA.',
    '["Single sign-on", "Multi-factor authentication", "User provisioning", "API access management"]'::jsonb,
    false,
    960
  )
  ON CONFLICT (site_id, slug) DO UPDATE SET
    name = EXCLUDED.name,
    brand = EXCLUDED.brand,
    category = EXCLUDED.category,
    description = EXCLUDED.description,
    features = EXCLUDED.features,
    is_featured = EXCLUDED.is_featured,
    sort_order = EXCLUDED.sort_order;

  -- 14. Greenhouse
  INSERT INTO public.products (
    site_id, name, brand, category, description, features, is_featured, sort_order
  ) VALUES (
    denver_site_id,
    'Greenhouse',
    'Greenhouse',
    'HR & People',
    'Applicant tracking system and recruiting software for growing companies.',
    '["Applicant tracking", "Interview scheduling", "Candidate evaluation", "Recruiting analytics"]'::jsonb,
    false,
    1000
  )
  ON CONFLICT (site_id, slug) DO UPDATE SET
    name = EXCLUDED.name,
    brand = EXCLUDED.brand,
    category = EXCLUDED.category,
    description = EXCLUDED.description,
    features = EXCLUDED.features,
    is_featured = EXCLUDED.is_featured,
    sort_order = EXCLUDED.sort_order;

  -- 15. Gusto
  INSERT INTO public.products (
    site_id, name, brand, category, description, features, is_featured, sort_order
  ) VALUES (
    denver_site_id,
    'Gusto',
    'Gusto',
    'HR & People',
    'All-in-one payroll, benefits, and HR platform for small businesses.',
    '["Payroll processing", "Benefits administration", "Time tracking", "HR compliance"]'::jsonb,
    false,
    1010
  )
  ON CONFLICT (site_id, slug) DO UPDATE SET
    name = EXCLUDED.name,
    brand = EXCLUDED.brand,
    category = EXCLUDED.category,
    description = EXCLUDED.description,
    features = EXCLUDED.features,
    is_featured = EXCLUDED.is_featured,
    sort_order = EXCLUDED.sort_order;

END $$;

-- Verifiera resultat
SELECT 
  name,
  brand,
  category,
  slug,
  sort_order,
  is_featured
FROM public.products
WHERE site_id = (SELECT id FROM public.sites WHERE domain = 'denverinfra.com' LIMIT 1)
ORDER BY sort_order NULLS LAST, name;
