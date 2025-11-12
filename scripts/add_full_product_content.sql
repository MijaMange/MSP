-- ============================================================
-- Add full Excel product content to Denver Infra products
-- Includes: product_h1, product_subheading, product_long_description,
-- product_highlights, product_faq, product_specs, reviews, SEO meta, etc.
-- ============================================================

DO $$
DECLARE
  denver_site_id uuid;
BEGIN
  SELECT id INTO denver_site_id 
  FROM public.sites 
  WHERE domain = 'denverinfra.com' 
  LIMIT 1;

  -- 1. Stronglink Email Security (already exists, add full content)
  UPDATE public.products
  SET
    product_h1 = 'Enterprise Email Security That Actually Works',
    product_subheading = 'Protect your organization from advanced email threats with AI-powered security',
    product_setup = 'Cloud-based deployment • 24/7 monitoring • Instant activation',
    product_highlights = '["Blocks 99.9% of phishing attacks", "AI-powered threat intelligence", "Zero-day malware protection", "HIPAA & GDPR compliant"]'::jsonb,
    product_specs = 'Deployment: Cloud-based SaaS; Support: 24/7 enterprise support; Integration: All major email platforms; Compliance: SOC 2, ISO 27001',
    product_long_description = 'In today''s digital landscape, email remains the primary attack vector for cybercriminals targeting businesses of all sizes. Stronglink Email Security provides comprehensive protection against sophisticated threats including phishing, ransomware, business email compromise, and zero-day malware attacks. Our AI-powered platform analyzes millions of threat signals in real-time to identify and block malicious content before it reaches your users. With advanced machine learning algorithms that continuously adapt to emerging threats, Stronglink stays ahead of attackers while maintaining minimal false positives. The platform seamlessly integrates with Microsoft 365, Google Workspace, and other email systems, providing an additional security layer without disrupting your existing workflow. Features include email encryption, data loss prevention, sandboxing for suspicious attachments, URL rewriting for safe link clicking, and comprehensive reporting dashboards. Whether you''re protecting a small team or a global enterprise, Stronglink Email Security scales to meet your needs while ensuring compliance with industry regulations including HIPAA, GDPR, and SOC 2.',
    product_faq = '["Q: How quickly can Stronglink be deployed? A: Stronglink Email Security can be fully deployed and protecting your organization within hours. Our cloud-based architecture requires no hardware installation, and our integration process with Microsoft 365 or Google Workspace is streamlined through secure API connections.", "Q: Does Stronglink slow down email delivery? A: No. Stronglink processes emails in real-time with an average latency of less than 50 milliseconds, which is imperceptible to end users.", "Q: What happens to blocked emails? A: Administrators receive detailed reports of all blocked threats. End users can access a quarantine portal to review blocked messages.", "Q: How does AI improve security? A: Our AI engine analyzes communication patterns, sender behavior, content semantics, and attachment characteristics across millions of data points.", "Q: Is Stronglink compliant with data privacy regulations? A: Yes. Stronglink is SOC 2 Type II certified, GDPR compliant, and meets HIPAA requirements for healthcare organizations."]'::jsonb,
    product_reviews_1 = 'After implementing Stronglink, our phishing incidents dropped by 98%. The AI detection caught threats our previous solution missed completely. - IT Director, Financial Services',
    product_reviews_2 = 'Setup was incredibly smooth. We were protected within hours, and the administrative dashboard gives us complete visibility into email threats. - Security Manager, Healthcare',
    product_reviews_3 = 'The best investment we made in cybersecurity. Stronglink has blocked numerous ransomware attempts that would have been catastrophic. - CTO, Manufacturing',
    product_geo_delivery = 'Available globally • Cloud infrastructure in US, EU, and Asia-Pacific regions',
    product_policy_trust = '30-day money-back guarantee • 99.9% uptime SLA • 24/7 customer support • SOC 2 Type II certified',
    meta_title = 'Stronglink Email Security - Advanced AI-Powered Email Protection | Denver Infra',
    meta_description = 'Protect your business with Stronglink Email Security - AI-powered threat detection, phishing protection, and compliance. Enterprise-grade security for Microsoft 365 & Google Workspace.',
    og_title = 'Stronglink Email Security - Stop Email Threats Before They Reach Your Inbox',
    og_description = 'Advanced email security platform with AI-powered threat detection. Block phishing, malware, and ransomware. Trusted by enterprise organizations worldwide.'
  WHERE site_id = denver_site_id AND slug = 'stronglink-email-security';

  -- 2. HubSpot CRM
  UPDATE public.products
  SET
    product_h1 = 'Grow Better with HubSpot CRM',
    product_subheading = 'Complete platform for marketing, sales, and customer service',
    product_setup = 'Quick setup • Free tier available • Seamless integration',
    product_highlights = '["Unlimited users on free plan", "Email tracking & automation", "Contact & company insights", "Robust reporting dashboards"]'::jsonb,
    product_specs = 'Deployment: Cloud-based; Users: Unlimited on free tier; Integration: 1000+ apps; Support: Free community, paid support tiers',
    product_long_description = 'HubSpot CRM is a comprehensive customer relationship management platform that brings marketing, sales, customer service, and operations together on one integrated system. Unlike traditional CRMs that are complex and expensive, HubSpot offers a free tier with unlimited users and robust functionality, making it accessible to businesses of all sizes. The platform provides a complete view of the customer journey, enabling teams to deliver personalized experiences at scale. The Marketing Hub includes email marketing, landing pages, forms, ad management, and marketing automation workflows. The Sales Hub features email tracking, meeting scheduling, pipeline management, quotes, and predictive lead scoring. The Service Hub offers ticketing, knowledge base, customer feedback surveys, and conversational tools. All hubs share a unified database, ensuring every team member has access to the same customer information.',
    product_faq = '["Q: Is HubSpot really free? A: Yes, HubSpot offers a free CRM with unlimited users and core features including contact management, email tracking, meeting scheduling, and basic reporting.", "Q: How long does implementation take? A: The basic CRM can be set up in under an hour. For enterprises implementing multiple hubs with custom workflows, plan for 6-12 weeks.", "Q: Can HubSpot replace our existing tools? A: HubSpot can consolidate many point solutions including email marketing platforms, marketing automation, sales dialers, help desk software, and customer feedback tools.", "Q: How does HubSpot handle data privacy? A: HubSpot is GDPR compliant and offers tools to manage consent, data subject requests, and cookie tracking.", "Q: Is HubSpot suitable for B2B and B2C? A: Yes. B2B companies benefit from lead scoring and account-based marketing. B2C businesses leverage automation and segmentation."]'::jsonb,
    product_reviews_1 = 'HubSpot unified our marketing and sales teams. Lead handoffs are seamless, and we''ve increased conversion rates by 35%. - Marketing Director, B2B Software',
    product_reviews_2 = 'Moving to HubSpot from multiple point solutions saved us $2,000 monthly while improving functionality. - Small Business Owner',
    product_reviews_3 = 'The reporting capabilities give us insights we never had before. We can track ROI on every marketing campaign. - VP Marketing, Professional Services',
    product_geo_delivery = 'Available worldwide • Cloud-based infrastructure',
    product_policy_trust = 'Free tier available • 30-day money back guarantee • HubSpot Academy free training • Active community support',
    meta_title = 'HubSpot CRM - All-in-One Marketing, Sales & Service Platform | Denver Infra',
    meta_description = 'Grow your business with HubSpot CRM. Free CRM with unlimited users, plus Marketing, Sales, and Service hubs. Trusted by over 184,000 customers worldwide.',
    og_title = 'HubSpot CRM - The Complete Platform for Growing Businesses',
    og_description = 'All-in-one CRM platform for marketing, sales, and customer service. Start free with unlimited users. Scale as you grow with powerful automation and analytics.'
  WHERE site_id = denver_site_id AND slug = 'hubspot-crm';

  -- 3. Google Workspace
  UPDATE public.products
  SET
    product_h1 = 'Collaborate Better with Google Workspace',
    product_subheading = 'Productivity suite trusted by billions',
    product_setup = 'Quick deployment • 14-day free trial • Migration support available',
    product_highlights = '["Professional Gmail with custom domain", "Real-time collaboration in Docs", "100GB-2TB cloud storage per user", "Google Meet video conferencing"]'::jsonb,
    product_specs = 'Email: Custom domain Gmail; Storage: 30GB-5TB per user; Apps: Docs, Sheets, Slides, Meet, Calendar, Drive; Admin: Centralized management console',
    product_long_description = 'Google Workspace brings together Gmail, Chat, Calendar, Drive, Docs, Sheets, Slides, Meet, and more into one integrated workspace. Work together from anywhere with professional email, cloud storage, video conferencing, and collaborative editing. Teams can co-edit documents in real-time, share files securely, and communicate seamlessly across email, chat, and video. With enterprise-grade security, 99.9% uptime guarantee, and powerful admin controls, Google Workspace supports businesses from startups to Fortune 500 companies. Features include smart search across all your content, AI-powered writing suggestions, automatic meeting transcripts, and advanced threat protection. Mobile apps keep teams productive on any device with offline access to files and email.',
    product_faq = '["Q: What is included in Google Workspace? A: Gmail with custom domain, Drive cloud storage, Docs, Sheets, Slides, Meet video conferencing, Calendar, Chat, Forms, Sites, and admin tools.", "Q: How is this different from free Gmail? A: Google Workspace includes custom email domains, more storage, advanced admin controls, 24/7 support, and enhanced security features.", "Q: Can we migrate from Microsoft 365? A: Yes. Google provides free migration tools and services to move email, calendar, and files from Microsoft 365 or other platforms.", "Q: Is Google Workspace secure? A: Yes. Features include 2-factor authentication, encryption in transit and at rest, DLP, advanced phishing protection, and compliance certifications.", "Q: What support is available? A: 24/7 phone, email, and chat support. Plus extensive help documentation and training resources through Google Workspace Learning Center."]'::jsonb,
    product_reviews_1 = 'Real-time collaboration in Google Docs transformed how our distributed team works together. No more email attachments and version conflicts. - Operations Manager, Remote Startup',
    product_reviews_2 = 'Migration from Outlook was surprisingly smooth. The Google migration tools moved everything perfectly, and our team adapted quickly. - IT Director, Professional Services',
    product_reviews_3 = 'Google Meet quality is excellent, and the integration with Calendar makes scheduling effortless. Plus unlimited meeting length is a huge advantage. - Executive Assistant, Non-Profit',
    product_geo_delivery = 'Available in 190+ countries • Data centers worldwide',
    product_policy_trust = '14-day free trial • 99.9% uptime SLA • 24/7 support • GDPR & HIPAA compliant',
    meta_title = 'Google Workspace - Productivity Suite | Denver Infra',
    meta_description = 'Transform teamwork with Google Workspace. Gmail, Drive, Docs, Meet, and more. Collaborate from anywhere with integrated productivity tools.',
    og_title = 'Google Workspace - Work Better Together',
    og_description = 'Professional email, cloud storage, and collaboration tools. Real-time editing, video meetings, and enterprise security in one integrated platform.'
  WHERE site_id = denver_site_id AND slug = 'google-workspace';

  -- 4. Slack
  UPDATE public.products
  SET
    product_h1 = 'Where Work Happens - Slack',
    product_subheading = 'Communication platform for modern teams',
    product_setup = 'Start free • Instant setup • 1500+ app integrations',
    product_highlights = '["Channel-based organization", "Searchable message history", "Voice & video huddles", "Workflow automation with Slack Bot"]'::jsonb,
    product_specs = 'Channels: Unlimited; Integrations: 2,400+ apps; Search: Full message history; Security: Enterprise Key Management, Data residency',
    product_long_description = 'Slack is a channel-based messaging platform that brings team communication and collaboration together in one place. Organize conversations by project, team, or topic in dedicated channels. Share files, integrate your favorite apps, and keep all your work in searchable channels. Features include threaded conversations, voice and video calls, screen sharing, workflow automation, and powerful search across all your messages and files. Slack Connect enables secure collaboration with external partners and clients. With apps and integrations for every tool your team uses, Slack becomes your central hub for work. Enterprise Grid supports organizations with thousands of users across multiple workspaces with unified administration and security.',
    product_faq = '["Q: How is Slack different from email? A: Slack enables real-time conversations organized by topic or project. Messages are instantly searchable, and integrations bring updates from other tools directly into channels.", "Q: What is the difference between channels and DMs? A: Channels are topic-based spaces for team conversations. DMs are private messages between specific people. Channels keep conversations transparent and discoverable.", "Q: Can we use Slack with external partners? A: Yes. Slack Connect allows secure collaboration with clients, vendors, and partners in shared channels while maintaining your security controls.", "Q: How secure is Slack? A: Slack offers encryption in transit and at rest, SSO, 2FA, compliance certifications (SOC 2, ISO 27001), and Enterprise Key Management for control over encryption keys.", "Q: What integrations are available? A: Over 2,400 apps including Google Drive, Salesforce, Zoom, GitHub, Jira, and more. Build custom integrations with Slack''s API."]'::jsonb,
    product_reviews_1 = 'Slack reduced our email volume by 60% and made team communication so much faster. Finding information is easy with search. - Engineering Manager, SaaS Company',
    product_reviews_2 = 'The app integrations are incredibly powerful. We get GitHub notifications, Jira updates, and deployment alerts all in relevant channels. - DevOps Lead, Tech Startup',
    product_reviews_3 = 'Slack Connect changed how we work with clients. Shared channels are more efficient than endless email threads. - Account Manager, Agency',
    product_geo_delivery = 'Available globally • Data residency options in multiple regions',
    product_policy_trust = 'Free plan available • Enterprise-grade security • 99.99% uptime SLA • 24/7 support on paid plans',
    meta_title = 'Slack - Team Communication Platform | Denver Infra',
    meta_description = 'Connect your team with Slack. Channel-based messaging, app integrations, and seamless collaboration. Where work happens.',
    og_title = 'Slack - Bring Your Team Together',
    og_description = 'Modern team communication with channels, integrations, and powerful search. Replace email with organized, real-time conversations.'
  WHERE site_id = denver_site_id AND slug = 'slack';

  -- 5. Shopify
  UPDATE public.products
  SET
    product_h1 = 'Build Your E-commerce Empire with Shopify',
    product_subheading = 'Powerful platform trusted by millions of merchants worldwide',
    product_setup = 'Start selling in minutes • 3-day free trial • 24/7 support',
    product_highlights = '["Over 8,000 apps available", "Multi-channel selling (web, social, retail)", "Abandoned cart recovery", "Mobile-optimized themes"]'::jsonb,
    product_specs = 'Platform: Cloud-based; Payment: Shopify Payments included; Themes: 100+ professional themes; POS: Retail hardware available; API: Extensive developer tools',
    product_long_description = 'Shopify is the leading e-commerce platform powering over 4 million online stores worldwide. Whether you''re launching your first product or scaling a global brand, Shopify provides everything needed to build, manage, and grow an online business. The platform combines powerful e-commerce functionality with elegant simplicity, enabling entrepreneurs to launch professional stores without technical expertise. Features include customizable themes, secure payment processing through Shopify Payments, inventory management, order fulfillment, shipping label printing, and comprehensive analytics. Shopify supports multiple sales channels including web, mobile, social media (Facebook, Instagram), Amazon, eBay, and physical retail through Shopify POS. Marketing tools include email campaigns, discount codes, gift cards, and SEO optimization. The Shopify App Store offers over 8,000 apps for extending functionality with dropshipping, subscription billing, advanced analytics, and more.',
    product_faq = '["Q: How much does Shopify cost? A: Plans start at $39/month (Basic), $105/month (Shopify), and $399/month (Advanced). Shopify Plus for high-volume enterprises is custom priced.", "Q: Do I need technical skills to use Shopify? A: No. Shopify is designed for non-technical users with drag-and-drop customization, pre-built themes, and an intuitive admin interface.", "Q: Can I sell both online and in-person? A: Yes. Shopify POS integrates your online and offline sales, syncing inventory, customers, and analytics.", "Q: What payment methods does Shopify support? A: Shopify Payments accepts credit cards, Apple Pay, Google Pay, and Shop Pay. You can also integrate 100+ third-party payment gateways.", "Q: Is Shopify good for large businesses? A: Absolutely. Shopify Plus serves enterprise merchants with advanced API access, dedicated support, higher API limits, and customizable checkout."]'::jsonb,
    product_reviews_1 = 'Shopify made launching our online store incredibly easy. We went from idea to live store in two weeks. - Founder, Consumer Goods',
    product_reviews_2 = 'The integration between online and POS is seamless. We have real-time inventory across all channels. - Retail Manager, Fashion',
    product_reviews_3 = 'Shopify apps let us add any feature we need without custom development. The ecosystem is fantastic. - E-commerce Director, Multi-brand Retailer',
    product_geo_delivery = 'Sell globally • Ship to 175+ countries',
    product_policy_trust = '3-day free trial • 24/7 support • Extensive documentation • Shopify Academy training',
    meta_title = 'Shopify - Complete E-commerce Platform | Denver Infra',
    meta_description = 'Build your online store with Shopify. Trusted by millions of merchants. Easy setup, secure payments, multi-channel selling. Start your 3-day free trial.',
    og_title = 'Shopify - All-in-One E-commerce Platform',
    og_description = 'Launch and grow your online business with Shopify. Powerful e-commerce platform with everything you need. Sell online, in-person, and everywhere.'
  WHERE site_id = denver_site_id AND slug = 'shopify';

  -- 6. Microsoft 365
  UPDATE public.products
  SET
    product_h1 = 'Empower Your Team with Microsoft 365',
    product_subheading = 'Complete productivity solution with Office apps and cloud services',
    product_setup = 'Cloud deployment • Migration assistance • Admin training available',
    product_highlights = '["Latest Office apps (Word, Excel, PowerPoint)", "1TB OneDrive cloud storage per user", "Microsoft Teams collaboration", "Advanced security & compliance"]'::jsonb,
    product_specs = 'Apps: Word, Excel, PowerPoint, Outlook, Teams, OneDrive, SharePoint; Storage: 1TB per user; Email: 50GB mailbox; Security: Advanced Threat Protection, DLP',
    product_long_description = 'Microsoft 365 combines the Office apps you know with cloud services like OneDrive and Teams to help people work together from anywhere. Get premium Office apps, 1TB cloud storage, advanced security, and ongoing updates in one subscription. Create professional documents with Word, analyze data in Excel, design presentations in PowerPoint, and manage email with Outlook. Collaborate in real-time with co-authoring in Office apps and file sharing through OneDrive and SharePoint. Microsoft Teams brings chat, meetings, calling, and collaboration together. Enterprise plans include advanced security with threat protection, information protection, and compliance tools. Mobile apps and web versions ensure productivity on any device. AI-powered features like Editor in Word, Designer in PowerPoint, and Excel insights help you work smarter.',
    product_faq = '["Q: What is included in Microsoft 365? A: Office apps (Word, Excel, PowerPoint, Outlook, OneNote, Publisher, Access), OneDrive cloud storage, Microsoft Teams, Exchange email, SharePoint, and security features.", "Q: Can I use Office apps offline? A: Yes. Desktop apps work offline, and changes sync when you reconnect. Web and mobile apps require internet connectivity.", "Q: How many devices can I install Office on? A: Microsoft 365 Business allows installation on 5 PCs/Macs, 5 tablets, and 5 smartphones per user.", "Q: What is the difference between Business and Enterprise plans? A: Enterprise plans include advanced security features like Advanced Threat Protection, eDiscovery, Rights Management, and unlimited cloud storage.", "Q: Can we migrate from Google Workspace? A: Yes. Microsoft provides migration tools and services to move email, calendar, files, and user accounts from Google Workspace."]'::jsonb,
    product_reviews_1 = 'Teams has become our central hub for everything - chat, meetings, file sharing. Integration with Office apps is seamless. - IT Manager, Healthcare',
    product_reviews_2 = 'The advanced security features give us peace of mind. Threat protection and DLP are essential for our compliance requirements. - CISO, Financial Services',
    product_reviews_3 = 'OneDrive file sync works flawlessly across all devices. We can work from anywhere with confidence our data is secure and backed up. - Operations Director, Consulting Firm',
    product_geo_delivery = 'Available in 180+ countries • Global data centers',
    product_policy_trust = '30-day trial available • 99.9% uptime guarantee • 24/7 support • ISO & SOC compliance',
    meta_title = 'Microsoft 365 - Productivity Cloud | Denver Infra',
    meta_description = 'Boost productivity with Microsoft 365. Office apps, Teams, OneDrive, and enterprise security. Work from anywhere with premium tools.',
    og_title = 'Microsoft 365 - Complete Productivity Solution',
    og_description = 'Office applications, cloud storage, Teams collaboration, and enterprise security. Everything your business needs to work smarter and more securely.'
  WHERE site_id = denver_site_id AND slug = 'microsoft-365';

  -- 7. Salesforce
  UPDATE public.products
  SET
    product_h1 = 'Transform Your Business with Salesforce CRM',
    product_subheading = 'The world''s #1 CRM platform trusted by 150,000+ companies',
    product_setup = 'Professional implementation services available • Cloud-native platform',
    product_highlights = '["AI-powered Einstein analytics", "Customizable workflows", "Mobile-first design", "AppExchange with 3,000+ apps"]'::jsonb,
    product_specs = 'Deployment: Cloud-based; Editions: Essentials, Professional, Enterprise, Unlimited; Integration: 3,000+ AppExchange apps; Support: Tiered support options; Mobile: iOS & Android apps',
    product_long_description = 'Salesforce is the world''s leading customer relationship management platform, empowering companies to connect with customers in entirely new ways. Built on a unified platform, Salesforce brings together sales, service, marketing, commerce, and IT teams with a shared view of customer information. The Sales Cloud helps teams close more deals with intelligent automation, AI-powered insights, and collaboration tools. Service Cloud delivers exceptional customer service across every channel with case management, knowledge bases, and AI-powered chatbots. Marketing Cloud enables personalized customer journeys across email, mobile, social, and advertising. Commerce Cloud powers seamless shopping experiences across B2B and B2C. The Salesforce Platform allows businesses to build custom applications without extensive coding. Einstein AI brings predictive analytics, lead scoring, and opportunity insights to every user. With over 3,000 pre-built integrations available on AppExchange, Salesforce connects to virtually any business system.',
    product_faq = '["Q: What makes Salesforce different from other CRMs? A: Salesforce offers unparalleled customization, a vast ecosystem of apps and integrations, industry-leading AI capabilities, and the most comprehensive suite covering sales, service, marketing, and beyond.", "Q: How much does Salesforce cost? A: Pricing varies by product and edition. Sales Cloud Essentials starts at $25/user/month. Professional, Enterprise, and Unlimited editions offer progressively more features.", "Q: Is Salesforce difficult to learn? A: While powerful, the interface is designed to be intuitive. Salesforce offers free Trailhead learning modules. Many companies work with consultants for implementation and training.", "Q: Can Salesforce be customized for our industry? A: Absolutely. Salesforce offers industry-specific clouds for healthcare, financial services, manufacturing, nonprofit, education, and more. Extensive customization available.", "Q: How secure is customer data in Salesforce? A: Industry-leading security with ISO 27001, SOC 2 Type II compliance, GDPR readiness, encryption at rest and in transit, role-based access controls, and audit trails."]'::jsonb,
    product_reviews_1 = 'Salesforce transformed how we engage with customers. The 360-degree view enables our teams to deliver personalized experiences at scale. - Chief Customer Officer, Telecommunications',
    product_reviews_2 = 'Einstein AI has dramatically improved our sales forecasting accuracy. We are making data-driven decisions instead of relying on gut feelings. - VP Sales, Technology',
    product_reviews_3 = 'The AppExchange ecosystem means we can extend Salesforce to meet very specific needs without custom development. It is incredibly powerful. - Director of Operations, Healthcare',
    product_geo_delivery = 'Global availability • Data centers worldwide',
    product_policy_trust = 'Free 30-day trial • Extensive Trailhead training • 99.9% uptime guarantee • Premier support available',
    meta_title = 'Salesforce CRM - The World''s #1 CRM Platform | Denver Infra',
    meta_description = 'Grow your business with Salesforce, the world''s #1 CRM. AI-powered sales, service, and marketing solutions trusted by 150,000+ companies globally.',
    og_title = 'Salesforce - Customer 360 for Sales, Service & Marketing',
    og_description = 'Transform customer relationships with Salesforce CRM. AI-powered insights, 360-degree customer view, and extensive ecosystem. Industry-leading platform.'
  WHERE site_id = denver_site_id AND slug = 'salesforce';

END $$;

-- Verify updates
SELECT 
  name,
  slug,
  CASE 
    WHEN product_h1 IS NOT NULL THEN '✓'
    ELSE '○'
  END as has_h1,
  CASE 
    WHEN product_long_description IS NOT NULL THEN '✓'
    ELSE '○'
  END as has_long_desc,
  CASE 
    WHEN product_faq IS NOT NULL THEN '✓'
    ELSE '○'
  END as has_faq,
  CASE 
    WHEN meta_title IS NOT NULL THEN '✓'
    ELSE '○'
  END as has_meta
FROM public.products
WHERE site_id = (SELECT id FROM public.sites WHERE domain = 'denverinfra.com' LIMIT 1)
AND slug IN (
  'stronglink-email-security', 
  'hubspot-crm', 
  'google-workspace', 
  'slack', 
  'shopify',
  'microsoft-365',
  'salesforce'
)
ORDER BY name;
