-- Script to add category SEO content to entries table
-- This adds intro, description, FAQ, breadcrumbs, and schema for each category

-- Add 'category' to entry_kind enum if it doesn't exist
DO $$ 
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_enum 
    WHERE enumlabel = 'category' 
    AND enumtypid = 'public.entry_kind'::regtype
  ) THEN
    ALTER TYPE public.entry_kind ADD VALUE 'category';
  END IF;
END $$;

-- Insert/Update category content for Cloud & Infrastructure
INSERT INTO public.entries (
  site_id,
  entry_kind,
  slug,
  title,
  body,
  bullets,
  cta_label,
  cta_href,
  image_path,
  meta
) VALUES (
  (SELECT id FROM public.sites WHERE domain = 'denverinfra.com' LIMIT 1),
  'category',
  'cloud-infrastructure',
  'Cloud Infrastructure & Platform Services',
  'Transform your business with cutting-edge cloud infrastructure solutions. From AWS and Azure to Google Cloud Platform, we provide enterprise-grade cloud services that scale with your needs. Expert implementation, 24/7 support, and cost optimization included.',
  jsonb_build_array(
    'Enterprise cloud migration & deployment',
    'Multi-cloud strategy & management',
    '24/7 monitoring & support',
    'Cost optimization & governance',
    'Security & compliance built-in'
  ),
  'View Cloud Solutions',
  '/products?category=Cloud%20%26%20Infrastructure',
  '/categories/cloud-infrastructure.jpg',
  jsonb_build_object(
    'long_description', '<h2>Why Choose Cloud Infrastructure Solutions?</h2><p>In today''s digital landscape, cloud infrastructure is the backbone of modern business operations. Our comprehensive cloud solutions help organizations of all sizes leverage the power of AWS, Microsoft Azure, and Google Cloud Platform to drive innovation, reduce costs, and scale seamlessly.</p><h3>Benefits of Professional Cloud Services</h3><p>Moving to the cloud isn''t just about technology—it''s about transforming how your business operates. Our cloud infrastructure services include expert consultation, seamless migration, ongoing optimization, and round-the-clock support to ensure your cloud investment delivers maximum value.</p><h3>Complete Cloud Platform Coverage</h3><p>Whether you need compute power, storage solutions, networking capabilities, or advanced services like AI/ML, our cloud experts have you covered. We work with leading providers to deliver tailored solutions that match your specific requirements and budget.</p>',
    'faq', jsonb_build_array(
      jsonb_build_object('question', 'What cloud platforms do you support?', 'answer', 'We provide expert services for AWS, Microsoft Azure, and Google Cloud Platform. Our team is certified across all major cloud providers and can help you choose the best platform for your specific needs, or implement a multi-cloud strategy.'),
      jsonb_build_object('question', 'How long does cloud migration take?', 'answer', 'Migration timelines vary based on your infrastructure complexity and requirements. A typical migration can take anywhere from 2-12 weeks. We provide a detailed assessment and timeline during our initial consultation.'),
      jsonb_build_object('question', 'Will moving to the cloud save money?', 'answer', 'Most organizations see 20-40% cost savings within the first year through optimized resource allocation, reduced hardware costs, and improved operational efficiency. We provide cost analysis and optimization as part of our service.'),
      jsonb_build_object('question', 'Is cloud infrastructure secure?', 'answer', 'Yes. Leading cloud providers offer enterprise-grade security that often exceeds what most organizations can implement on-premises. We implement additional security layers, monitoring, and compliance controls tailored to your industry requirements.'),
      jsonb_build_object('question', 'Do you provide ongoing support?', 'answer', 'Absolutely. All our cloud infrastructure solutions include 24/7 monitoring, regular optimization reviews, security updates, and technical support to ensure your cloud environment runs smoothly and efficiently.')
    ),
    'breadcrumbs', jsonb_build_array(
      jsonb_build_object('label', 'Home', 'href', '/'),
      jsonb_build_object('label', 'Products', 'href', '/products'),
      jsonb_build_object('label', 'Cloud & Infrastructure', 'href', '/products?category=Cloud%20%26%20Infrastructure')
    ),
    'og_title', 'Cloud Infrastructure Solutions | Enterprise Cloud Services',
    'og_description', 'Expert cloud infrastructure services for AWS, Azure & Google Cloud. Migration, optimization & 24/7 support for modern businesses.',
    'meta_title', 'Cloud Infrastructure Solutions | AWS, Azure & GCP Services',
    'meta_description', 'Transform your business with professional cloud infrastructure services. Expert AWS, Azure & Google Cloud implementation, migration & support. Get started today.'
  )
)
ON CONFLICT (site_id, entry_kind, slug) 
DO UPDATE SET
  title = EXCLUDED.title,
  body = EXCLUDED.body,
  bullets = EXCLUDED.bullets,
  cta_label = EXCLUDED.cta_label,
  cta_href = EXCLUDED.cta_href,
  image_path = EXCLUDED.image_path,
  meta = EXCLUDED.meta,
  updated_at = NOW();

-- You can add more categories following the same pattern
-- Examples: CRM & Sales, E-commerce & Marketing, Finance & Accounting, etc.
