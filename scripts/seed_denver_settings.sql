-- scripts/seed_denver_settings.sql
-- Seeda settings entry för Denver Infra (logo, brandName, etc.)

INSERT INTO public.entries (site_id, kind, slug, data, weight, active)
VALUES (
  '369ea937-2da2-4735-b32c-a09bd514a6da'::uuid,
  'settings',
  'default',
  jsonb_build_object(
    'logoUrl', '/stronglink-logo.svg',
    'brandName', 'Denver Infrastructure'
  ),
  1,
  true
)
ON CONFLICT (site_id, kind, slug)
DO UPDATE SET
  data = EXCLUDED.data,
  active = true;

-- Verifiera
SELECT kind, slug, data
FROM public.entries
WHERE site_id = '369ea937-2da2-4735-b32c-a09bd514a6da'
  AND kind = 'settings'
ORDER BY slug;
