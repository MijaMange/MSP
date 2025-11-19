-- Update Stronglink Email Security service content
-- Run this in Supabase SQL Editor to populate content for Stronglink service page
-- Based on existing product fields, no schema changes

UPDATE public.products
SET
  -- Main headings
  product_h1 = 'Advanced Email Security & Threat Protection',
  product_subheading = 'Enterprise-grade email security powered by AI to protect your business from phishing, ransomware, and advanced threats.',
  
  -- Detailed description
  product_long_description = 'Stronglink delivers cutting-edge email security that goes beyond traditional filters. Using advanced AI and machine learning, Stronglink analyzes email patterns, sender behavior, and content to identify and block sophisticated threats before they reach your inbox. Protect your organization from phishing attacks, business email compromise (BEC), ransomware, and zero-day threats with real-time threat intelligence and automated response capabilities.',
  
  -- Key highlights (JSON array)
  product_highlights = jsonb_build_array(
    'AI-powered threat detection blocks 99.9% of phishing attempts',
    'Real-time protection against ransomware and malware attachments',
    'Business email compromise (BEC) prevention with behavioral analysis',
    'Automated incident response and threat remediation',
    'Complete email encryption for sensitive communications',
    'Advanced reporting and compliance tools for audit trails'
  ),
  
  -- Technical specifications
  product_specs = E'**Deployment Options:**\n- Cloud-based SaaS platform\n- On-premises deployment available\n- Hybrid configurations supported\n\n**Integration:**\n- Microsoft 365 / Exchange\n- Google Workspace / Gmail\n- SMTP-based email systems\n- API access for custom workflows\n\n**Security Features:**\n- AI/ML-based threat detection\n- Sandboxing for suspicious attachments\n- URL rewriting and link protection\n- Email authentication (SPF, DKIM, DMARC)\n- Data loss prevention (DLP)\n- Email encryption (TLS, S/MIME)\n\n**Compliance:**\n- GDPR, HIPAA, SOC 2 compliant\n- Industry-standard certifications',
  
  -- Setup/implementation guide
  product_setup = 'Stronglink deployment typically takes 1-2 business days. Our team handles the complete setup including MX record configuration, policy customization, and user onboarding. Training sessions are included to ensure your team understands threat alerts and reporting tools.',
  
  -- FAQ (JSON array)
  product_faq = jsonb_build_array(
    jsonb_build_object(
      'question', 'How does Stronglink protect against phishing?',
      'answer', 'Stronglink uses AI to analyze sender reputation, email headers, content patterns, and user behavior to identify phishing attempts. It blocks malicious emails before delivery and alerts users to suspicious messages that pass initial filters.'
    ),
    jsonb_build_object(
      'question', 'Can Stronglink integrate with our existing email system?',
      'answer', 'Yes, Stronglink works seamlessly with Microsoft 365, Google Workspace, and most SMTP-based email systems. Integration is typically completed within hours without disrupting email flow.'
    ),
    jsonb_build_object(
      'question', 'What happens to blocked emails?',
      'answer', 'Blocked emails are quarantined and logged for administrative review. Admins can release false positives, and end users can request review of quarantined messages through a self-service portal.'
    ),
    jsonb_build_object(
      'question', 'Does Stronglink slow down email delivery?',
      'answer', 'No, Stronglink processes emails in milliseconds using cloud-based infrastructure. Most users experience no noticeable delay in email delivery.'
    ),
    jsonb_build_object(
      'question', 'What kind of reporting is available?',
      'answer', 'Stronglink provides detailed dashboards showing threat trends, blocked attacks, user risk scores, and compliance metrics. Custom reports can be scheduled and exported for executive review and audit purposes.'
    )
  ),
  
  -- Customer reviews/testimonials
  product_reviews_1 = 'Since deploying Stronglink, we''ve seen a 95% reduction in phishing incidents reaching our users. The AI detection is incredibly accurate and the dashboard gives us complete visibility into email threats.',
  product_reviews_2 = 'Stronglink stopped a business email compromise attack that could have cost us over $100,000. The automated response blocked the fraudulent wire transfer request before it reached our finance team.',
  product_reviews_3 = 'Implementation was smooth and our team was up and running within 24 hours. The support team is responsive and helped us fine-tune policies for our specific industry requirements.',
  
  -- Geographic delivery/availability
  product_geo_delivery = 'Stronglink email security is available globally with data centers in North America, Europe, and Asia-Pacific. Service Level Agreements (SLA) guarantee 99.99% uptime with 24/7/365 support.',
  
  -- Policy and trust information
  product_policy_trust = 'Stronglink maintains SOC 2 Type II certification and complies with GDPR, HIPAA, and other major regulatory frameworks. All email data is encrypted in transit and at rest. Stronglink does not access email content except for threat analysis and does not share data with third parties.',
  
  -- SEO Meta fields
  meta_title = 'Stronglink Email Security - AI-Powered Threat Protection | Denver Infra',
  meta_description = 'Protect your business with Stronglink''s advanced email security. AI-powered phishing detection, ransomware protection, and real-time threat intelligence.',
  og_title = 'Enterprise Email Security - Stronglink',
  og_description = 'Advanced AI-powered email security protecting businesses from phishing, ransomware, and sophisticated cyber threats.',
  
  updated_at = NOW()

WHERE slug = 'stronglink-email-security'
  AND site_id = (SELECT id FROM public.sites WHERE domain = 'denverinfra.com' LIMIT 1);

-- Verification query
SELECT 
  slug,
  name,
  product_h1,
  product_subheading,
  LENGTH(product_long_description) as desc_length,
  jsonb_array_length(product_highlights) as highlights_count,
  jsonb_array_length(product_faq) as faq_count
FROM public.products
WHERE slug = 'stronglink-email-security'
  AND site_id = (SELECT id FROM public.sites WHERE domain = 'denverinfra.com' LIMIT 1);
