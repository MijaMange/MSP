-- scripts/update_denver_promos.sql
-- Seedar/uppdaterar banner-slides (promo) för Denver Infra
-- Kör denna i Supabase SQL Editor

with site as (
  select '369ea937-2da2-4735-b32c-a09bd514a6da'::uuid as id
),
rows(kind, slug, image, weight) as (
  values
    -- Stronglink först
    ('promo','home-stronglink','/stronglink-banner-medium.png', 10),
    -- Endast banners som finns i /public
    ('promo','home-aws','/aws-banner-medium.png', 20),
    ('promo','home-hubspot','/hubspot-banner-medium.png', 30),
    ('promo','home-salesforce','/salesforce-banner-medium.png', 40),
    ('promo','home-google-cloud','/google-cloud-banner-medium.png', 50),
    ('promo','home-shopify','/shopify-banner-medium.png', 60),
    ('promo','home-zoho','/zoho-banner-medium.png', 70),
    ('promo','home-monday','/monday-banner-medium.png', 80),
    ('promo','home-dropbox','/dropbox-banner-medium.png', 90),
    ('promo','home-azure','/microsoft-azure-banner-medium.png', 100)
)
insert into public.entries (site_id, kind, slug, data, weight, active)
select s.id, r.kind, r.slug, jsonb_build_object('image', r.image), r.weight, true
from rows r cross join site s
on conflict (site_id, kind, slug) do update
set data = excluded.data,
    weight = excluded.weight,
    active = true;

-- Cleanup broken/legacy slugs that point to missing files
DELETE FROM public.entries
WHERE site_id = '369ea937-2da2-4735-b32c-a09bd514a6da'
  AND kind = 'promo'
  AND slug IN ('home-google-workspace','home-microsoft-365','home-microsoft365');

-- Verifiera
SELECT slug, data->>'image' AS image, weight
FROM public.entries
WHERE site_id = '369ea937-2da2-4735-b32c-a09bd514a6da'
  AND kind = 'promo'
ORDER BY weight NULLS LAST, slug ASC;