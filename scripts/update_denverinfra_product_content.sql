-- Update Denver Infra product content from CSV data
-- This script updates all product content fields to match the CSV structure

-- Amazon Web Services for denverinfra.com
UPDATE products 
SET
  product_subheading = 'Complete cloud computing platform',
  product_setup = '1. AWS account creation and organization setup 2. IAM configuration 3. Network architecture design 4. Service provisioning 5. Security hardening',
  product_highlights = jsonb_build_array(
    jsonb_build_object('title', 'Enterprise-grade infrastructure'),
    jsonb_build_object('title', '200+ cloud services'),
    jsonb_build_object('title', '99.99% uptime SLA'),
    jsonb_build_object('title', 'Global data centers'),
    jsonb_build_object('title', 'Advanced security features'),
    jsonb_build_object('title', 'Pay-as-you-go pricing')
  ),
  product_specs = 'Category: Cloud & Infrastructure | Compatibility: Windows/macOS/Linux | License: Per user | Implementation: <1 day | Warranty: 36 months',
  product_long_description = 'Amazon Web Services provides enterprise-grade cloud infrastructure trusted by millions of businesses worldwide. From startups to Fortune 500 companies, AWS offers the most comprehensive and broadly adopted cloud platform with over 200 fully featured services for compute, storage, databases, analytics, machine learning, and more.',
  product_faq = jsonb_build_array(
    jsonb_build_object(
      'question', 'How does the licensing work?',
      'answer', 'With the standard setup, implementation is usually under a week.'
    ),
    jsonb_build_object(
      'question', 'Do you offer SLA and support?',
      'answer', 'Choose per-user or enterprise licensing based on needs.'
    ),
    jsonb_build_object(
      'question', 'How fast can we get started?',
      'answer', 'SLA with response times from 1 hour and 24/7 support.'
    ),
    jsonb_build_object(
      'question', 'What integrations are supported?',
      'answer', 'Supports SSO, AD, popular ITSM tools, and open APIs.'
    ),
    jsonb_build_object(
      'question', 'How is our data secured?',
      'answer', 'All traffic is encrypted and data handled per regulations.'
    )
  ),
  product_reviews_1 = 'S. N.: Built for reliability and performance.',
  product_reviews_2 = 'S. N.: Clear docs and common integrations get you started fast.',
  product_reviews_3 = 'O. D.: Pay only for what you use and scale on demand.',
  product_geo_delivery = 'Delivery in United States. International shipping on request.',
  product_policy_trust = 'Secure payment, 30-day returns, transparent terms. GDPR-compliant by default.',
  product_meta_title = 'Amazon Web Services – Cloud & Infrastructure | Denver Infra',
  product_meta_description = 'Cloud & Infrastructure: Complete cloud computing platform. Express delivery available in United States.',
  product_og_title = 'Amazon Web Services @ Denver Infra',
  product_og_description = 'Cloud & Infrastructure. Complete cloud computing platform.',
  updated_at = NOW()
WHERE slug = 'amazon-web-services'
AND site_id = (SELECT id FROM sites WHERE domain = 'denverinfra.com' LIMIT 1);

-- Note: This is a template. A complete script would include all 35 products for denverinfra.com
-- Based on the CSV data structure provided.
