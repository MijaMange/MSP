-- Update Stronglink "How It Works" section with 4 structured steps
-- This uses the existing product_specs field with JSON array format

UPDATE public.products
SET 
  product_specs = '[
    {
      "step": 1,
      "title": "Simple Setup",
      "description": "Connect Stronglink to your email system in just a few clicks. Works seamlessly with Microsoft 365, Google Workspace and other major platforms without complex configuration or IT overhead."
    },
    {
      "step": 2,
      "title": "Continuous Analysis",
      "description": "Every incoming and outgoing email is analyzed by advanced AI models that understand context, intent, tone and behavioral patterns – far beyond what traditional filters can detect."
    },
    {
      "step": 3,
      "title": "Intelligent Protection",
      "description": "Suspicious emails are automatically quarantined or flagged with clear warnings. Your team gets real-time alerts with explanations they can understand and act on immediately."
    },
    {
      "step": 4,
      "title": "Continuous Learning",
      "description": "The system learns from your organization's communication patterns and adapts to new threats automatically. Protection gets stronger over time without manual updates or maintenance."
    }
  ]',
  updated_at = NOW()
WHERE 
  slug = 'stronglink-email-security'
  AND site_id = (SELECT id FROM public.sites WHERE domain = 'denverinfra.com' LIMIT 1);

-- Verify the update
SELECT 
  slug,
  name,
  product_specs
FROM public.products
WHERE slug = 'stronglink-email-security'
  AND site_id = (SELECT id FROM public.sites WHERE domain = 'denverinfra.com' LIMIT 1);
