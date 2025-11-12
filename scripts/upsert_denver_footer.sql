-- scripts/upsert_denver_footer.sql
-- Footer information for Denver Infra
-- Safe to run multiple times.

INSERT INTO public.entries (site_id, kind, slug, data, weight, active)
VALUES (
  '369ea937-2da2-4735-b32c-a09bd514a6da',
  'footer',
  'default',
  jsonb_build_object(
    'companyName', 'Denver Infra',
    'description', 'Your trusted partner for enterprise technology solutions. We help businesses implement and optimize the best software and cloud services.',
    'contactInfo', jsonb_build_object(
      'address', '1234 Tech Boulevard, Denver, CO 80202',
      'phone', '+1 (303) 555-0100',
      'email', 'info@denverinfra.com'
    ),
    'quickLinks', jsonb_build_array(
      jsonb_build_object('label', 'Products', 'href', '/products'),
      jsonb_build_object('label', 'Services', 'href', '/services'),
      jsonb_build_object('label', 'About Us', 'href', '/about'),
      jsonb_build_object('label', 'Contact', 'href', '/contact')
    ),
    'legalLinks', jsonb_build_array(
      jsonb_build_object('label', 'Privacy Policy', 'href', '/privacy'),
      jsonb_build_object('label', 'Terms of Service', 'href', '/terms')
    ),
    'socialLinks', jsonb_build_object(
      'linkedin', 'https://www.linkedin.com/company/denverinfra',
      'twitter', 'https://twitter.com/denverinfra'
    ),
    'copyright', '© 2025 Denver Infra. All rights reserved.'
  ),
  0,
  true
)
ON CONFLICT (site_id, kind, slug) DO UPDATE
SET data = jsonb_strip_nulls(public.entries.data || EXCLUDED.data),
    active = true;

-- Verification
SELECT kind, slug, jsonb_pretty(data) as footer_data
FROM public.entries
WHERE site_id = '369ea937-2da2-4735-b32c-a09bd514a6da'
  AND kind = 'footer'
  AND slug = 'default';
