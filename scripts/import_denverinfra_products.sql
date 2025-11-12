-- Import products for denverinfra.com from CSV structure
-- This is a sample based on the CSV data provided

WITH site AS (
  SELECT id FROM public.sites WHERE domain = 'denverinfra.com' LIMIT 1
)
INSERT INTO public.products (
  site_id,
  name,
  slug,
  brand,
  category,
  description,
  status,
  product_h1,
  product_subheading,
  product_setup,
  product_highlights,
  product_specs,
  product_long_description,
  product_faq,
  product_reviews_1,
  product_reviews_2,
  product_reviews_3,
  product_related,
  product_geo_delivery,
  product_policy_trust,
  meta_title,
  meta_description,
  og_title,
  og_description,
  featured,
  sort_order
)
SELECT
  site.id,
  'Box',
  'box',
  'Box',
  'Cloud & Infrastructure',
  'Optimized for modern workflows.',
  'active',
  'Box – cloud & infrastructure',
  'Optimized for modern workflows.',
  'Express delivery available in United States.',
  '["Performance: Horizontal scaling without downtime.", "Security: Works with your existing tools.", "Scalability: Automatic updates and patches.", "Compatibility: Built‑in protection and access controls.", "Support: Works with your existing tools."]'::jsonb,
  'Category: Cloud & Infrastructure; Compatibility: Windows/macOS/Linux; License: Per user; Implementation: <1 day; Warranty: 36 months',
  'Box streamlines work across cloud & infrastructure. Security and logging are ready from day one. Clear docs and common integrations get you started fast. Simple rollout and low‑friction operations, even at scale. Pay only for what you use and scale on demand.',
  '["Q: How does the licensing work? A: With the standard setup, implementation is usually under a week.", "Q: Do you offer SLA and support? A: Choose per‑user or enterprise licensing based on needs.", "Q: How fast can we get started? A: SLA with response times from 1 hour and 24/7 support.", "Q: What integrations are supported? A: SLA with response times from 1 hour and 24/7 support.", "Q: How is our data secured? A: Choose per‑user or enterprise licensing based on needs."]'::jsonb,
  'S. N.: Built for reliability and performance.',
  'S. N.: Clear docs and common integrations get you started fast.',
  'O. D.: Pay only for what you use and scale on demand.',
  'Expensify, FreshBooks, Google Workspace',
  'Delivery in United States. International shipping on request.',
  'Secure payment, 30‑day returns, transparent terms. GDPR‑compliant by default.',
  'Box – Cloud & Infrastructure | denverinfra.com',
  'Cloud & Infrastructure: Optimized for modern workflows. Express delivery available in United States.',
  'Box @ denverinfra.com',
  'Cloud & Infrastructure. Optimized for modern workflows.',
  true,
  1
FROM site
ON CONFLICT (site_id, slug) 
DO UPDATE SET
  name = EXCLUDED.name,
  brand = EXCLUDED.brand,
  category = EXCLUDED.category,
  description = EXCLUDED.description,
  status = EXCLUDED.status,
  product_h1 = EXCLUDED.product_h1,
  product_subheading = EXCLUDED.product_subheading,
  product_setup = EXCLUDED.product_setup,
  product_highlights = EXCLUDED.product_highlights,
  product_specs = EXCLUDED.product_specs,
  product_long_description = EXCLUDED.product_long_description,
  product_faq = EXCLUDED.product_faq,
  product_reviews_1 = EXCLUDED.product_reviews_1,
  product_reviews_2 = EXCLUDED.product_reviews_2,
  product_reviews_3 = EXCLUDED.product_reviews_3,
  product_related = EXCLUDED.product_related,
  product_geo_delivery = EXCLUDED.product_geo_delivery,
  product_policy_trust = EXCLUDED.product_policy_trust,
  meta_title = EXCLUDED.meta_title,
  meta_description = EXCLUDED.meta_description,
  og_title = EXCLUDED.og_title,
  og_description = EXCLUDED.og_description,
  featured = EXCLUDED.featured,
  sort_order = EXCLUDED.sort_order,
  updated_at = now();

-- Verify the import
SELECT id, slug, name, brand, category, product_h1, meta_title
FROM public.products
WHERE site_id = (SELECT id FROM public.sites WHERE domain = 'denverinfra.com' LIMIT 1)
ORDER BY sort_order;
