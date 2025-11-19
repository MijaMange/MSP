-- Populate unique CTA content for all denverinfra.com services
-- This script creates entry_kind='cta' entries with custom titles, descriptions, and button text

-- Stronglink Email Security
INSERT INTO public.entries (site_id, entry_kind, slug, content, created_at, updated_at)
VALUES (
  (SELECT id FROM public.sites WHERE domain = 'denverinfra.com' LIMIT 1),
  'cta',
  'stronglink-email-security',
  '{"title": "Stop Email Threats Before They Reach Your Team", "description": "Join thousands of businesses protecting their communications with Stronglink. Get enterprise-grade security without the complexity.", "button_text": "Get Protected Today"}'::jsonb,
  NOW(),
  NOW()
)
ON CONFLICT (site_id, entry_kind, slug) 
DO UPDATE SET 
  content = EXCLUDED.content,
  updated_at = NOW();

-- AWS Cloud
INSERT INTO public.entries (site_id, entry_kind, slug, content, created_at, updated_at)
VALUES (
  (SELECT id FROM public.sites WHERE domain = 'denverinfra.com' LIMIT 1),
  'cta',
  'aws-cloud',
  '{"title": "Scale Your Infrastructure with AWS", "description": "Join millions of businesses running on AWS. Get reliable, secure cloud infrastructure that grows with your business.", "button_text": "Start Your Cloud Journey"}'::jsonb,
  NOW(),
  NOW()
)
ON CONFLICT (site_id, entry_kind, slug) 
DO UPDATE SET 
  content = EXCLUDED.content,
  updated_at = NOW();

-- Microsoft Azure
INSERT INTO public.entries (site_id, entry_kind, slug, content, created_at, updated_at)
VALUES (
  (SELECT id FROM public.sites WHERE domain = 'denverinfra.com' LIMIT 1),
  'cta',
  'microsoft-azure',
  '{"title": "Build Your Future on Azure", "description": "Power your applications with Microsoft Azure. Get enterprise-grade cloud services with seamless integration to your existing tools.", "button_text": "Explore Azure Solutions"}'::jsonb,
  NOW(),
  NOW()
)
ON CONFLICT (site_id, entry_kind, slug) 
DO UPDATE SET 
  content = EXCLUDED.content,
  updated_at = NOW();

-- Google Cloud
INSERT INTO public.entries (site_id, entry_kind, slug, content, created_at, updated_at)
VALUES (
  (SELECT id FROM public.sites WHERE domain = 'denverinfra.com' LIMIT 1),
  'cta',
  'google-cloud',
  '{"title": "Innovate Faster with Google Cloud", "description": "Leverage Google''s infrastructure and AI capabilities. Build, deploy, and scale applications on the same platform that powers Google Search and YouTube.", "button_text": "Get Started with GCP"}'::jsonb,
  NOW(),
  NOW()
)
ON CONFLICT (site_id, entry_kind, slug) 
DO UPDATE SET 
  content = EXCLUDED.content,
  updated_at = NOW();

-- Salesforce
INSERT INTO public.entries (site_id, entry_kind, slug, content, created_at, updated_at)
VALUES (
  (SELECT id FROM public.sites WHERE domain = 'denverinfra.com' LIMIT 1),
  'cta',
  'salesforce',
  '{"title": "Transform Your Sales with Salesforce", "description": "Join 150,000+ companies using Salesforce to close more deals and build lasting customer relationships. Get the world''s #1 CRM platform.", "button_text": "Boost Your Sales Today"}'::jsonb,
  NOW(),
  NOW()
)
ON CONFLICT (site_id, entry_kind, slug) 
DO UPDATE SET 
  content = EXCLUDED.content,
  updated_at = NOW();

-- HubSpot
INSERT INTO public.entries (site_id, entry_kind, slug, content, created_at, updated_at)
VALUES (
  (SELECT id FROM public.sites WHERE domain = 'denverinfra.com' LIMIT 1),
  'cta',
  'hubspot',
  '{"title": "Grow Better with HubSpot", "description": "Join 184,000+ businesses using HubSpot to attract, engage, and delight customers. Get marketing, sales, and service tools in one powerful platform.", "button_text": "Start Growing Today"}'::jsonb,
  NOW(),
  NOW()
)
ON CONFLICT (site_id, entry_kind, slug) 
DO UPDATE SET 
  content = EXCLUDED.content,
  updated_at = NOW();

-- Zoho CRM
INSERT INTO public.entries (site_id, entry_kind, slug, content, created_at, updated_at)
VALUES (
  (SELECT id FROM public.sites WHERE domain = 'denverinfra.com' LIMIT 1),
  'cta',
  'zoho-crm',
  '{"title": "Streamline Your Customer Management", "description": "Join 250,000+ businesses using Zoho CRM to manage customer relationships effectively. Get powerful features at an affordable price.", "button_text": "Try Zoho CRM"}'::jsonb,
  NOW(),
  NOW()
)
ON CONFLICT (site_id, entry_kind, slug) 
DO UPDATE SET 
  content = EXCLUDED.content,
  updated_at = NOW();

