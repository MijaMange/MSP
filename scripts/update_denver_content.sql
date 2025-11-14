-- Update Denver Infra info section and add hero text to content
-- First, update info_section
UPDATE entries
SET data = jsonb_set(
  jsonb_set(
    data,
    '{title}',
    '"Professional Solutions for Your Business"'
  ),
  '{description}',
  '"Trusted enterprise software and cloud infrastructure solutions"'
)
WHERE kind = 'info_section'
  AND site_id IN (
    SELECT id FROM sites WHERE domain = 'denverinfra.com'
  );

-- Then, add hero text fields to site content if they don't exist
UPDATE entries
SET content = jsonb_set(
  jsonb_set(
    COALESCE(content, '{}'::jsonb),
    '{hero_title}',
    '"Technology made simple"',
    true
  ),
  '{hero_subtitle}',
  '"Your complete partner for cloud infrastructure and enterprise solutions"',
  true
)
WHERE kind = 'site'
  AND site_id IN (
    SELECT id FROM sites WHERE domain = 'denverinfra.com'
  );
