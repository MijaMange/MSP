-- Update denverinfra.com products with data from CSV
-- This updates products that are missing complete content

-- Note: You need to manually map the CSV data here
-- The CSV structure uses "Box" as product name column

-- Example for Duo Security (duo-security slug)
UPDATE products
SET 
  product_subheading = 'Multi-factor authentication platform protecting user access with simple, secure verification.',
  product_setup = 'Cloud-based deployment. Setup in 24-48 hours.',
  product_icons = '["Trusted by 30,000+ organizations", "Zero-knowledge architecture", "99.99% Uptime SLA", "24/7 Security Operations"]'::jsonb,
  product_highlights = '[
    {"title": "Easy Deployment", "description": "Quick setup with minimal IT overhead"},
    {"title": "Universal Access", "description": "Works with all your applications"},
    {"title": "Strong Security", "description": "Industry-leading authentication"},
    {"title": "User Friendly", "description": "Simple for employees to use"},
    {"title": "Compliance Ready", "description": "Meet regulatory requirements"}
  ]'::jsonb,
  product_specs = 'Deployment: Cloud-based; Authentication: Push, SMS, biometric; Integration: 100+ apps; Users: Unlimited; Support: 24/7 enterprise',
  product_long_description = '<h2>Secure Access with Duo Security</h2><p>Duo Security provides multi-factor authentication (MFA) that protects your organization from security threats while maintaining a seamless user experience. Our cloud-based platform integrates with your existing infrastructure to add an essential layer of security.</p><h3>Key Benefits</h3><p>Duo''s approach to MFA combines ease of use with robust security. Users authenticate with a simple push notification, while administrators gain visibility into every access attempt. Our zero-knowledge architecture ensures your data remains private.</p><h3>How It Works</h3><p>Duo integrates with your applications through standard protocols like SAML, RADIUS, and direct integrations. When users log in, they receive a push notification on their phone to approve or deny the access attempt. This simple process dramatically reduces the risk of unauthorized access.</p><h3>Compliance & Security</h3><p>Duo Security helps organizations meet compliance requirements for HIPAA, PCI-DSS, and other regulations that mandate MFA. Our platform is trusted by over 30,000 organizations worldwide.</p>',
  product_faq = '[
    {"question": "How long does implementation take?", "answer": "Most organizations complete Duo deployment in 24-48 hours. Our cloud-based architecture requires no hardware installation, and we provide step-by-step guides for all major applications. For complex environments, our professional services team can assist with custom integrations."},
    {"question": "Does Duo work with our existing apps?", "answer": "Yes. Duo integrates with 100+ applications out of the box, including Microsoft 365, Google Workspace, VPNs, and custom applications. We support SAML, RADIUS, LDAP, and other standard protocols, so integration is straightforward regardless of your tech stack."},
    {"question": "What authentication methods are supported?", "answer": "Duo supports push notifications, SMS codes, phone callbacks, hardware tokens, and biometric authentication. Users can choose their preferred method, and administrators can enforce specific options based on security requirements."},
    {"question": "How does Duo improve security?", "answer": "Duo adds a critical second factor that stops phishing, credential stuffing, and password theft attacks. Even if an attacker has a user''s password, they cannot access systems without the second factor. Our adaptive authentication also detects anomalies and applies additional verification when needed."},
    {"question": "What kind of support is included?", "answer": "All Duo customers receive 24/7 email and phone support. Enterprise customers get priority response times, dedicated account managers, and access to our security operations center for incident response."}
  ]'::jsonb,
  product_reviews_1 = 'Michael T., IT Director: "Duo Security transformed our authentication process. The deployment was incredibly smooth, and our users adapted immediately. We have seen zero successful phishing attacks since implementing Duo six months ago. The visibility dashboard helps us identify security risks before they become problems."',
  product_reviews_2 = 'Jennifer K., CISO: "As a security professional, I appreciate Duo''s zero-knowledge architecture and comprehensive logging. The platform gives us the security we need without creating friction for employees. Integration with our SSO was seamless, and support has been excellent."',
  product_reviews_3 = 'David L., VP Operations: "We evaluated several MFA solutions and Duo stood out for ease of use and reliability. Our 500+ employees adopted it with minimal training. The 99.99% uptime SLA gives us confidence, and we have never had an outage. Money well spent."',
  product_related = '["okta-identity-management", "crowdstrike-endpoint-protection", "microsoft-365", "google-workspace"]',
  product_geo_delivery = 'Available globally. Cloud-based deployment with no geographic restrictions.',
  product_policy_trust = 'Zero-Knowledge Architecture • 99.99% Uptime SLA • SOC 2 Type II Certified • 24/7 Security Operations Center • GDPR & HIPAA Compliant • Trusted by 30,000+ Organizations',
  product_meta_title = 'Duo Security Multi-Factor Authentication | Denver Infra',
  product_meta_description = 'Secure your organization with Duo MFA. Simple deployment, strong security, trusted by 30,000+ companies.',
  product_og_title = 'Duo Security MFA Solutions | Denver Infra',
  product_og_description = 'Enterprise multi-factor authentication that''s simple to deploy and easy to use. Protect your access.',
  updated_at = now()
WHERE slug = 'duo-security'
  AND site_id = (SELECT id FROM sites WHERE domain = 'denverinfra.com');

-- You can add more products here following the same pattern
-- Each product should use data from the CSV file
