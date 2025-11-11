-- scripts/seed_denver_products.sql
-- Seeda produkter i public.products för Denver Infra

INSERT INTO public.products (
  site_id,
  slug,
  product_name,
  category,
  description,
  product_long_description,
  product_highlights,
  product_faq,
  is_featured,
  sort_order,
  product_meta_title,
  product_meta_description
)
VALUES
  -- Product 1: AWS Cloud Solutions
  (
    '369ea937-2da2-4735-b32c-a09bd514a6da'::uuid,
    'aws-cloud-solutions',
    'AWS Cloud Solutions',
    'Cloud & Infrastructure',
    'Enterprise-grade cloud infrastructure and managed services powered by Amazon Web Services.',
    'Build, deploy, and scale your applications with confidence using AWS cloud infrastructure. Our comprehensive managed services include EC2 compute instances, S3 storage, RDS databases, and CloudFront CDN. Enterprise-grade security, 99.99% uptime SLA, and 24/7 expert support included.',
    ARRAY[
      'Scalable compute with EC2 and Auto Scaling',
      'Secure data storage with S3 and Glacier',
      'Managed databases: RDS, DynamoDB, Aurora',
      'Global CDN with CloudFront',
      '24/7 monitoring and expert support'
    ],
    ARRAY[
      jsonb_build_object('question', 'What is included in AWS Cloud Solutions?', 'answer', 'Our AWS Cloud Solutions include compute (EC2), storage (S3), databases (RDS), networking (VPC), and content delivery (CloudFront). All services come with 24/7 monitoring and expert support.'),
      jsonb_build_object('question', 'How secure is AWS infrastructure?', 'answer', 'AWS provides enterprise-grade security with encryption at rest and in transit, DDoS protection, IAM access control, and compliance certifications including SOC 2, ISO 27001, and HIPAA.'),
      jsonb_build_object('question', 'What is the uptime guarantee?', 'answer', 'We provide 99.99% uptime SLA backed by AWS global infrastructure across multiple availability zones.')
    ]::jsonb[],
    true,
    10,
    'AWS Cloud Solutions - Enterprise Infrastructure | Denver Infra',
    'Scalable cloud infrastructure powered by AWS. EC2, S3, RDS, and more with 24/7 support and 99.99% uptime SLA.'
  ),

  -- Product 2: HubSpot CRM
  (
    '369ea937-2da2-4735-b32c-a09bd514a6da'::uuid,
    'hubspot-crm',
    'HubSpot CRM',
    'Sales & Marketing',
    'All-in-one CRM platform for sales, marketing automation, and customer service.',
    'Transform your sales and marketing with HubSpot CRM. Manage contacts, track deals, automate email campaigns, and deliver exceptional customer service—all in one platform. Includes marketing automation, sales pipeline management, live chat, and advanced analytics.',
    ARRAY[
      'Contact and deal management',
      'Email marketing automation',
      'Sales pipeline tracking',
      'Live chat and chatbots',
      'Advanced reporting and analytics',
      'Integrations with 1000+ apps'
    ],
    ARRAY[
      jsonb_build_object('question', 'Is HubSpot suitable for small businesses?', 'answer', 'Yes! HubSpot offers a free tier and scalable pricing plans perfect for businesses of all sizes. Start with basic CRM features and upgrade as you grow.'),
      jsonb_build_object('question', 'Can HubSpot integrate with our existing tools?', 'answer', 'HubSpot integrates with over 1,000 applications including Salesforce, Gmail, Slack, Shopify, and Microsoft Office 365.'),
      jsonb_build_object('question', 'What kind of support is included?', 'answer', 'All plans include email support, knowledge base access, and HubSpot Academy training. Premium plans include phone support and dedicated onboarding.')
    ]::jsonb[],
    true,
    20,
    'HubSpot CRM - Sales & Marketing Automation | Denver Infra',
    'All-in-one CRM for sales, marketing, and customer service. Automate workflows, track deals, and grow your business.'
  ),

  -- Product 3: Microsoft Azure Security
  (
    '369ea937-2da2-4735-b32c-a09bd514a6da'::uuid,
    'azure-security',
    'Microsoft Azure Security',
    'Security & Compliance',
    'Enterprise security solutions with Azure Active Directory, threat protection, and compliance tools.',
    'Protect your organization with Microsoft Azure Security services. Advanced threat protection, identity and access management with Azure AD, DDoS protection, and comprehensive compliance tools. Built-in AI-powered security analytics detect and respond to threats in real-time.',
    ARRAY[
      'Azure Active Directory for identity management',
      'Azure Security Center - unified security management',
      'Advanced Threat Protection (ATP)',
      'DDoS protection and firewall',
      'Compliance tools for GDPR, HIPAA, SOC 2',
      'Security Information and Event Management (SIEM)'
    ],
    ARRAY[
      jsonb_build_object('question', 'What compliance certifications does Azure Security support?', 'answer', 'Azure Security helps you meet compliance requirements for GDPR, HIPAA, SOC 2, ISO 27001, FedRAMP, and many other standards.'),
      jsonb_build_object('question', 'How does Azure protect against cyber threats?', 'answer', 'Azure uses AI-powered threat intelligence, behavioral analytics, and real-time monitoring to detect and respond to threats. Advanced Threat Protection identifies suspicious activity across your organization.'),
      jsonb_build_object('question', 'Can Azure Security integrate with on-premises systems?', 'answer', 'Yes, Azure Security solutions support hybrid cloud environments and can protect both cloud and on-premises resources.')
    ]::jsonb[],
    true,
    30,
    'Microsoft Azure Security - Enterprise Protection | Denver Infra',
    'Advanced security solutions with Azure AD, threat protection, and compliance tools. Protect your enterprise with AI-powered security.'
  )

ON CONFLICT (site_id, slug)
DO UPDATE SET
  product_name = EXCLUDED.product_name,
  category = EXCLUDED.category,
  description = EXCLUDED.description,
  product_long_description = EXCLUDED.product_long_description,
  product_highlights = EXCLUDED.product_highlights,
  product_faq = EXCLUDED.product_faq,
  is_featured = EXCLUDED.is_featured,
  sort_order = EXCLUDED.sort_order,
  product_meta_title = EXCLUDED.product_meta_title,
  product_meta_description = EXCLUDED.product_meta_description;

-- Verifiera
SELECT slug, product_name, category, is_featured, sort_order
FROM public.products
WHERE site_id = '369ea937-2da2-4735-b32c-a09bd514a6da'
ORDER BY sort_order;
