-- scripts/update_denver_promos.sql
-- Seedar/uppdaterar banner-slides (promo) för Denver Infra

WITH site AS (
  SELECT '369ea937-2da2-4735-b32c-a09bd514a6da'::uuid AS id
),
rows(kind, slug, image, weight) AS (
  VALUES
    -- Stronglink först
    ('promo','home-stronglink','/stronglink-banner-medium.png',        10),
    -- Endast filer som finns i /public
    ('promo','home-aws','/aws-banner-medium.png',                      20),
    ('promo','home-hubspot','/hubspot-banner-medium.png',              30),
    ('promo','home-salesforce','/salesforce-banner-medium.png',        40),
    ('promo','home-google-cloud','/google-cloud-banner-medium.png',    50),
    ('promo','home-shopify','/shopify-banner-medium.png',              60),
    ('promo','home-zoho','/zoho-banner-medium.png',                    70),
    ('promo','home-monday','/monday-banner-medium.png',                80),
    ('promo','home-dropbox','/dropbox-banner-medium.png',              90),
    ('promo','home-azure','/microsoft-azure-banner-medium.png',       100)
)
INSERT INTO public.entries (site_id, kind, slug, data, weight, active)
SELECT s.id, r.kind, r.slug, jsonb_build_object('image', r.image), r.weight, true
FROM rows r CROSS JOIN site s
ON CONFLICT (site_id, kind, slug)
DO UPDATE SET
  data   = EXCLUDED.data,
  weight = EXCLUDED.weight,
  active = true;

-- Rensa felaktiga/legacy slugs som pekar på saknade filer
DELETE FROM public.entries
WHERE site_id = '369ea937-2da2-4735-b32c-a09bd514a6da'
  AND kind = 'promo'
  AND slug IN ('home-google-workspace','home-microsoft-365','home-microsoft365');

-- Verifiera
SELECT slug, data->>'image' AS image, weight, active
FROM public.entries
WHERE site_id = '369ea937-2da2-4735-b32c-a09bd514a6da' AND kind = 'promo'
ORDER BY weight, slug;