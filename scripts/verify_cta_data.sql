-- Verify CTA data for all services on denverinfra.com
SELECT 
  e.slug,
  e.data->>'title' AS cta_title,
  e.data->>'description' AS cta_description,
  e.data->>'button_text' AS button_text,
  p.name AS product_name
FROM public.entries e
LEFT JOIN public.products p ON p.slug = e.slug AND p.site_id = e.site_id
WHERE e.site_id = (SELECT id FROM public.sites WHERE domain = 'denverinfra.com' LIMIT 1)
  AND e.kind = 'cta'
ORDER BY e.slug;
