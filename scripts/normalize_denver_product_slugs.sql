-- Normalize Denver Infra products
-- NOTE: 'slug' is a GENERATED column and cannot be updated directly
-- It auto-generates from the 'name' column
-- This script removes duplicates only

DO $$
DECLARE
  denver_site_id UUID;
BEGIN
  SELECT id INTO denver_site_id FROM public.sites WHERE domain = 'denverinfra.com' LIMIT 1;

  -- Remove duplicate slugs, keeping the most recently updated entry
  DELETE FROM public.products p
  USING (
    SELECT site_id, slug, id,
           ROW_NUMBER() OVER (PARTITION BY site_id, slug ORDER BY updated_at DESC NULLS LAST, created_at DESC) AS rn
    FROM public.products
    WHERE site_id = denver_site_id
  ) d
  WHERE p.id = d.id AND d.rn > 1;

  RAISE NOTICE 'Duplicate products removed for denverinfra.com';

END $$;

-- Verify: Show all products
SELECT slug, name, category
FROM public.products
WHERE site_id = (SELECT id FROM public.sites WHERE domain = 'denverinfra.com' LIMIT 1)
ORDER BY slug;