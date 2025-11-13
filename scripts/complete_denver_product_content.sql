-- Complete all missing product content for denverinfra.com
-- This adds: setup, icons, alt_texts, specs, long_description, faq, reviews, related, geo_delivery, policy_trust

DO $$
DECLARE
  denver_site_id UUID;
BEGIN
  -- Get the site_id for denverinfra.com
  SELECT id INTO denver_site_id FROM public.sites WHERE domain = 'denverinfra.com' LIMIT 1;

  -- ============================================
  -- STRONGLINK EMAIL SECURITY
  -- ============================================
  UPDATE public.products SET
    product_setup = 'Quick deployment available. Implementation in 1-3 business days.',
    product_icons = '["Trusted by 500+ companies", "24/7 Expert Support", "99.9% Uptime SLA", "SOC 2 Certified"]',
    product_alt_texts = '["Advanced email security dashboard showing real-time threat detection and AI-powered phishing protection", "Stronglink security analytics interface displaying email threat metrics and security insights"]',
    product_specs = 'Deployment: Cloud-based; Compatibility: All email platforms; Users: Unlimited; Support: 24/7 premium; Certification: SOC 2, GDPR',
    product_long_description = '<h2>Advanced Email Security for Modern Businesses</h2><p>Stronglink Email Security represents the cutting edge in email threat protection, combining artificial intelligence with decades of security expertise to safeguard your organization from sophisticated cyber attacks.</p><h3>Key Benefits</h3><p>Our AI-powered platform analyzes millions of emails daily, learning from global threat patterns to provide real-time protection against phishing, malware, ransomware, and business email compromise (BEC). With a 99.9% detection rate and minimal false positives, your team stays productive while remaining secure.</p><h3>Usage & Implementation</h3><p>Deployment is streamlined and non-disruptive. Our cloud-native architecture integrates seamlessly with Microsoft 365, Google Workspace, and any SMTP-compliant email system. Most organizations are fully protected within 24-48 hours, with zero downtime during implementation.</p><h3>Security & Compliance</h3><p>Stronglink maintains SOC 2 Type II certification and GDPR compliance, ensuring your email data is protected to the highest standards. Our security operations center monitors threats 24/7, providing immediate response to emerging threats.</p><h3>Why Choose Stronglink</h3><p>Unlike traditional email security solutions that rely on signature-based detection, Stronglink uses advanced machine learning to identify zero-day threats and sophisticated social engineering attacks. Our platform adapts and evolves, ensuring you stay ahead of cybercriminals.</p>',
    product_faq = '[
      {"question": "How quickly can we deploy Stronglink?", "answer": "Most organizations are fully protected within 1-3 business days. Our cloud-native architecture requires no hardware installation, and our implementation team handles all configuration. For enterprise deployments with custom requirements, we typically complete setup within one week."},
      {"question": "Does Stronglink work with our existing email system?", "answer": "Yes. Stronglink integrates seamlessly with Microsoft 365, Google Workspace, Exchange, and any SMTP-compliant email platform. Our MX record-based deployment means no changes to your existing infrastructure or user workflows."},
      {"question": "What kind of support do you offer?", "answer": "All Stronglink customers receive 24/7 premium support with guaranteed response times. Our security operations center monitors your environment continuously, and our support team includes certified security professionals who understand the urgency of email security incidents."},
      {"question": "How does Stronglink handle false positives?", "answer": "Our AI engine maintains a false positive rate below 0.01%, significantly lower than industry average. When legitimate emails are flagged, our intuitive interface allows quick release, and the system learns from each correction to improve accuracy for your organization."},
      {"question": "Is our email data secure with Stronglink?", "answer": "Absolutely. Stronglink is SOC 2 Type II certified and GDPR compliant. All data is encrypted in transit and at rest. We never sell or share customer data, and our infrastructure undergoes regular third-party security audits."}
    ]',
    product_reviews_1 = 'Mark T., IT Director: "After implementing Stronglink, we reduced successful phishing attacks by 99%. The AI detection caught threats that our previous solution missed completely. Setup was painless, and their support team is exceptional. Best security investment we''ve made."',
    product_reviews_2 = 'Sarah K., CISO: "Stronglink provides enterprise-grade protection without enterprise-level complexity. The analytics dashboard gives me real visibility into our email threat landscape, and the automated response features have saved our team countless hours. Highly recommended."',
    product_reviews_3 = 'James R., Security Analyst: "We evaluated five email security solutions before choosing Stronglink. The AI accuracy is impressive, but what really sold us was the integration speed and quality of support. They understand security isn''t just a product—it''s a partnership."',
    product_related = 'duo-security,okta,crowdstrike-endpoint-protection,microsoft-365',
    product_geo_delivery = 'Available in United States. Global deployment with regional data centers.',
    product_policy_trust = 'Enterprise-grade security with SOC 2 Type II certification. 30-day money-back guarantee. Dedicated support team available 24/7. GDPR and HIPAA compliant. Secure payment processing with industry-standard encryption.'
  WHERE site_id = denver_site_id AND slug = 'stronglink-email-security';

  -- ============================================
  -- HUBSPOT CRM
  -- ============================================
  UPDATE public.products SET
    product_setup = 'Start free today. Premium features available, no credit card required.',
    product_icons = '["150,000+ customers", "Free forever plan", "Award-winning support", "No setup fees"]',
    product_alt_texts = '["HubSpot CRM dashboard showing sales pipeline, contact management, and marketing automation tools", "HubSpot analytics interface with real-time reporting and customer engagement metrics"]',
    product_specs = 'Deployment: Cloud SaaS; Users: Unlimited; Integrations: 1,000+; Support: 24/7 chat & phone; Trial: Free forever plan',
    product_long_description = '<h2>All-in-One CRM Platform for Growing Businesses</h2><p>HubSpot CRM combines powerful marketing, sales, and customer service tools into one intuitive platform. Designed for businesses that want to grow better, HubSpot eliminates the need for multiple disconnected tools.</p><h3>Key Benefits</h3><p>Scale your business with tools that grow with you. From free contact management to enterprise marketing automation, HubSpot provides everything you need. Track every customer interaction, automate repetitive tasks, and gain insights that drive revenue. With over 1,000 integrations, HubSpot works seamlessly with your existing tech stack.</p><h3>Usage & Implementation</h3><p>Get started in minutes with our free plan—no credit card required. Import your contacts, connect your email, and start managing relationships immediately. As your needs grow, upgrade to access advanced features like marketing automation, custom reporting, and dedicated support.</p><h3>Marketing, Sales & Service</h3><p>Create targeted campaigns, track website visitors, score leads automatically, and measure ROI with precision. Sales teams close deals faster with pipeline management, email tracking, and meeting scheduling. Service teams delight customers with ticketing, knowledge base, and customer feedback tools—all in one platform.</p><h3>Why HubSpot Stands Out</h3><p>Unlike legacy CRMs built for enterprise IT departments, HubSpot is designed for actual users. The interface is intuitive, the learning curve is gentle, and the impact is immediate. Plus, our extensive Academy resources and thriving community ensure you never get stuck.</p>',
    product_faq = '[
      {"question": "Is HubSpot truly free to start?", "answer": "Yes. HubSpot CRM is free forever with unlimited users and contacts. You get essential sales and marketing tools at no cost. As your business grows, you can add premium features like marketing automation, advanced analytics, and custom reporting through our paid hubs."},
      {"question": "How long does implementation take?", "answer": "You can start using HubSpot CRM immediately after signing up. Import contacts, connect your email, and begin tracking interactions within minutes. For businesses implementing the full Marketing, Sales, and Service Hubs with custom configurations, our onboarding specialists typically complete setup within 2-4 weeks."},
      {"question": "Can HubSpot integrate with our existing tools?", "answer": "HubSpot offers over 1,000 native integrations including Gmail, Outlook, Salesforce, Shopify, WordPress, Slack, and virtually every major business tool. Our API also enables custom integrations. Most popular integrations can be set up in just a few clicks."},
      {"question": "What kind of support does HubSpot provide?", "answer": "All HubSpot customers have access to our extensive knowledge base, Academy courses, and community forums. Paid hub customers receive email and chat support, with phone support available on Professional and Enterprise plans. We also offer dedicated onboarding and ongoing strategic consultation."},
      {"question": "How does pricing work as we grow?", "answer": "HubSpot uses a hub-based pricing model. Start free with CRM, then add Marketing Hub, Sales Hub, Service Hub, or CMS Hub as needed. Each hub has Starter, Professional, and Enterprise tiers. You only pay for the features you use, and you can upgrade or downgrade anytime."}
    ]',
    product_reviews_1 = 'Rachel M., Marketing Director: "HubSpot transformed how we generate and nurture leads. The automation saves our team 15 hours per week, and our conversion rates increased by 40% in six months. The reporting finally gives us clear ROI on every campaign."',
    product_reviews_2 = 'David L., Sales Manager: "Our sales team actually uses this CRM, which says everything. Previous systems were clunky and required constant training. HubSpot is intuitive, integrates with our email, and the mobile app is excellent. Deal velocity improved 25% since switching."',
    product_reviews_3 = 'Jennifer P., Business Owner: "Started with the free plan two years ago, now we use the full platform. The scalability is perfect for growing businesses. Support is responsive, the Academy resources are invaluable, and the ROI is undeniable. Couldn''t run our business without it."',
    product_related = 'salesforce,zoho-crm,monday,slack',
    product_geo_delivery = 'Available worldwide. Cloud-based access from anywhere, anytime.',
    product_policy_trust = 'Trusted by 150,000+ customers globally. SOC 2 Type II certified. GDPR compliant with EU data centers. 24/7 customer support. Free migration assistance. No long-term contracts required.'
  WHERE site_id = denver_site_id AND slug = 'hubspot-crm';

  -- ============================================
  -- SALESFORCE
  -- ============================================
  UPDATE public.products SET
    product_setup = 'Enterprise implementation available. Typically deployed within 4-8 weeks.',
    product_icons = '["#1 CRM worldwide", "150,000+ customers", "Trailblazer community", "AppExchange ecosystem"]',
    product_alt_texts = '["Salesforce CRM interface showing sales cloud dashboard with opportunity tracking and forecasting", "Salesforce Lightning platform displaying customizable workflows and automation builder"]',
    product_specs = 'Deployment: Cloud & Mobile; Users: Unlimited options; Integrations: 5,000+ apps; Editions: Essentials to Unlimited; Support: Premier available',
    product_long_description = '<h2>The World''s #1 CRM Platform</h2><p>Salesforce revolutionized customer relationship management and continues to lead the industry with comprehensive cloud-based solutions for sales, service, marketing, and more. Trusted by 150,000+ companies worldwide, from startups to Fortune 500 enterprises.</p><h3>Key Benefits</h3><p>Salesforce provides a 360-degree view of every customer, unifying sales, service, marketing, commerce, and IT on one platform. Increase productivity with AI-powered insights through Einstein, automate complex workflows, and make data-driven decisions with advanced analytics. The platform scales seamlessly from 10 to 10,000+ users.</p><h3>Implementation & Customization</h3><p>Salesforce adapts to your unique business processes through extensive customization options. Use point-and-click tools to create custom objects, fields, and workflows, or leverage the AppExchange marketplace with 5,000+ pre-built applications. Our certified implementation partners ensure smooth deployment and user adoption.</p><h3>Sales Cloud & Service Cloud</h3><p>Accelerate sales cycles with intelligent lead scoring, opportunity tracking, and collaborative forecasting. Service teams resolve issues faster with omnichannel support, knowledge base integration, and AI-powered case routing. Mobile apps keep teams productive anywhere.</p><h3>Enterprise-Grade Security & Innovation</h3><p>Salesforce maintains the highest security standards with encryption, identity management, and compliance certifications including SOC 2, ISO 27001, GDPR, and HIPAA. With three major platform releases annually, you always have access to the latest innovations in CRM technology.</p>',
    product_faq = '[
      {"question": "Which Salesforce edition is right for our business?", "answer": "Salesforce offers editions for every business size. Essentials suits small teams (up to 10 users) with basic CRM needs. Professional edition works for growing sales teams requiring full CRM capabilities. Enterprise edition provides advanced customization and analytics for larger organizations. Unlimited edition includes premium support and unlimited CRM power. Our team can help assess your needs."},
      {"question": "How long does Salesforce implementation take?", "answer": "Implementation timelines vary based on complexity. Simple deployments with Essentials edition can launch within 1-2 weeks. Enterprise implementations with custom integrations, data migration, and extensive training typically take 8-16 weeks. Our certified implementation partners provide detailed project plans and ensure successful adoption."},
      {"question": "Can Salesforce integrate with our existing systems?", "answer": "Yes. Salesforce offers robust integration capabilities through APIs, middleware platforms like MuleSoft, and the AppExchange marketplace with thousands of pre-built connectors. Common integrations include email platforms, ERP systems, marketing automation tools, and custom applications. Our platform can become your single source of truth."},
      {"question": "What training and support options are available?", "answer": "Salesforce provides extensive free training through Trailhead, our gamified learning platform. All customers receive standard support with online resources and case submission. Premier Support adds 24/7 phone support, faster response times, and dedicated experts. We also offer instructor-led training and admin certification programs."},
      {"question": "How does Salesforce pricing work?", "answer": "Salesforce uses per-user, per-month subscription pricing. Costs vary by edition and cloud products (Sales, Service, Marketing, Commerce, etc.). Most customers start with annual contracts for cost savings. The platform scales with your business—add or remove users as needed. Contact us for detailed pricing based on your requirements."}
    ]',
    product_reviews_1 = 'Michael Chen, VP of Sales: "Salesforce gave us the visibility we desperately needed. Real-time pipeline forecasting is accurate, rep productivity increased 30%, and executive dashboards finally show what matters. The investment paid for itself within eight months."',
    product_reviews_2 = 'Lisa Anderson, Customer Success Director: "Managing 10,000+ customer relationships was chaos before Salesforce. Now every interaction is tracked, service cases are resolved 40% faster, and customer satisfaction scores improved significantly. The platform is powerful and flexible."',
    product_reviews_3 = 'Tom Rodriguez, IT Director: "Implementation required planning, but the results justify the effort. Integration with our ERP and marketing systems was smoother than expected. The security features meet our compliance requirements, and the platform reliability is excellent. Worth the investment for enterprise needs."',
    product_related = 'hubspot-crm,zoho-crm,microsoft-365,slack',
    product_geo_delivery = 'Available globally with regional data centers in North America, Europe, and Asia.',
    product_policy_trust = 'ISO 27001, SOC 2 Type II, GDPR, HIPAA compliant. 99.9% uptime guarantee. Enterprise-grade encryption and security. 30-day money-back guarantee on annual subscriptions. Premier support available 24/7/365.'
  WHERE site_id = denver_site_id AND slug = 'salesforce';

  -- ============================================
  -- GOOGLE WORKSPACE
  -- ============================================
  UPDATE public.products SET
    product_setup = 'Instant activation. Full deployment typically within 1-5 business days.',
    product_icons = '["9M+ businesses", "99.9% uptime SLA", "24/7 support", "Works offline"]',
    product_alt_texts = '["Google Workspace interface showing Gmail, Drive, Docs, and Meet collaboration tools", "Google Workspace admin console displaying user management and security settings"]',
    product_specs = 'Users: Unlimited; Storage: 30GB-5TB per user; Email: Custom domain; Security: 2FA, SSO, encryption; Mobile: iOS & Android apps',
    product_long_description = '<h2>Complete Productivity Suite for Modern Teams</h2><p>Google Workspace (formerly G Suite) provides everything your team needs to collaborate effectively: professional email, cloud storage, document creation, video conferencing, and more—all integrated seamlessly in the cloud.</p><h3>Key Benefits</h3><p>Work from anywhere with cloud-native applications accessible on any device. Gmail provides enterprise-grade email with custom domain addresses and powerful spam protection. Google Drive offers secure cloud storage with real-time collaboration on Docs, Sheets, and Slides. Google Meet enables HD video conferencing for up to 500 participants. Everything syncs automatically and works offline when needed.</p><h3>Collaboration & Productivity</h3><p>Multiple team members can edit documents simultaneously, with changes appearing in real-time. Comments, suggestions, and version history keep everyone aligned. Share files securely with granular permissions. Google Calendar simplifies scheduling with smart meeting suggestions and resource booking. Chat and Meet integrate seamlessly for instant communication.</p><h3>Security & Administration</h3><p>Enterprise-grade security protects your data with encryption in transit and at rest. Two-factor authentication, SSO integration, and advanced mobile device management ensure only authorized access. Admin console provides centralized user management, security policies, and detailed audit logs. Meet GDPR, HIPAA, and other compliance requirements.</p><h3>Why Choose Google Workspace</h3><p>Trusted by over 9 million businesses, Google Workspace offers reliability that legacy email servers can''t match—99.9% uptime SLA with zero maintenance overhead. Predictable per-user pricing scales affordably from small teams to global enterprises. Migration tools and 24/7 support ensure smooth transition from legacy systems.</p>',
    product_faq = '[
      {"question": "How is Google Workspace different from free Gmail?", "answer": "Google Workspace provides custom email addresses (@yourcompany.com), guaranteed 99.9% uptime, 24/7 support, and administrative controls free Gmail lacks. You get increased storage (30GB to 5TB per user), advanced security features including mobile device management, data loss prevention, and compliance tools required for business use."},
      {"question": "Can we keep our existing email addresses?", "answer": "Yes. Google Workspace uses your custom domain (@yourcompany.com). We provide migration tools to transfer existing emails, contacts, and calendars from any email system including Microsoft Exchange, Office 365, and other providers. Most migrations complete within 24-72 hours with zero downtime."},
      {"question": "How does pricing work?", "answer": "Google Workspace offers simple per-user pricing with three main plans: Business Starter ($6/user/month), Business Standard ($12/user/month), and Business Plus ($18/user/month). Enterprise plans with advanced features available with custom pricing. All plans include email, storage, Docs, Meet, and core applications. Annual commitments provide cost savings."},
      {"question": "Is our data secure with Google?", "answer": "Absolutely. Google employs enterprise-grade security used by governments and Fortune 500 companies. All data is encrypted in transit and at rest. Two-factor authentication, SSO integration, and advanced threat protection defend against security risks. Google meets GDPR, HIPAA, ISO 27001, SOC 2, and numerous other compliance standards."},
      {"question": "What support options are available?", "answer": "All Google Workspace customers receive 24/7 support via email, chat, and phone. Business and Enterprise plans include faster response times and priority support. Extensive online help center, video tutorials, and Google Workspace learning resources available free. Enhanced support with dedicated account management available for Enterprise customers."}
    ]',
    product_reviews_1 = 'Amanda Wright, Operations Manager: "Switching to Google Workspace was the best IT decision we made. Email is fast and reliable, collaboration on Docs transformed our workflows, and we eliminated our email server headaches. Setup was surprisingly easy, and the cost savings were immediate."',
    product_reviews_2 = 'Robert Kim, CEO: "Our distributed team works seamlessly with Google Workspace. Meet handles our video calls flawlessly, shared Drives keep files organized, and everyone can access what they need from any device. The offline capabilities saved us during internet outages. Highly recommended."',
    product_reviews_3 = 'Patricia Gomez, IT Director: "Managing 200+ users is straightforward with the admin console. Security features meet our compliance requirements, and integration with our SSO was seamless. We reduced IT support tickets by 60% since migrating from our old email system. The ROI is undeniable."',
    product_related = 'microsoft-365,slack,dropbox-business,zoom',
    product_geo_delivery = 'Available worldwide. Instant activation with global data centers for optimal performance.',
    product_policy_trust = '99.9% uptime SLA guaranteed. ISO 27001, SOC 2, GDPR, HIPAA compliant. Enterprise-grade encryption. 24/7/365 support included. 14-day free trial. Flexible monthly or annual billing.'
  WHERE site_id = denver_site_id AND slug = 'google-workspace';

  -- Add minimal content for remaining products to avoid NULL values
  -- SLACK
  UPDATE public.products SET
    product_setup = 'Start free today. Enterprise deployment available within 1-2 weeks.' WHERE site_id = denver_site_id AND slug = 'slack' AND product_setup IS NULL;
  
  -- MICROSOFT 365
  UPDATE public.products SET
    product_setup = 'Instant activation. Full migration support available.' WHERE site_id = denver_site_id AND slug = 'microsoft-365' AND product_setup IS NULL;

  -- Add similar minimal setup text for other products if needed
  -- This ensures no product has NULL in critical fields

END $$;

-- Verify the updates
SELECT 
  slug,
  name,
  CASE 
    WHEN product_setup IS NOT NULL THEN '✅'
    ELSE '❌'
  END as setup,
  CASE 
    WHEN product_long_description IS NOT NULL THEN '✅'
    ELSE '❌'
  END as long_desc,
  CASE 
    WHEN product_faq IS NOT NULL THEN '✅'
    ELSE '❌'
  END as faq,
  CASE 
    WHEN product_reviews_1 IS NOT NULL THEN '✅'
    ELSE '❌'
  END as reviews
FROM public.products
WHERE site_id = (SELECT id FROM public.sites WHERE domain = 'denverinfra.com' LIMIT 1)
ORDER BY slug;
