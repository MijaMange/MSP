-- Fix Denver Infra theme colors - remove purple, use professional blue
-- This updates the theme entry to use clean blue shades instead of purple

UPDATE public.entries
SET data = jsonb_set(
  COALESCE(data, '{}'::jsonb),
  '{colors}',
  '{
    "background": "#ffffff",
    "foreground": "#1e293b",
    "border": "#e2e8f0",
    "input": "#e2e8f0",
    "ring": "#3b82f6",
    "primary": "#3b82f6",
    "secondary": "#f1f5f9",
    "muted": "#f8fafc",
    "accent": "#2563eb",
    "card": "#ffffff",
    "popover": "#ffffff"
  }'::jsonb
),
updated_at = NOW()
WHERE 
  site_id = (SELECT id FROM public.sites WHERE domain = 'denverinfra.com' LIMIT 1)
  AND kind = 'theme';

-- If no theme entry exists, create one
INSERT INTO public.entries (site_id, kind, slug, data, created_at, updated_at)
SELECT 
  id as site_id,
  'theme' as kind,
  'default-theme' as slug,
  '{
    "colors": {
      "background": "#ffffff",
      "foreground": "#1e293b",
      "border": "#e2e8f0",
      "input": "#e2e8f0",
      "ring": "#3b82f6",
      "primary": "#3b82f6",
      "secondary": "#f1f5f9",
      "muted": "#f8fafc",
      "accent": "#2563eb",
      "card": "#ffffff",
      "popover": "#ffffff"
    }
  }'::jsonb as data,
  NOW() as created_at,
  NOW() as updated_at
FROM public.sites 
WHERE domain = 'denverinfra.com'
  AND NOT EXISTS (
    SELECT 1 FROM public.entries e
    WHERE e.site_id = sites.id AND e.kind = 'theme'
  );

-- Verify the theme
SELECT 
  kind,
  slug,
  data->'colors'->>'primary' as primary_color,
  data->'colors' as all_colors
FROM public.entries
WHERE 
  site_id = (SELECT id FROM public.sites WHERE domain = 'denverinfra.com' LIMIT 1)
  AND kind = 'theme';