-- Shopify
INSERT INTO public.entries (site_id, entry_kind, slug, content, created_at, updated_at)
VALUES (
  (SELECT id FROM public.sites WHERE domain = 'denverinfra.com' LIMIT 1),
  'cta',
  'shopify',
  '{"title": "Launch Your Online Store with Shopify", "description": "Join millions of entrepreneurs selling on Shopify. Get everything you need to start, run, and grow your ecommerce business.", "button_text": "Start Selling Today"}'::jsonb,
  NOW(),
  NOW()
)
ON CONFLICT (site_id, entry_kind, slug) 
DO UPDATE SET 
  content = EXCLUDED.content,
  updated_at = NOW();

-- BigCommerce
INSERT INTO public.entries (site_id, entry_kind, slug, content, created_at, updated_at)
VALUES (
  (SELECT id FROM public.sites WHERE domain = 'denverinfra.com' LIMIT 1),
  'cta',
  'bigcommerce',
  '{"title": "Build Your Enterprise Ecommerce with BigCommerce", "description": "Power your online store with BigCommerce. Get enterprise-grade features without the enterprise cost or complexity.", "button_text": "Explore BigCommerce"}'::jsonb,
  NOW(),
  NOW()
)
ON CONFLICT (site_id, entry_kind, slug) 
DO UPDATE SET 
  content = EXCLUDED.content,
  updated_at = NOW();

-- Klaviyo
INSERT INTO public.entries (site_id, entry_kind, slug, content, created_at, updated_at)
VALUES (
  (SELECT id FROM public.sites WHERE domain = 'denverinfra.com' LIMIT 1),
  'cta',
  'klaviyo',
  '{"title": "Personalize Your Marketing with Klaviyo", "description": "Join 130,000+ brands using Klaviyo to deliver personalized email and SMS experiences. Turn customer data into revenue.", "button_text": "Start Personalizing"}'::jsonb,
  NOW(),
  NOW()
)
ON CONFLICT (site_id, entry_kind, slug) 
DO UPDATE SET 
  content = EXCLUDED.content,
  updated_at = NOW();

-- QuickBooks Online
INSERT INTO public.entries (site_id, entry_kind, slug, content, created_at, updated_at)
VALUES (
  (SELECT id FROM public.sites WHERE domain = 'denverinfra.com' LIMIT 1),
  'cta',
  'quickbooks-online',
  '{"title": "Simplify Your Accounting with QuickBooks", "description": "Join millions of small businesses managing their finances with QuickBooks. Get organized, save time, and make smarter business decisions.", "button_text": "Get Started with QuickBooks"}'::jsonb,
  NOW(),
  NOW()
)
ON CONFLICT (site_id, entry_kind, slug) 
DO UPDATE SET 
  content = EXCLUDED.content,
  updated_at = NOW();

-- Bill.com
INSERT INTO public.entries (site_id, entry_kind, slug, content, created_at, updated_at)
VALUES (
  (SELECT id FROM public.sites WHERE domain = 'denverinfra.com' LIMIT 1),
  'cta',
  'billcom',
  '{"title": "Automate Your AP and AR with Bill.com", "description": "Join 400,000+ businesses automating their accounts payable and receivable. Save time, reduce errors, and improve cash flow.", "button_text": "Automate Your Finances"}'::jsonb,
  NOW(),
  NOW()
)
ON CONFLICT (site_id, entry_kind, slug) 
DO UPDATE SET 
  content = EXCLUDED.content,
  updated_at = NOW();

-- Expensify
INSERT INTO public.entries (site_id, entry_kind, slug, content, created_at, updated_at)
VALUES (
  (SELECT id FROM public.sites WHERE domain = 'denverinfra.com' LIMIT 1),
  'cta',
  'expensify',
  '{"title": "Eliminate Expense Reports with Expensify", "description": "Join 10 million users who have simplified expense management. Scan receipts, track spending, and get reimbursed faster.", "button_text": "Try Expensify Free"}'::jsonb,
  NOW(),
  NOW()
)
ON CONFLICT (site_id, entry_kind, slug) 
DO UPDATE SET 
  content = EXCLUDED.content,
  updated_at = NOW();

