-- Update Denver Infra hero title
UPDATE entries
SET data = jsonb_set(
  COALESCE(data, '{}'::jsonb),
  '{hero_title}',
  '"Technology That Scales With Your Business"',
  true
)
WHERE kind = 'settings'
  AND slug = 'default'
  AND site_id IN (
    SELECT id FROM sites WHERE domain = 'denverinfra.com'
  );
