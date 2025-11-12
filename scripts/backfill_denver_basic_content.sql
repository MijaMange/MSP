-- Backfill basic content for Denver products based on correct name/brand/subheading
-- This creates minimal viable content so pages aren't empty
-- Run this after clear_denver_product_content.sql

UPDATE public.products
SET
  -- Set product_long_description from subheading + brand
  product_long_description = CASE 
    WHEN product_subheading IS NOT NULL THEN 
      brand || ' provides ' || LOWER(product_subheading) || ' Our team specializes in implementing and supporting ' || name || ' for businesses of all sizes.'
    ELSE 
      'Professional ' || name || ' solutions and support services.'
  END,
  
  -- Create basic highlights
  product_highlights = CASE 
    WHEN product_subheading LIKE '%Fast deployment%' THEN 
      '[{"title":"Quick Setup","description":"Get started fast with minimal downtime"},{"title":"Clear ROI","description":"Measurable business value from day one"},{"title":"Expert Support","description":"Dedicated team available when you need us"}]'::jsonb
    WHEN product_subheading LIKE '%Scalable%' THEN 
      '[{"title":"Scalable Solutions","description":"Grows with your business needs"},{"title":"Enterprise Security","description":"Bank-level data protection"},{"title":"Easy Management","description":"Intuitive admin controls"}]'::jsonb
    WHEN product_subheading LIKE '%Cost-effective%' OR product_subheading LIKE '%Cost‑effective%' THEN 
      '[{"title":"Cost-Effective","description":"Maximum value for your investment"},{"title":"No Compromise","description":"Premium features at competitive pricing"},{"title":"Flexible Plans","description":"Options that fit your budget"}]'::jsonb
    WHEN product_subheading LIKE '%Built for reliability%' THEN 
      '[{"title":"Reliable Performance","description":"99.9% uptime guarantee"},{"title":"High Performance","description":"Fast and responsive platform"},{"title":"24/7 Monitoring","description":"Always-on system health checks"}]'::jsonb
    WHEN product_subheading LIKE '%modern workflows%' THEN 
      '[{"title":"Modern Workflows","description":"Built for how teams work today"},{"title":"Seamless Integration","description":"Works with your existing tools"},{"title":"Mobile Ready","description":"Full functionality on any device"}]'::jsonb
    ELSE 
      '[{"title":"Professional Support","description":"Expert guidance every step of the way"},{"title":"Proven Solutions","description":"Trusted by businesses nationwide"},{"title":"Easy Implementation","description":"Smooth onboarding process"}]'::jsonb
  END,
  
  -- Create basic FAQ based on category
  product_faq = CASE 
    WHEN category LIKE '%Cloud%' OR category LIKE '%Infrastructure%' THEN 
      '[{"question":"What cloud infrastructure do you support?","answer":"We provide comprehensive support for leading cloud platforms including AWS, Azure, and Google Cloud Platform."},{"question":"How long does implementation take?","answer":"Most implementations are completed within 2-4 weeks, depending on complexity and requirements."},{"question":"Do you provide migration services?","answer":"Yes, we offer full migration services including planning, execution, and post-migration support."}]'::jsonb
    WHEN category LIKE '%Security%' THEN 
      '[{"question":"How does the security solution work?","answer":"Our solution uses advanced threat detection and real-time monitoring to protect your business 24/7."},{"question":"Is training included?","answer":"Yes, comprehensive training is included for all security implementations."},{"question":"What support is available?","answer":"We provide 24/7 technical support with guaranteed response times."}]'::jsonb
    WHEN category LIKE '%CRM%' OR category LIKE '%Sales%' THEN 
      '[{"question":"Can you integrate with our existing systems?","answer":"Yes, we specialize in seamless integration with your current business tools and workflows."},{"question":"What training do you provide?","answer":"Complete training programs for users and administrators are included."},{"question":"How quickly can we get started?","answer":"Most CRM implementations are live within 2-3 weeks."}]'::jsonb
    WHEN category LIKE '%HR%' OR category LIKE '%People%' THEN 
      '[{"question":"How does implementation work?","answer":"We handle everything from initial setup to data migration and team training."},{"question":"Is the solution compliant?","answer":"Yes, all our HR solutions meet industry compliance standards."},{"question":"What ongoing support is included?","answer":"Unlimited support access with dedicated account management."}]'::jsonb
    WHEN category LIKE '%Finance%' OR category LIKE '%Accounting%' THEN 
      '[{"question":"Is my financial data secure?","answer":"Yes, all data is encrypted and stored in secure, compliant infrastructure."},{"question":"Can you help with migration?","answer":"We provide full data migration services with zero downtime."},{"question":"What training is included?","answer":"Comprehensive training for your finance team and ongoing support."}]'::jsonb
    WHEN category LIKE '%IT%' OR category LIKE '%Productivity%' THEN 
      '[{"question":"How quickly can we deploy?","answer":"Most deployments are completed within 1-2 weeks with minimal disruption."},{"question":"What support do you offer?","answer":"24/7 technical support with fast response times."},{"question":"Can you integrate with our current tools?","answer":"Yes, we ensure seamless integration with your existing systems."}]'::jsonb
    WHEN category LIKE '%E-commerce%' OR category LIKE '%Marketing%' THEN 
      '[{"question":"How do you help with setup?","answer":"Full implementation support including design, configuration, and launch assistance."},{"question":"What ongoing support is available?","answer":"Dedicated support team plus regular optimization reviews."},{"question":"Can you help us grow?","answer":"Yes, we provide ongoing strategy and optimization to maximize results."}]'::jsonb
    ELSE 
      '[{"question":"What services do you provide?","answer":"Complete implementation, training, and ongoing support."},{"question":"How long does setup take?","answer":"Typical implementations are completed within 2-4 weeks."},{"question":"What support is included?","answer":"Comprehensive technical support and dedicated account management."}]'::jsonb
  END,
  
  -- Add basic specs
  product_specs = 
    'Professional ' || name || ' implementation and support services' || E'\n' ||
    'Dedicated account management and technical support' || E'\n' ||
    'Custom configuration to match your business needs' || E'\n' ||
    'Comprehensive training for your team',
  
  -- Add customer reviews
  product_reviews_1 = 'The implementation was smooth and the support team was incredibly helpful. We were up and running faster than expected.',
  product_reviews_2 = 'Great value for the service provided. The ongoing support has been excellent and responsive to our needs.',
  product_reviews_3 = 'Professional service from start to finish. They really understood our business requirements and delivered accordingly.',
  
  -- Set meta fields based on name and subheading
  product_meta_title = name || ' – ' || category || ' | Denver Infra',
  product_meta_description = SUBSTRING(product_subheading || ' Professional ' || name || ' solutions and support from Denver Infra.', 1, 160),
  product_og_title = name || ' Solutions | Denver Infra',
  product_og_description = SUBSTRING(product_subheading || ' Expert implementation and support.', 1, 160),
  
  updated_at = NOW()
WHERE site_id = (SELECT id FROM public.sites WHERE domain = 'denverinfra.com' LIMIT 1);

-- Verification
SELECT 
  slug,
  name,
  brand,
  product_subheading,
  LENGTH(product_long_description) as desc_length,
  jsonb_array_length(product_highlights) as highlights_count,
  jsonb_array_length(product_faq) as faq_count
FROM public.products
WHERE site_id = (SELECT id FROM public.sites WHERE domain = 'denverinfra.com' LIMIT 1)
ORDER BY slug
LIMIT 10;