-- FreshBooks
INSERT INTO public.entries (site_id, entry_kind, slug, content, created_at, updated_at)
VALUES (
  (SELECT id FROM public.sites WHERE domain = 'denverinfra.com' LIMIT 1),
  'cta',
  'freshbooks',
  '{"title": "Invoice Faster with FreshBooks", "description": "Join thousands of small business owners using FreshBooks for invoicing and accounting. Get paid faster and stay organized.", "button_text": "Start Invoicing Today"}'::jsonb,
  NOW(),
  NOW()
)
ON CONFLICT (site_id, entry_kind, slug) 
DO UPDATE SET 
  content = EXCLUDED.content,
  updated_at = NOW();

-- BambooHR
INSERT INTO public.entries (site_id, entry_kind, slug, content, created_at, updated_at)
VALUES (
  (SELECT id FROM public.sites WHERE domain = 'denverinfra.com' LIMIT 1),
  'cta',
  'bamboohr',
  '{"title": "Empower Your People with BambooHR", "description": "Join 30,000+ companies using BambooHR to manage their most important asset—their people. Get HR software that employees actually love.", "button_text": "Transform Your HR"}'::jsonb,
  NOW(),
  NOW()
)
ON CONFLICT (site_id, entry_kind, slug) 
DO UPDATE SET 
  content = EXCLUDED.content,
  updated_at = NOW();

-- Workday
INSERT INTO public.entries (site_id, entry_kind, slug, content, created_at, updated_at)
VALUES (
  (SELECT id FROM public.sites WHERE domain = 'denverinfra.com' LIMIT 1),
  'cta',
  'workday',
  '{"title": "Modernize Your Enterprise HR with Workday", "description": "Join Fortune 500 companies using Workday for human capital management. Get unified HR, finance, and planning in one platform.", "button_text": "Discover Workday"}'::jsonb,
  NOW(),
  NOW()
)
ON CONFLICT (site_id, entry_kind, slug) 
DO UPDATE SET 
  content = EXCLUDED.content,
  updated_at = NOW();

-- Deel
INSERT INTO public.entries (site_id, entry_kind, slug, content, created_at, updated_at)
VALUES (
  (SELECT id FROM public.sites WHERE domain = 'denverinfra.com' LIMIT 1),
  'cta',
  'deel',
  '{"title": "Hire Globally with Deel", "description": "Join 20,000+ companies using Deel to hire, pay, and manage international teams. Simplify global compliance and payroll.", "button_text": "Go Global with Deel"}'::jsonb,
  NOW(),
  NOW()
)
ON CONFLICT (site_id, entry_kind, slug) 
DO UPDATE SET 
  content = EXCLUDED.content,
  updated_at = NOW();

-- Greenhouse
INSERT INTO public.entries (site_id, entry_kind, slug, content, created_at, updated_at)
VALUES (
  (SELECT id FROM public.sites WHERE domain = 'denverinfra.com' LIMIT 1),
  'cta',
  'greenhouse',
  '{"title": "Hire Better with Greenhouse", "description": "Join 7,000+ companies using Greenhouse to build great teams. Get structured hiring that reduces bias and improves outcomes.", "button_text": "Improve Your Hiring"}'::jsonb,
  NOW(),
  NOW()
)
ON CONFLICT (site_id, entry_kind, slug) 
DO UPDATE SET 
  content = EXCLUDED.content,
  updated_at = NOW();

-- Microsoft 365
INSERT INTO public.entries (site_id, entry_kind, slug, content, created_at, updated_at)
VALUES (
  (SELECT id FROM public.sites WHERE domain = 'denverinfra.com' LIMIT 1),
  'cta',
  'microsoft-365',
  '{"title": "Boost Productivity with Microsoft 365", "description": "Join millions of organizations using Microsoft 365 to work smarter. Get Office apps, cloud storage, and collaboration tools in one place.", "button_text": "Get Microsoft 365"}'::jsonb,
  NOW(),
  NOW()
)
ON CONFLICT (site_id, entry_kind, slug) 
DO UPDATE SET 
  content = EXCLUDED.content,
  updated_at = NOW();

-- Google Workspace
INSERT INTO public.entries (site_id, entry_kind, slug, content, created_at, updated_at)
VALUES (
  (SELECT id FROM public.sites WHERE domain = 'denverinfra.com' LIMIT 1),
  'cta',
  'google-workspace',
  '{"title": "Collaborate Seamlessly with Google Workspace", "description": "Join 9 million businesses using Google Workspace. Get Gmail, Drive, Docs, and Meet with enterprise-grade security.", "button_text": "Start Collaborating"}'::jsonb,
  NOW(),
  NOW()
)
ON CONFLICT (site_id, entry_kind, slug) 
DO UPDATE SET 
  content = EXCLUDED.content,
  updated_at = NOW();

