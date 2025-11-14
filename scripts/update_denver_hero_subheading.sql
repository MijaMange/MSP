-- Update Denver Infra hero subheading to simpler language
UPDATE entries
SET content = jsonb_set(
  content,
  '{site,hero_subheading}',
  '"Professional solutions tailored for your business"'
)
WHERE kind = 'site_content'
  AND (content->>'domain' = 'denverinfra.com' OR content->'site'->>'domain' = 'denverinfra.com');
