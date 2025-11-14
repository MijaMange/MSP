-- Update Denver Infra info section and add hero text to settings
-- First, update info_section title and description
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

-- Then, add hero text fields to settings entry
UPDATE entries
SET data = jsonb_set(
  jsonb_set(
    COALESCE(data, '{}'::jsonb),
    '{hero_title}',
    '"Technology made simple"',
    true
  ),
  '{hero_subtitle}',
  '"Your complete partner for cloud infrastructure and enterprise solutions"',
  true
)
WHERE kind = 'settings'
  AND slug = 'default'
  AND site_id IN (
    SELECT id FROM sites WHERE domain = 'denverinfra.com'
  );