-- Slack
INSERT INTO public.entries (site_id, entry_kind, slug, content, created_at, updated_at)
VALUES (
  (SELECT id FROM public.sites WHERE domain = 'denverinfra.com' LIMIT 1),
  'cta',
  'slack',
  '{"title": "Connect Your Team with Slack", "description": "Join 10 million daily active users on Slack. Get organized communication that brings your team together, wherever they work.", "button_text": "Get Started with Slack"}'::jsonb,
  NOW(),
  NOW()
)
ON CONFLICT (site_id, entry_kind, slug) 
DO UPDATE SET 
  content = EXCLUDED.content,
  updated_at = NOW();

-- Monday.com
INSERT INTO public.entries (site_id, entry_kind, slug, content, created_at, updated_at)
VALUES (
  (SELECT id FROM public.sites WHERE domain = 'denverinfra.com' LIMIT 1),
  'cta',
  'mondaycom',
  '{"title": "Manage Work Your Way with Monday.com", "description": "Join 180,000+ customers using Monday.com for project management. Get a flexible platform that adapts to your workflow.", "button_text": "Try Monday.com"}'::jsonb,
  NOW(),
  NOW()
)
ON CONFLICT (site_id, entry_kind, slug) 
DO UPDATE SET 
  content = EXCLUDED.content,
  updated_at = NOW();

-- Dropbox
INSERT INTO public.entries (site_id, entry_kind, slug, content, created_at, updated_at)
VALUES (
  (SELECT id FROM public.sites WHERE domain = 'denverinfra.com' LIMIT 1),
  'cta',
  'dropbox',
  '{"title": "Keep Everything in Sync with Dropbox", "description": "Join 700 million users storing and sharing files with Dropbox. Get secure cloud storage that works across all your devices.", "button_text": "Start Using Dropbox"}'::jsonb,
  NOW(),
  NOW()
)
ON CONFLICT (site_id, entry_kind, slug) 
DO UPDATE SET 
  content = EXCLUDED.content,
  updated_at = NOW();

-- Box
INSERT INTO public.entries (site_id, entry_kind, slug, content, created_at, updated_at)
VALUES (
  (SELECT id FROM public.sites WHERE domain = 'denverinfra.com' LIMIT 1),
  'cta',
  'box',
  '{"title": "Secure Your Content with Box", "description": "Join 100,000+ organizations using Box for secure content management. Get enterprise-grade security with seamless collaboration.", "button_text": "Explore Box Solutions"}'::jsonb,
  NOW(),
  NOW()
)
ON CONFLICT (site_id, entry_kind, slug) 
DO UPDATE SET 
  content = EXCLUDED.content,
  updated_at = NOW();

-- Okta
INSERT INTO public.entries (site_id, entry_kind, slug, content, created_at, updated_at)
VALUES (
  (SELECT id FROM public.sites WHERE domain = 'denverinfra.com' LIMIT 1),
  'cta',
  'okta',
  '{"title": "Protect Your Identity with Okta", "description": "Join 17,000+ organizations using Okta for identity and access management. Get secure, seamless access to all your applications.", "button_text": "Secure Your Access"}'::jsonb,
  NOW(),
  NOW()
)
ON CONFLICT (site_id, entry_kind, slug) 
DO UPDATE SET 
  content = EXCLUDED.content,
  updated_at = NOW();

-- CrowdStrike
INSERT INTO public.entries (site_id, entry_kind, slug, content, created_at, updated_at)
VALUES (
  (SELECT id FROM public.sites WHERE domain = 'denverinfra.com' LIMIT 1),
  'cta',
  'crowdstrike',
  '{"title": "Stop Breaches with CrowdStrike", "description": "Join thousands of enterprises using CrowdStrike Falcon for endpoint protection. Get AI-powered security that stops attacks before they happen.", "button_text": "Protect Your Endpoints"}'::jsonb,
  NOW(),
  NOW()
)
ON CONFLICT (site_id, entry_kind, slug) 
DO UPDATE SET 
  content = EXCLUDED.content,
  updated_at = NOW();

-- Mailchimp
INSERT INTO public.entries (site_id, entry_kind, slug, content, created_at, updated_at)
VALUES (
  (SELECT id FROM public.sites WHERE domain = 'denverinfra.com' LIMIT 1),
  'cta',
  'mailchimp',
  '{"title": "Grow Your Audience with Mailchimp", "description": "Join millions of businesses using Mailchimp for email marketing. Get tools to create, send, and track campaigns that drive results.", "button_text": "Start Marketing Today"}'::jsonb,
  NOW(),
  NOW()
)
ON CONFLICT (site_id, entry_kind, slug) 
DO UPDATE SET 
  content = EXCLUDED.content,
  updated_at = NOW();

-- Verification query
SELECT 
  slug, 
  content->>'title' as cta_title,
  content->>'button_text' as button_text
FROM public.entries 
WHERE 
  site_id = (SELECT id FROM public.sites WHERE domain = 'denverinfra.com' LIMIT 1)
  AND entry_kind = 'cta'
ORDER BY slug;
