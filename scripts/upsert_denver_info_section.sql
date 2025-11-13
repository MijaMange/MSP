-- Insert Denver Infra information section
-- Run this after adding info_section to entry_kind enum

INSERT INTO entries (site_id, kind, slug, data)
SELECT 
  s.id as site_id,
  'info_section' as kind,
  'home_about' as slug,
  jsonb_build_object(
    'title', 'Enterprise Technology Solutions',
    'description', 'We help businesses find and implement the right technology solutions for their needs - from cloud infrastructure to business software.',
    'cards', jsonb_build_array(
      jsonb_build_object(
        'icon', 'cloud',
        'title', 'Cloud Infrastructure',
        'description', 'AWS, Azure, and Google Cloud solutions for scalable infrastructure.'
      ),
      jsonb_build_object(
        'icon', 'security',
        'title', 'Security & Compliance',
        'description', 'Enterprise security solutions to protect your business.'
      ),
      jsonb_build_object(
        'icon', 'software',
        'title', 'Business Software',
        'description', 'CRM, HR, and productivity tools from leading providers.'
      )
    )
  ) as data
FROM sites s
WHERE s.domain = 'denverinfra.com'
ON CONFLICT (site_id, kind, slug) 
DO UPDATE SET data = EXCLUDED.data;
