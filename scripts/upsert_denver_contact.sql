-- scripts/upsert_denver_contact.sql
-- Contact information for Denver Infra
-- Safe to run multiple times.
-- This matches the structure used in Contact.tsx

INSERT INTO public.entries (site_id, kind, slug, data, weight, active)
VALUES (
  '369ea937-2da2-4735-b32c-a09bd514a6da',
  'contact',
  'default',
  jsonb_build_object(
    'phone', '+1 (303) 555-0100',
    'email', 'info@denverinfra.com',
    'address', '1234 Tech Boulevard, Denver, CO 80202',
    'businessHours', jsonb_build_object(
      'weekdays', '8:00 AM - 6:00 PM',
      'saturday', '9:00 AM - 2:00 PM',
      'sunday', 'Closed',
      'emergency', '24/7 emergency support available'
    )
  ),
  0,
  true
)
ON CONFLICT (site_id, kind, slug) DO UPDATE
SET data = EXCLUDED.data,
    active = true;

-- Verification
SELECT kind, slug, jsonb_pretty(data) as contact_data
FROM public.entries
WHERE site_id = '369ea937-2da2-4735-b32c-a09bd514a6da'
  AND kind = 'contact'
  AND slug = 'default';
