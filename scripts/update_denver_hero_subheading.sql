-- Update Denver Infra info section title and description to simpler language
UPDATE entries
SET content = jsonb_set(
  jsonb_set(
    content,
    '{info_section,title}',
    '"Professional Solutions for Your Business"'
  ),
  '{info_section,description}',
  '"Trusted enterprise software and cloud infrastructure solutions"'
)
WHERE kind = 'site'
  AND (content->>'domain' = 'denverinfra.com' OR content->'site'->>'domain' = 'denverinfra.com');
