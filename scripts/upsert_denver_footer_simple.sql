-- Update Denver Infra footer to remove Services link
-- This also simplifies the footer structure

INSERT INTO entries (site_id, kind, slug, data)
SELECT 
  s.id as site_id,
  'footer' as kind,
  'default' as slug,
  jsonb_build_object(
    'companyName', 'Denver Infra',
    'description', 'Enterprise technology solutions for modern businesses.',
    'contactInfo', jsonb_build_object(
      'phone', '+1 (303) 555-0100',
      'email', 'contact@denverinfra.com',
      'address', '1234 Tech Center Drive, Denver, CO 80202'
    ),
    'socialLinks', jsonb_build_object(
      'linkedin', 'https://linkedin.com/company/denverinfra',
      'twitter', 'https://twitter.com/denverinfra'
    ),
    'copyright', '© 2025 Denver Infra. All rights reserved.'
  ) as data
FROM sites s
WHERE s.domain = 'denverinfra.com'
ON CONFLICT (site_id, kind, slug) 
DO UPDATE SET data = EXCLUDED.data;
