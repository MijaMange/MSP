-- scripts/upsert_denver_settings.sql
-- Idempotent UPSERT of default settings (logo + brandName) for Denver Infra
-- Safe to run multiple times.

INSERT INTO public.entries (site_id, kind, slug, data, weight, active)
VALUES (
  '369ea937-2da2-4735-b32c-a09bd514a6da',
  'settings',
  'default',
  jsonb_build_object(
    'brandName', 'Denver Infra',
    'logoUrl', '/stronglink-logo.svg'
  ),
  0,
  true
)
ON CONFLICT (site_id, kind, slug) DO UPDATE
SET data = jsonb_strip_nulls(public.entries.data || EXCLUDED.data),
    active = true;

-- Verify
SELECT kind, slug, data
FROM public.entries
WHERE site_id = '369ea937-2da2-4735-b32c-a09bd514a6da'
  AND kind = 'settings'
  AND slug = 'default';