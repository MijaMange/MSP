-- Complete product content for ALL denverinfra.com products
-- Run this script in Supabase SQL Editor after basic product seeding

DO $$
DECLARE
  denver_site_id UUID;
BEGIN
  -- Get the site_id for denverinfra.com
  SELECT id INTO denver_site_id FROM public.sites WHERE domain = 'denverinfra.com' LIMIT 1;

  -- Update Stronglink Email Security
  UPDATE public.products
  SET
    product_h1 = 'Enterprise Email Security & Threat Protection',
    product_subheading = 'Advanced email security solution protecting against phishing, malware, and data breaches with AI-powered threat detection.',
    product_setup = '1. Initial security assessment and configuration
2. Integration with existing email infrastructure
3. Policy setup and user training
4. Monitoring dashboard activation
5. Ongoing threat intelligence updates',
    product_highlights = '[
      {"title": "AI Threat Detection", "description": "Machine learning identifies and blocks sophisticated email threats in real-time"},
      {"title": "Zero-Day Protection", "description": "Advanced sandboxing protects against unknown malware and ransomware"},
      {"title": "Data Loss Prevention", "description": "Automated DLP policies prevent sensitive data from leaving your organization"},
      {"title": "Compliance Ready", "description": "Meet GDPR, HIPAA, and SOC 2 requirements with built-in compliance tools"}
    ]'::jsonb,
    product_specs = 'Cloud-based deployment | 99.99% uptime SLA | Supports all major email platforms | Real-time threat intelligence | Advanced reporting and analytics | Mobile device support',
    product_long_description = 'Stronglink Email Security provides comprehensive protection for your organization''s email infrastructure. Our AI-powered solution analyzes millions of data points to identify and neutralize email-borne threats before they reach your users. With advanced sandboxing technology, we protect against zero-day attacks and sophisticated phishing campaigns. The platform integrates seamlessly with Office 365, Google Workspace, and on-premise email servers, providing unified protection across your entire organization. Our intelligent DLP engine prevents accidental data leaks while maintaining user productivity. Real-time dashboards give your security team complete visibility into email threats, user behavior, and compliance status.',
    product_faq = '[
      {"question": "How quickly can Stronglink be deployed?", "answer": "Most organizations are fully protected within 24-48 hours. Our cloud-based solution requires no hardware installation."},
      {"question": "Does it work with our existing email system?", "answer": "Yes, Stronglink integrates with all major email platforms including Office 365, Google Workspace, and on-premise Exchange servers."},
      {"question": "What kind of threats does it protect against?", "answer": "Stronglink protects against phishing, malware, ransomware, business email compromise, zero-day threats, and data exfiltration."},
      {"question": "Is training included?", "answer": "Yes, we provide comprehensive administrator training and optional end-user security awareness training."}
    ]'::jsonb,
    product_reviews_1 = 'Stronglink has dramatically reduced our email security incidents. The AI detection caught threats our previous solution missed. Highly recommended for enterprise security.',
    product_reviews_2 = 'Implementation was smooth and support team was excellent. The reporting features give us great visibility into our email security posture.',
    product_reviews_3 = 'Best investment we made in cybersecurity. The DLP features alone have saved us from multiple potential data breaches.',
    product_geo_delivery = 'Available worldwide with data centers in North America, Europe, and Asia-Pacific. Local data residency options available for compliance requirements.',
    product_policy_trust = '30-day money-back guarantee | 24/7/365 security operations center | SOC 2 Type II certified | GDPR compliant | 99.99% uptime SLA',
    meta_title = 'Stronglink Email Security - Enterprise Email Threat Protection | Denver Infra',
    meta_description = 'Protect your organization with Stronglink Email Security. AI-powered threat detection, zero-day protection, and DLP. 99.99% uptime SLA. Get a free assessment.',
    og_title = 'Enterprise Email Security by Stronglink - Advanced Threat Protection',
    og_description = 'AI-powered email security protecting against phishing, malware, and data breaches. Trusted by Fortune 500 companies.'
  WHERE site_id = denver_site_id AND slug = 'stronglink-email-security';

  -- Update HubSpot CRM
  UPDATE public.products
  SET
    product_h1 = 'Complete CRM & Marketing Platform for Growth',
    product_subheading = 'All-in-one CRM, marketing automation, and sales platform that helps businesses grow better.',
    product_setup = '1. Account creation and team onboarding
2. Import existing contacts and data
3. Customize pipelines and workflows
4. Set up email marketing and automation
5. Training and optimization sessions',
    product_highlights = '[
      {"title": "Free CRM Tools", "description": "Get started with powerful free CRM tools for unlimited users"},
      {"title": "Marketing Automation", "description": "Create sophisticated automated campaigns that nurture leads"},
      {"title": "Sales Pipeline", "description": "Visual pipeline management with deal tracking and forecasting"},
      {"title": "Unified Platform", "description": "All marketing, sales, and service tools in one integrated system"}
    ]'::jsonb,
    product_specs = 'Cloud-based SaaS | Unlimited users on free tier | Mobile apps (iOS/Android) | 500+ integrations | Advanced reporting | API access',
    product_long_description = 'HubSpot is the leading CRM and inbound marketing platform designed to help businesses attract, engage, and delight customers. Unlike traditional CRMs, HubSpot provides a complete suite of tools for marketing, sales, and customer service teams. The platform''s free CRM gives you unlimited users and core features, while premium hubs add advanced automation, AI-powered insights, and enterprise-grade tools. With HubSpot, you can manage your entire customer journey from first website visit to closed deal and ongoing support. The platform''s unified database ensures all teams work from the same customer data, eliminating silos and improving collaboration. Built-in analytics show you exactly which marketing efforts drive revenue, helping you optimize your entire go-to-market strategy.',
    product_faq = '[
      {"question": "Is HubSpot really free?", "answer": "Yes! HubSpot offers a robust free CRM with unlimited users, contacts, and essential features. You can upgrade to premium hubs as you grow."},
      {"question": "How long does implementation take?", "answer": "Basic setup can be done in hours. Full implementation with custom workflows and integrations typically takes 2-4 weeks."},
      {"question": "Can we migrate data from our current CRM?", "answer": "Yes, HubSpot provides migration tools and services for all major CRMs including Salesforce, Zoho, and Pipedrive."},
      {"question": "Do you provide training?", "answer": "Yes, we include onboarding training and HubSpot provides extensive free certification courses and documentation."}
    ]'::jsonb,
    product_reviews_1 = 'Switching to HubSpot transformed our marketing and sales alignment. The automation features alone saved us 20+ hours per week.',
    product_reviews_2 = 'User-friendly interface and excellent customer support. The free CRM was perfect for getting started, and scaling up was seamless.',
    product_reviews_3 = 'Best all-in-one platform we''ve used. The reporting gives us clear visibility into our entire funnel from visitor to customer.',
    product_geo_delivery = 'Available globally with data centers in US, EU, and APAC. Supports multiple languages and currencies.',
    product_policy_trust = 'Free forever CRM tier | 99.9% uptime guarantee | SOC 2 Type II certified | GDPR compliant | 30-day money-back on premium tiers',
    meta_title = 'HubSpot CRM & Marketing Platform - Free CRM for Growing Businesses | Denver Infra',
    meta_description = 'Get HubSpot''s complete CRM and marketing platform. Free CRM with unlimited users, marketing automation, and sales tools. Start growing better today.',
    og_title = 'HubSpot CRM - All-in-One Marketing & Sales Platform',
    og_description = 'Free CRM with unlimited users. Marketing automation, sales pipeline, and customer service tools in one platform.'
  WHERE site_id = denver_site_id AND slug = 'hubspot-crm';

  -- Update Google Workspace
  UPDATE public.products
  SET
    product_h1 = 'Professional Business Email & Collaboration Suite',
    product_subheading = 'Gmail, Drive, Meet, Docs, and more - everything your team needs to collaborate effectively from anywhere.',
    product_setup = '1. Domain verification and DNS setup
2. User account creation and provisioning
3. Email migration from existing provider
4. Security and admin controls configuration
5. Team training and rollout',
    product_highlights = '[
      {"title": "Professional Email", "description": "Custom email addresses with powerful Gmail interface and 30GB+ storage per user"},
      {"title": "Cloud Storage", "description": "Secure cloud storage with Google Drive, shared drives, and unlimited file versioning"},
      {"title": "Video Meetings", "description": "HD video conferencing for up to 500 participants with Google Meet"},
      {"title": "Real-time Collaboration", "description": "Work together simultaneously in Docs, Sheets, and Slides"}
    ]'::jsonb,
    product_specs = 'Cloud-based | 30GB-5TB storage per user | 99.9% uptime SLA | Mobile apps | Admin controls | Advanced security | 24/7 support',
    product_long_description = 'Google Workspace (formerly G Suite) is the complete cloud productivity and collaboration platform used by millions of businesses worldwide. Get professional email on your company domain powered by Gmail, along with all the collaborative tools your team needs including Google Drive for file storage and sharing, Google Meet for video conferencing, Google Docs, Sheets, and Slides for document creation, and Google Calendar for scheduling. All tools are designed for real-time collaboration, allowing multiple team members to work on the same files simultaneously. Advanced admin controls give you complete visibility and control over your organization''s data, while built-in security features including 2-step verification, encryption, and AI-powered threat detection keep your business safe. With 99.9% guaranteed uptime and 24/7 support, Google Workspace is the reliable foundation for modern business productivity.',
    product_faq = '[
      {"question": "Can we keep our existing email addresses?", "answer": "Yes! We migrate all your existing emails, contacts, and calendars to Google Workspace with zero downtime."},
      {"question": "How much storage do we get?", "answer": "Business Starter includes 30GB per user, Business Standard 2TB per user, and Business Plus 5TB per user with option for more."},
      {"question": "Is our data secure?", "answer": "Absolutely. Google Workspace includes enterprise-grade security with encryption, 2FA, DLP, and advanced threat protection."},
      {"question": "What about offline access?", "answer": "Yes, Gmail, Drive, Docs, Sheets, and Slides all support offline mode so you can work without internet."}
    ]'::jsonb,
    product_reviews_1 = 'Migrating to Google Workspace was the best decision for our remote team. Collaboration has never been easier.',
    product_reviews_2 = 'Reliable, secure, and easy to manage. The admin controls give us complete visibility while users love the familiar interface.',
    product_reviews_3 = 'Google Meet has replaced our expensive video conferencing solution and the integration with Calendar makes scheduling effortless.',
    product_geo_delivery = 'Available worldwide with data centers globally. Supports 50+ languages.',
    product_policy_trust = '14-day free trial | 99.9% uptime SLA | ISO 27001 certified | GDPR compliant | SOC 2/3 audited | 24/7 support',
    meta_title = 'Google Workspace - Professional Email & Collaboration Tools | Denver Infra',
    meta_description = 'Get Google Workspace for your business. Professional Gmail, unlimited Drive storage, Google Meet video, and real-time collaboration tools. Try free for 14 days.',
    og_title = 'Google Workspace - Business Email, Drive, Meet & Collaboration',
    og_description = 'Professional business email on your domain, cloud storage, video meetings, and real-time collaboration. Trusted by millions worldwide.'
  WHERE site_id = denver_site_id AND slug = 'google-workspace';

  -- Update Slack
  UPDATE public.products
  SET
    product_h1 = 'Team Communication & Collaboration Hub',
    product_subheading = 'Where work happens - connect your team, tools, and conversations in one powerful platform.',
    product_setup = '1. Create workspace and invite team members
2. Organize channels by teams and projects
3. Integrate essential tools and apps
4. Set up workflows and automations
5. Enable security and compliance features',
    product_highlights = '[
      {"title": "Organized Channels", "description": "Dedicated spaces for teams, projects, and topics keep conversations focused and searchable"},
      {"title": "2000+ Integrations", "description": "Connect all your tools including Google Drive, Salesforce, Jira, and GitHub"},
      {"title": "Workflow Automation", "description": "Automate routine tasks and approvals without writing code"},
      {"title": "Voice & Video Huddles", "description": "Jump into instant audio or video calls with screen sharing right from your channel"}
    ]'::jsonb,
    product_specs = 'Cloud-based | Desktop & mobile apps | Unlimited message history (paid plans) | File sharing up to 1GB | Enterprise-grade security | Custom integrations with API',
    product_long_description = 'Slack revolutionizes how teams communicate and collaborate. Instead of scattered emails and missed messages, Slack organizes all your team''s conversations in channels where everyone can stay informed and engaged. Channels can be created for any team, project, or topic, making it easy to find the right conversation and get quick answers. With powerful search functionality, you can find any message, file, or decision from months ago in seconds. Slack''s 2000+ app integrations bring all your tools into one place - get notifications from Salesforce, share Google Docs, track Jira tickets, and monitor GitHub commits without leaving Slack. Workflow Builder lets you automate routine tasks like standup reports, approval processes, and onboarding checklists. Huddles provide instant voice or video calls when you need to discuss something in real-time. Enterprise-grade security, compliance features, and admin controls make Slack suitable for organizations of any size.',
    product_faq = '[
      {"question": "Is Slack free?", "answer": "Yes, Slack offers a free plan with limited message history and features. Paid plans unlock unlimited history, integrations, and advanced features."},
      {"question": "How is Slack different from email?", "answer": "Slack organizes conversations by topic in channels, making discussions transparent and searchable. It''s faster, more collaborative, and easier to track than email."},
      {"question": "Can we integrate our existing tools?", "answer": "Yes, Slack integrates with 2000+ apps including Google Workspace, Microsoft 365, Salesforce, Zoom, Jira, and GitHub."},
      {"question": "Is Slack secure for enterprise use?", "answer": "Absolutely. Slack Enterprise Grid offers advanced security, compliance, data residency, and controls needed for large organizations."}
    ]'::jsonb,
    product_reviews_1 = 'Slack transformed our remote team communication. We''re faster, more aligned, and email volume dropped 60%.',
    product_reviews_2 = 'The integrations are game-changing. Having all our tools connected in Slack saves hours of context-switching every day.',
    product_reviews_3 = 'Channels keep projects organized and searchable history means nothing gets lost. Best collaboration tool we''ve ever used.',
    product_geo_delivery = 'Available worldwide. Enterprise Grid offers data residency in specific regions for compliance.',
    product_policy_trust = 'Free plan available | SOC 2 & SOC 3 certified | GDPR & FINRA compliant | 99.99% uptime SLA (Enterprise) | ISO 27001 certified',
    meta_title = 'Slack - Team Communication & Collaboration Platform | Denver Infra',
    meta_description = 'Connect your team with Slack. Organized channels, 2000+ integrations, workflow automation, and instant huddles. Try free today.',
    og_title = 'Slack - Where Work Happens',
    og_description = 'Team communication platform with channels, integrations, and automation. Trusted by companies worldwide for better collaboration.'
  WHERE site_id = denver_site_id AND slug = 'slack';

  -- Update Shopify
  UPDATE public.products
  SET
    product_h1 = 'Complete E-commerce Platform for Your Online Store',
    product_subheading = 'Build, manage, and grow your online business with the world''s leading e-commerce platform.',
    product_setup = '1. Store creation and branding setup
2. Product catalog import and organization
3. Payment gateway configuration
4. Shipping and tax settings
5. Theme customization and launch',
    product_highlights = '[
      {"title": "Easy Store Builder", "description": "Beautiful, mobile-optimized themes that require no coding to customize"},
      {"title": "Secure Payments", "description": "Accept credit cards, digital wallets, and 100+ payment methods worldwide"},
      {"title": "Multi-channel Selling", "description": "Sell on your website, social media, marketplaces, and in-person with POS"},
      {"title": "Built-in Marketing", "description": "Email marketing, SEO tools, and social media integration to grow your audience"}
    ]'::jsonb,
    product_specs = 'Cloud-based | Unlimited products | Abandoned cart recovery | SEO & marketing tools | Mobile app for management | 24/7 support | 6000+ apps',
    product_long_description = 'Shopify is the complete commerce platform that lets you start, grow, and manage a business. Over 2 million businesses worldwide trust Shopify to sell online, on social media, and in person. Start with a beautiful online store - choose from dozens of professional themes and customize everything without touching code. Add your products, set up payments with Shopify Payments (or choose from 100+ other gateways), configure shipping and taxes, and you''re ready to sell. Shopify''s built-in marketing tools help you reach customers through email campaigns, SEO optimization, and social media integration. Sell on Instagram, Facebook, Amazon, eBay, and more from a single dashboard. Shopify POS lets you sell in person at markets, pop-ups, or retail locations with full inventory sync. Advanced analytics show you exactly how your business is performing. With 24/7 support, a thriving community, and 6000+ apps to extend functionality, Shopify grows with your business from first sale to IPO.',
    product_faq = '[
      {"question": "Do I need technical skills to use Shopify?", "answer": "No! Shopify is designed for non-technical users. You can build a professional store with no coding required."},
      {"question": "What are the transaction fees?", "answer": "With Shopify Payments (included), there are no transaction fees. Using third-party payment gateways incurs a small fee."},
      {"question": "Can I sell both physical and digital products?", "answer": "Yes, Shopify supports physical products, digital downloads, services, subscriptions, and gift cards."},
      {"question": "What if I need help?", "answer": "Shopify provides 24/7 support via phone, email, and live chat, plus extensive documentation and community forums."}
    ]'::jsonb,
    product_reviews_1 = 'Launched our store in a weekend with zero coding. Six months later we''re doing $50K/month. Shopify made it all possible.',
    product_reviews_2 = 'The app ecosystem is incredible. We''ve added reviews, subscriptions, and advanced shipping without any developer help.',
    product_reviews_3 = 'Best e-commerce platform for scaling. Started with Basic, grew to Plus. The platform handled our growth seamlessly.',
    product_geo_delivery = 'Available worldwide with support for multiple currencies, languages, and local payment methods in 175+ countries.',
    product_policy_trust = '14-day free trial | 99.98% uptime | PCI DSS compliant | 24/7 support | 256-bit SSL encryption | No revenue limits',
    meta_title = 'Shopify E-commerce Platform - Build Your Online Store | Denver Infra',
    meta_description = 'Start your online business with Shopify. Easy store builder, secure payments, multi-channel selling, and built-in marketing. Try free for 14 days.',
    og_title = 'Shopify - Build Your Online Store',
    og_description = 'Complete e-commerce platform trusted by 2M+ businesses. Beautiful themes, secure payments, and powerful tools to grow your business.'
  WHERE site_id = denver_site_id AND slug = 'shopify';

  -- Update Microsoft 365
  UPDATE public.products
  SET
    product_h1 = 'Complete Business Productivity Suite',
    product_subheading = 'Office apps, professional email, cloud storage, and Teams collaboration - everything your business needs.',
    product_setup = '1. Domain verification and tenant setup
2. User licensing and account creation
3. Email migration and configuration
4. Teams and SharePoint setup
5. Security policies and compliance configuration',
    product_highlights = '[
      {"title": "Office Apps", "description": "Desktop and web versions of Word, Excel, PowerPoint, Outlook, and more"},
      {"title": "Microsoft Teams", "description": "Video meetings, chat, calls, and collaboration in one app"},
      {"title": "1TB Cloud Storage", "description": "OneDrive for Business with advanced sharing and security controls"},
      {"title": "Advanced Security", "description": "Enterprise-grade security with threat protection and compliance tools"}
    ]'::jsonb,
    product_specs = 'Desktop & web apps | 1TB storage per user | 99.9% uptime SLA | Advanced security | Mobile apps | Teams video (up to 300 participants) | 24/7 support',
    product_long_description = 'Microsoft 365 (formerly Office 365) is the comprehensive productivity and collaboration platform that combines the Office apps you know with powerful cloud services. Get the latest versions of Word, Excel, PowerPoint, Outlook, and OneNote on Windows, Mac, and mobile devices, always updated with the newest features. Professional business email on your custom domain with a 50GB mailbox and advanced calendaring. Microsoft Teams brings together chat, video meetings, calling, and collaboration - making it easy for teams to work together from anywhere. OneDrive for Business provides 1TB of cloud storage per user with intelligent file sync, sharing, and real-time co-authoring. SharePoint enables you to create intranet sites, share documents, and manage content across your organization. Advanced security features including Advanced Threat Protection, Data Loss Prevention, and encryption keep your business protected. With compliance tools for GDPR, HIPAA, SOC 2, and more, Microsoft 365 meets enterprise requirements while being simple enough for small businesses.',
    product_faq = '[
      {"question": "What''s included in Microsoft 365?", "answer": "Office apps (Word, Excel, PowerPoint, Outlook, etc.), Teams, Exchange email, OneDrive (1TB), SharePoint, and advanced security tools."},
      {"question": "Can we use our existing Office licenses?", "answer": "Microsoft 365 includes always-updated Office apps. We can help you migrate from perpetual licenses to the subscription model."},
      {"question": "How does Teams compare to Zoom?", "answer": "Teams includes video meetings plus chat, calling, and deep Office integration in one app - often eliminating the need for separate tools."},
      {"question": "Is migration from Google Workspace possible?", "answer": "Yes, we provide full migration services for email, calendars, contacts, and files from Google Workspace to Microsoft 365."}
    ]'::jsonb,
    product_reviews_1 = 'Switching to Microsoft 365 unified our scattered tools. Having email, files, and Teams in one platform improved our efficiency significantly.',
    product_reviews_2 = 'The security features are enterprise-grade. Advanced Threat Protection has blocked numerous sophisticated attacks.',
    product_reviews_3 = 'Teams replaced three separate tools for us. Video quality is excellent and the Office integration makes collaboration seamless.',
    product_geo_delivery = 'Available worldwide with data centers in 60+ regions. Supports 100+ languages.',
    product_policy_trust = '30-day free trial | 99.9% uptime SLA | ISO 27001 certified | GDPR & HIPAA compliant | SOC 2 audited | 24/7 support',
    meta_title = 'Microsoft 365 - Business Productivity & Collaboration Suite | Denver Infra',
    meta_description = 'Get Microsoft 365 for your business. Office apps, Teams, professional email, 1TB OneDrive, and enterprise security. Try free for 30 days.',
    og_title = 'Microsoft 365 - Office, Teams, Email & Cloud Storage',
    og_description = 'Complete business productivity suite with Office apps, Microsoft Teams, email, and 1TB cloud storage. Enterprise-grade security included.'
  WHERE site_id = denver_site_id AND slug = 'microsoft-365';

  -- Update Salesforce
  UPDATE public.products
  SET
    product_h1 = 'World''s #1 CRM Platform',
    product_subheading = 'Complete CRM solution to connect with customers, close deals faster, and grow your business.',
    product_setup = '1. Salesforce org setup and configuration
2. Data migration from existing systems
3. Custom object and workflow creation
4. User training and role assignment
5. Integration with existing tools',
    product_highlights = '[
      {"title": "Sales Cloud", "description": "Manage leads, opportunities, and customer relationships with AI-powered insights"},
      {"title": "Marketing Automation", "description": "Create personalized customer journeys across email, social, and advertising"},
      {"title": "Service Cloud", "description": "Deliver exceptional customer service with case management and AI chatbots"},
      {"title": "Einstein AI", "description": "Built-in artificial intelligence provides predictions, recommendations, and automation"}
    ]'::jsonb,
    product_specs = 'Cloud-based | Unlimited customization | AppExchange with 5000+ apps | Mobile apps | API access | Advanced analytics | Lightning platform',
    product_long_description = 'Salesforce is the world''s leading customer relationship management (CRM) platform, trusted by over 150,000 companies worldwide. Sales Cloud gives your team complete visibility into the sales pipeline with lead and opportunity management, contact and account tracking, and powerful forecasting tools. Einstein AI provides intelligent insights - predicting which deals will close, recommending next best actions, and automating data entry. Marketing Cloud enables sophisticated customer journeys with email marketing, social media management, advertising, and deep personalization based on customer behavior. Service Cloud transforms customer support with case management, knowledge bases, AI-powered chatbots, and omnichannel support across phone, email, chat, and social media. The Salesforce platform is infinitely customizable - create custom objects, fields, and workflows without code using point-and-click tools, or extend with custom code when needed. AppExchange offers 5,000+ pre-built integrations and apps. With Salesforce, sales, marketing, and service teams work from a single source of truth, providing customers with consistent, personalized experiences at every touchpoint.',
    product_faq = '[
      {"question": "Why is Salesforce more expensive than other CRMs?", "answer": "Salesforce provides enterprise-grade capabilities, unlimited customization, AI features, and complete platform extensibility that basic CRMs can''t match."},
      {"question": "How long does Salesforce implementation take?", "answer": "Basic implementations can be done in 4-6 weeks. Complex implementations with extensive customization may take 3-6 months."},
      {"question": "Do we need a Salesforce administrator?", "answer": "We recommend having a dedicated admin for larger deployments. For smaller teams, we provide training for a power user to manage the system."},
      {"question": "Can Salesforce integrate with our other systems?", "answer": "Yes, Salesforce offers robust APIs and 5,000+ pre-built integrations on AppExchange for virtually any business system."}
    ]'::jsonb,
    product_reviews_1 = 'Salesforce transformed our sales process. Einstein AI predictions help us prioritize deals and our close rate improved 35%.',
    product_reviews_2 = 'The platform''s flexibility is unmatched. We''ve customized it to fit our unique business processes without hiring developers.',
    product_reviews_3 = 'Integration with our marketing automation created a seamless lead-to-customer journey. ROI was evident within 6 months.',
    product_geo_delivery = 'Available worldwide with data centers in North America, Europe, Asia Pacific, and more. Multi-language support.',
    product_policy_trust = '30-day free trial | 99.9% uptime SLA | ISO 27001 certified | SOC 2 Type II | GDPR compliant | 24/7 support',
    meta_title = 'Salesforce CRM - World''s #1 Customer Relationship Management Platform | Denver Infra',
    meta_description = 'Get Salesforce CRM for your business. Sales Cloud, Marketing Cloud, Service Cloud, and Einstein AI. Trusted by 150,000+ companies. Try free for 30 days.',
    og_title = 'Salesforce - #1 CRM Platform',
    og_description = 'Complete CRM solution with Sales Cloud, Marketing Cloud, Service Cloud, and AI. Connect with customers and grow your business.'
  WHERE site_id = denver_site_id AND slug = 'salesforce';

  -- Update AWS
  UPDATE public.products
  SET
    product_h1 = 'Complete Cloud Computing Platform',
    product_subheading = 'Secure, reliable, and scalable cloud infrastructure with 200+ services for compute, storage, databases, and more.',
    product_setup = '1. AWS account creation and organization setup
2. Identity and access management (IAM) configuration
3. Network architecture design and VPC setup
4. Service provisioning and configuration
5. Security hardening and compliance setup',
    product_highlights = '[
      {"title": "200+ Services", "description": "Comprehensive cloud services from compute and storage to AI/ML and IoT"},
      {"title": "Global Infrastructure", "description": "31 geographic regions with 99 availability zones for low latency and high availability"},
      {"title": "Enterprise Security", "description": "Advanced security tools, encryption, compliance certifications, and dedicated support"},
      {"title": "Pay-as-you-go", "description": "No upfront costs - only pay for what you use with flexible pricing models"}
    ]'::jsonb,
    product_specs = 'Global cloud platform | 200+ services | 99.99% SLA on core services | Auto-scaling | Advanced security | 24/7 enterprise support available',
    product_long_description = 'Amazon Web Services (AWS) is the world''s most comprehensive and broadly adopted cloud platform, offering over 200 fully featured services from data centers globally. AWS provides on-demand access to compute power (EC2), storage (S3), databases (RDS, DynamoDB), networking, and specialized services for machine learning, IoT, analytics, and more. Build and deploy applications faster without managing physical infrastructure. EC2 provides secure, resizable compute capacity with auto-scaling to handle traffic spikes. S3 offers unlimited object storage with 11 9s of durability. RDS makes it easy to set up, operate, and scale relational databases in the cloud. AWS Lambda lets you run code without provisioning servers - pay only for compute time you consume. With 31 regions and 99 availability zones worldwide, you can deploy applications close to your users for low latency. AWS is trusted by millions of customers including startups, enterprises, and government agencies for its security, reliability, and innovation. Comprehensive compliance certifications meet requirements for HIPAA, PCI DSS, SOC, ISO, and more.',
    product_faq = '[
      {"question": "Is AWS expensive?", "answer": "AWS follows pay-as-you-go pricing with no upfront costs. Many services have free tiers, and costs scale with usage. We help optimize for cost efficiency."},
      {"question": "Do we need cloud expertise to use AWS?", "answer": "We provide AWS expertise including architecture design, implementation, and ongoing management. We train your team or manage it for you."},
      {"question": "How secure is AWS?", "answer": "AWS provides industry-leading security with encryption, DDoS protection, compliance certifications, and security tools. Many compliance requirements are met."},
      {"question": "Can we migrate our existing applications to AWS?", "answer": "Yes, we provide complete migration services for servers, databases, and applications from on-premise or other clouds to AWS."}
    ]'::jsonb,
    product_reviews_1 = 'Migrating to AWS eliminated our data center costs and improved reliability. The auto-scaling has been game-changing during traffic spikes.',
    product_reviews_2 = 'The breadth of services is incredible. We started with EC2 and S3, now use 15+ services including Lambda, RDS, and SageMaker.',
    product_reviews_3 = 'AWS Support and comprehensive documentation made our cloud journey smooth. Security tools give us confidence in our compliance posture.',
    product_geo_delivery = 'Available worldwide with 31 geographic regions, 99 availability zones, and 400+ edge locations.',
    product_policy_trust = 'Free tier available | 99.99% SLA on core services | SOC 1/2/3 certified | ISO 27001 | PCI DSS | HIPAA eligible | 24/7 support',
    meta_title = 'Amazon Web Services (AWS) - Complete Cloud Computing Platform | Denver Infra',
    meta_description = 'Get AWS cloud infrastructure with 200+ services. Secure, scalable compute, storage, databases, and more. Global infrastructure. Free tier available.',
    og_title = 'AWS - Cloud Computing Platform',
    og_description = 'World''s most comprehensive cloud platform with 200+ services, global infrastructure, enterprise security, and pay-as-you-go pricing.'
  WHERE site_id = denver_site_id AND slug = 'aws';

  -- Update Google Cloud
  UPDATE public.products
  SET
    product_h1 = 'Google Cloud Platform - Infrastructure & AI Services',
    product_subheading = 'Enterprise-grade cloud computing with advanced AI/ML capabilities, powered by Google''s global infrastructure.',
    product_setup = '1. GCP account and project setup
2. IAM roles and service accounts configuration
3. Network and VPC design
4. Service provisioning and deployment
5. Monitoring and security setup',
    product_highlights = '[
      {"title": "Advanced AI/ML", "description": "Industry-leading AI and machine learning tools including Vertex AI and AutoML"},
      {"title": "Google Infrastructure", "description": "Run on the same infrastructure that powers Google Search and YouTube"},
      {"title": "BigQuery Analytics", "description": "Serverless, highly scalable data warehouse for real-time analytics"},
      {"title": "Kubernetes Engine", "description": "Managed Kubernetes built by the creators of Kubernetes"}
    ]'::jsonb,
    product_specs = 'Global cloud platform | 100+ services | 99.99% SLA | Multi-region deployment | Advanced networking | Live migration | Carbon-neutral',
    product_long_description = 'Google Cloud Platform (GCP) provides cloud computing services running on the same infrastructure Google uses for products like Search, YouTube, and Gmail. GCP offers compute (Compute Engine, Cloud Run), storage (Cloud Storage), databases (Cloud SQL, Firestore, Spanner), and advanced data analytics and AI/ML services. What sets GCP apart is its leadership in data analytics and artificial intelligence. BigQuery lets you analyze petabytes of data using SQL queries that run in seconds. Vertex AI provides end-to-end ML platform for building, deploying, and scaling machine learning models. Google Kubernetes Engine (GKE) is the industry''s most advanced Kubernetes platform, built by the team that created Kubernetes. GCP''s global network is one of the largest in the world, with private fiber connections and edge locations ensuring low latency and high performance. Unique features like live migration mean your VMs stay running even during infrastructure maintenance. GCP is carbon-neutral and committed to running on renewable energy. With per-second billing, committed use discounts, and sustained use discounts, GCP often provides better value than alternatives.',
    product_faq = '[
      {"question": "How is Google Cloud different from AWS?", "answer": "GCP excels in data analytics, AI/ML, and Kubernetes. It offers better pricing models and runs on Google''s ultra-fast global network."},
      {"question": "Can we use Google Cloud for AI/ML projects?", "answer": "Absolutely. GCP is a leader in AI/ML with Vertex AI, AutoML, TensorFlow integration, and pre-trained APIs for vision, language, and more."},
      {"question": "What about hybrid and multi-cloud?", "answer": "GCP Anthos enables you to build and manage applications across GCP, on-premise, and other clouds with a consistent platform."},
      {"question": "Do you provide Google Cloud expertise?", "answer": "Yes, we are Google Cloud partners providing architecture, implementation, migration, and managed services."}
    ]'::jsonb,
    product_reviews_1 = 'BigQuery transformed our analytics capability. Queries that took hours now complete in seconds. The price-to-performance is unbeatable.',
    product_reviews_2 = 'GKE is the best Kubernetes platform we''ve used. Autopilot mode eliminates cluster management overhead completely.',
    product_reviews_3 = 'Vertex AI made machine learning accessible to our team. We deployed our first production ML model in weeks, not months.',
    product_geo_delivery = 'Available worldwide with 37 regions, 112 zones, and 187 network edge locations across 200+ countries.',
    product_policy_trust = '$300 free credit | 99.99% SLA | ISO 27001 | SOC 2/3 | PCI DSS | HIPAA compliant | Carbon-neutral | 24/7 support',
    meta_title = 'Google Cloud Platform (GCP) - Cloud Infrastructure & AI Services | Denver Infra',
    meta_description = 'Get Google Cloud Platform with advanced AI/ML, BigQuery analytics, Kubernetes, and Google''s global infrastructure. $300 free credit. Start today.',
    og_title = 'Google Cloud Platform - Enterprise Cloud & AI',
    og_description = 'Cloud computing powered by Google''s infrastructure. Advanced AI/ML, BigQuery analytics, Kubernetes, and global network.'
  WHERE site_id = denver_site_id AND slug = 'google-cloud';

  -- Update Microsoft Azure
  UPDATE public.products
  SET
    product_h1 = 'Microsoft Azure Cloud Platform',
    product_subheading = 'Enterprise cloud platform with 200+ services for hybrid cloud, AI, and application development.',
    product_setup = '1. Azure subscription and tenant setup
2. Identity and access management with Azure AD
3. Resource group and network architecture
4. Service deployment and configuration
5. Security and compliance implementation',
    product_highlights = '[
      {"title": "Hybrid Cloud Leader", "description": "Seamlessly integrate on-premise infrastructure with Azure Arc and Azure Stack"},
      {"title": "Microsoft Integration", "description": "Native integration with Microsoft 365, Dynamics, Power Platform, and Windows"},
      {"title": "Enterprise AI", "description": "Azure AI and Cognitive Services with OpenAI integration"},
      {"title": "Global Compliance", "description": "More compliance certifications than any cloud provider with 60+ regions"}
    ]'::jsonb,
    product_specs = 'Global cloud platform | 200+ services | 99.99% SLA | 60+ regions | Hybrid capabilities | Active Directory integration | 24/7 support',
    product_long_description = 'Microsoft Azure is a comprehensive cloud computing platform with over 200 products and cloud services. Azure provides infrastructure (VMs, containers, serverless), platform services (App Service, Kubernetes Service), and software services (Azure SQL, Cosmos DB) for building, deploying, and managing applications through Microsoft''s global datacenters. Azure is the hybrid cloud leader - Azure Arc extends Azure services to on-premise and multi-cloud environments, while Azure Stack lets you run Azure services in your datacenter. For enterprises invested in Microsoft, Azure provides unmatched integration with Microsoft 365, Active Directory, Dynamics, and Windows Server. Azure AI offers comprehensive AI and ML services including Azure OpenAI Service for GPT models, Cognitive Services for vision and language, and Azure Machine Learning for custom models. Azure DevOps provides complete CI/CD pipelines for any platform. With 60+ regions worldwide, Azure has the most extensive global footprint of any cloud provider. Azure offers more compliance certifications than competitors, meeting requirements for government, healthcare, and finance. Flexible pricing includes pay-as-you-go, reserved instances, and hybrid benefits for existing Microsoft licenses.',
    product_faq = '[
      {"question": "Why choose Azure over AWS or Google Cloud?", "answer": "Azure excels for hybrid cloud, Microsoft integration, and enterprises with existing Microsoft investments. It offers unique hybrid capabilities."},
      {"question": "Can we use our existing Windows licenses?", "answer": "Yes! Azure Hybrid Benefit lets you use existing Windows Server and SQL Server licenses on Azure for significant cost savings."},
      {"question": "What hybrid cloud options does Azure offer?", "answer": "Azure Arc extends Azure services anywhere, Azure Stack runs Azure in your datacenter, and hybrid networking connects on-premise to cloud seamlessly."},
      {"question": "How does Azure Active Directory work?", "answer": "Azure AD provides identity and access management, integrating with on-premise AD and enabling SSO across Microsoft 365, Azure, and SaaS apps."}
    ]'::jsonb,
    product_reviews_1 = 'Azure''s hybrid capabilities let us modernize gradually. We''re running workloads on-premise and in cloud with consistent management.',
    product_reviews_2 = 'Integration with our Microsoft 365 and AD was seamless. Azure Hybrid Benefit saved us 40% on Windows Server costs.',
    product_reviews_3 = 'Azure OpenAI Service enabled us to build AI features quickly. The enterprise security and compliance were crucial for our industry.',
    product_geo_delivery = 'Available worldwide with 60+ regions (more than any cloud provider), 170+ edge locations, and local data residency options.',
    product_policy_trust = '$200 free credit | 99.99% SLA | ISO 27001 | SOC 1/2/3 | FedRAMP | GDPR | HIPAA | 100+ compliance certifications | 24/7 support',
    meta_title = 'Microsoft Azure - Enterprise Cloud Platform & Hybrid Cloud | Denver Infra',
    meta_description = 'Get Microsoft Azure cloud platform with 200+ services, hybrid cloud, AI, and Microsoft integration. $200 free credit. Start building today.',
    og_title = 'Microsoft Azure - Cloud Computing & Hybrid Cloud Platform',
    og_description = 'Enterprise cloud platform with 200+ services, hybrid cloud leadership, AI capabilities, and Microsoft integration. 60+ global regions.'
  WHERE site_id = denver_site_id AND slug = 'microsoft-azure';

  -- Update BambooHR
  UPDATE public.products
  SET
    product_h1 = 'Complete HR Software for Small & Medium Businesses',
    product_subheading = 'All-in-one HR platform for employee data, hiring, onboarding, time tracking, and performance management.',
    product_setup = '1. Account setup and company configuration
2. Employee data import and organization
3. Workflow and approval customization
4. Integration with payroll and benefits
5. Manager and employee training',
    product_highlights = '[
      {"title": "Centralized HR Data", "description": "Single source of truth for all employee information, documents, and history"},
      {"title": "Applicant Tracking", "description": "Modern ATS to post jobs, track candidates, and hire the best talent"},
      {"title": "Onboarding & Offboarding", "description": "Automated workflows ensure new hires have great first days and smooth transitions"},
      {"title": "Time & PTO Tracking", "description": "Simple time tracking, PTO requests, and approval workflows"}
    ]'::jsonb,
    product_specs = 'Cloud-based | Mobile app | Unlimited employees | Custom reports | Document storage | Integration marketplace | Employee self-service | Manager access',
    product_long_description = 'BambooHR is the leading HR software platform designed specifically for small and medium-sized businesses. Replace spreadsheets and scattered systems with a single, intuitive platform for all your HR needs. Store all employee data, documents, and history in one secure, searchable database accessible to managers and employees with appropriate permissions. The Applicant Tracking System (ATS) streamlines hiring - post jobs to multiple boards with one click, track candidates through your pipeline, collaborate with hiring managers, and make better hiring decisions. Automated onboarding workflows ensure new hires complete all necessary paperwork, training, and setup before day one. Employees can request PTO, update personal information, and access company documents through the self-service portal. Managers get time tracking, approval workflows, and team insights. BambooHR''s reporting and analytics provide visibility into headcount, turnover, diversity, and more. Integration with payroll, benefits, and other HR systems ensures data flows seamlessly across your tech stack.',
    product_faq = '[
      {"question": "How many employees do I need for BambooHR?", "answer": "BambooHR works for companies from 10 to 1,000+ employees. Pricing is per employee, so it scales with your business."},
      {"question": "Does it handle payroll?", "answer": "BambooHR integrates with major payroll providers or you can add BambooHR Payroll for a complete solution."},
      {"question": "Can employees access BambooHR?", "answer": "Yes! Employee self-service allows staff to view pay stubs, request PTO, update information, and access company documents."},
      {"question": "How long does implementation take?", "answer": "Most companies are up and running in 2-4 weeks. We provide implementation support and training."}
    ]'::jsonb,
    product_reviews_1 = 'BambooHR transformed our HR from spreadsheet chaos to organized efficiency. Onboarding time dropped from weeks to days.',
    product_reviews_2 = 'The applicant tracking system alone was worth it. We''re hiring better talent faster and providing better candidate experience.',
    product_reviews_3 = 'Intuitive interface that employees actually use. PTO tracking and employee self-service eliminated hours of admin work weekly.',
    product_geo_delivery = 'Available worldwide. Supports multiple currencies and international compliance requirements.',
    product_policy_trust = 'Free trial available | 99.9% uptime | SOC 2 Type II certified | GDPR compliant | Secure data encryption | Award-winning support',
    meta_title = 'BambooHR - HR Software for Small & Medium Businesses | Denver Infra',
    meta_description = 'Get BambooHR for complete HR management. Employee data, hiring, onboarding, time tracking, and performance. Try free today.',
    og_title = 'BambooHR - All-in-One HR Software',
    og_description = 'HR platform for employee data, applicant tracking, onboarding, time tracking, and performance management. Designed for SMBs.'
  WHERE site_id = denver_site_id AND slug = 'bamboohr';

  -- Update Workday
  UPDATE public.products
  SET
    product_h1 = 'Enterprise Cloud for Finance & HR',
    product_subheading = 'Unified enterprise management system for human capital, financial management, and analytics.',
    product_setup = '1. Enterprise requirements analysis
2. Tenant provisioning and configuration
3. Data migration and integration
4. Business process customization
5. Change management and training',
    product_highlights = '[
      {"title": "Unified System", "description": "Single system for HR, finance, planning, and analytics eliminates data silos"},
      {"title": "Always Current", "description": "Continuous innovation with weekly updates - no versions or upgrades"},
      {"title": "Machine Learning", "description": "Built-in ML provides insights, predictions, and intelligent automation"},
      {"title": "Global Foundation", "description": "Multi-country, multi-currency, multi-language support out of the box"}
    ]'::jsonb,
    product_specs = 'Enterprise cloud platform | Unlimited users | Real-time analytics | Mobile apps | Configurable workflows | Global support | API integration',
    product_long_description = 'Workday is the leading enterprise cloud platform for finance and human resources, trusted by thousands of global organizations. Workday HCM provides complete human capital management including recruiting, talent management, payroll, time tracking, and benefits administration. Workday Financial Management delivers general ledger, accounts payable/receivable, procurement, expenses, projects, and financial reporting in a unified system. Unlike legacy ERP systems, Workday is built as a single unified system where finance, HR, and planning share a common data model and analytics foundation. This eliminates data silos and provides real-time visibility across your organization. Workday updates weekly with new features and enhancements - there are no major upgrades or version management. Machine learning is embedded throughout, providing intelligent recommendations for recruiting, skills inference, financial anomaly detection, and more. Workday Adaptive Planning enables continuous planning and forecasting with real-time collaboration. With global foundation for multi-country operations, Workday handles complex international requirements including localization, currencies, and compliance. The mobile experience is exceptional, allowing employees and managers to complete tasks on the go.',
    product_faq = '[
      {"question": "Is Workday only for large enterprises?", "answer": "While Workday is built for enterprise scale, it serves mid-market companies (500+ employees) and grows with your organization."},
      {"question": "How long does Workday implementation take?", "answer": "Typical implementations range from 6-18 months depending on scope, complexity, and whether deploying HCM, Finance, or both."},
      {"question": "What about upgrades and maintenance?", "answer": "Workday has no traditional upgrades. You''re always on the current version with weekly feature releases - no downtime or upgrade projects."},
      {"question": "Can Workday replace our legacy ERP/HRIS?", "answer": "Yes, Workday is designed to replace legacy systems like SAP, Oracle ERP/HCM, and Peoplesoft with modern cloud architecture."}
    ]'::jsonb,
    product_reviews_1 = 'Replacing our legacy ERP with Workday modernized our finance operations. Real-time reporting and analytics transformed decision-making.',
    product_reviews_2 = 'The unified HR and finance system eliminated duplicate data entry and gave us single source of truth. ROI exceeded expectations.',
    product_reviews_3 = 'No more upgrade projects! Weekly updates with new features keep us current. The mobile experience is years ahead of our old system.',
    product_geo_delivery = 'Available worldwide with data centers in US, EU, Canada, and APAC. Supports 30+ languages and 100+ countries.',
    product_policy_trust = '99.7% uptime SLA | SOC 1/SOC 2 certified | ISO 27001 | FedRAMP authorized | GDPR compliant | 24/7 global support',
    meta_title = 'Workday - Enterprise Cloud for Finance & HR | Denver Infra',
    meta_description = 'Get Workday enterprise cloud platform. Unified HR, finance, planning, and analytics. No upgrades, always current. Trusted by global enterprises.',
    og_title = 'Workday - Enterprise Finance & HR Cloud',
    og_description = 'Unified cloud platform for HCM, financial management, and planning. Built-in ML, always current, global foundation.'
  WHERE site_id = denver_site_id AND slug = 'workday';

  -- Update Monday.com
  UPDATE public.products
  SET
    product_h1 = 'Work Management Platform for Teams',
    product_subheading = 'Visual, intuitive platform to manage projects, workflows, and team collaboration in one place.',
    product_setup = '1. Workspace creation and team invitation
2. Board templates selection and customization
3. Workflow automation setup
4. Integration with existing tools
5. Team training and rollout',
    product_highlights = '[
      {"title": "Visual Workflows", "description": "Intuitive boards, timelines, Gantt charts, and Kanban views to manage any workflow"},
      {"title": "No-Code Automation", "description": "Automate repetitive tasks and processes without writing code"},
      {"title": "200+ Integrations", "description": "Connect with Slack, Gmail, Zoom, Salesforce, and all your essential tools"},
      {"title": "Customizable Dashboards", "description": "Real-time visibility into projects, team capacity, and business metrics"}
    ]'::jsonb,
    product_specs = 'Cloud-based | Mobile apps | Unlimited boards | Custom automations | File storage | Time tracking | Workload management | API access',
    product_long_description = 'Monday.com is a flexible work operating system that powers teams to run projects and workflows with confidence. The visual, intuitive interface makes it easy for any team to adopt - from marketing and sales to HR and software development. Create boards for projects, processes, or any work that needs tracking. Multiple view options (board, timeline, Gantt, calendar, map) let each team member work in their preferred format. Monday.com''s real power comes from customization - add columns for status, people, dates, numbers, files, and more. Create dependencies between tasks, set up automations to eliminate manual work, and build integrations to connect your entire tool stack. Automations can notify teams, change statuses, create tasks, and more based on triggers you define - all without code. Dashboards aggregate data from multiple boards to give leadership visibility into portfolio health, resource allocation, and business metrics. monday.com adapts to your processes rather than forcing you into rigid structures. With templates for CRM, project management, software development, content calendars, and more, you can get started quickly and customize as needed.',
    product_faq = '[
      {"question": "Is monday.com just for project management?", "answer": "No! Teams use monday.com for project management, CRM, software development, HR processes, marketing campaigns, and any workflow that needs tracking."},
      {"question": "Do we need technical skills to use it?", "answer": "Not at all. Monday.com is designed for non-technical users with drag-and-drop interface and no-code automations."},
      {"question": "How does pricing work?", "answer": "Pricing is per user per month with different tiers. Free plan available for up to 2 users to try the platform."},
      {"question": "Can it replace multiple tools?", "answer": "Yes! Many teams replace separate project management, CRM, and workflow tools with monday.com''s flexible platform."}
    ]'::jsonb,
    product_reviews_1 = 'Monday.com replaced three separate tools for us. The visual interface got 100% team adoption where previous tools failed.',
    product_reviews_2 = 'Automations saved our team hours every week. The customization lets us adapt it to our exact processes without compromise.',
    product_reviews_3 = 'Best ROI of any software we''ve purchased. From marketing to development, every department uses it daily.',
    product_geo_delivery = 'Available worldwide with data centers in US, EU, and APAC regions. Supports multiple languages.',
    product_policy_trust = 'Free plan available | 99.9% uptime | ISO 27001 certified | SOC 2 Type II | GDPR compliant | Award-winning support',
    meta_title = 'Monday.com - Work Management Platform for Teams | Denver Infra',
    meta_description = 'Get monday.com work management platform. Visual workflows, no-code automation, 200+ integrations, and custom dashboards. Try free today.',
    og_title = 'Monday.com - Work Operating System',
    og_description = 'Flexible platform to manage projects, workflows, and team collaboration. Visual boards, automations, and integrations in one place.'
  WHERE site_id = denver_site_id AND slug = 'monday';

  -- Update Dropbox
  UPDATE public.products
  SET
    product_h1 = 'Secure Cloud Storage & File Collaboration',
    product_subheading = 'Store, sync, and share files securely with the leading cloud storage platform for teams.',
    product_setup = '1. Team account creation and setup
2. Desktop and mobile app installation
3. File migration and folder organization
4. Sharing permissions and policies
5. Integration with productivity tools',
    product_highlights = '[
      {"title": "Universal Access", "description": "Access your files from any device - desktop, mobile, or web browser"},
      {"title": "Smart Sync", "description": "Access all files without using local storage - stream files on demand"},
      {"title": "Advanced Sharing", "description": "Share folders and files with granular permissions and expiring links"},
      {"title": "Version History", "description": "Recover previous versions of files up to 180 days"}
    ]'::jsonb,
    product_specs = 'Cloud storage | Desktop sync | Mobile apps | Unlimited file versioning (Business) | Admin controls | 256-bit AES encryption | File recovery',
    product_long_description = 'Dropbox is the trusted cloud storage and collaboration platform used by over 700 million users worldwide. Store all your files in the cloud and access them from any device - desktop computers, mobile phones, tablets, or web browsers. The Dropbox sync engine keeps files updated across all devices in real-time. Smart Sync lets you see all your files in File Explorer or Finder without taking up hard drive space - files stream on demand when you open them. Share files and folders with team members, clients, or external partners with customizable permissions. Create shared team folders where multiple people can collaborate, with automatic sync ensuring everyone has the latest version. Dropbox Paper provides collaborative document editing with rich media support. Version history means you never lose work - recover previous versions of files or restore deleted files for up to 180 days. For teams, Dropbox Business adds admin controls, advanced security features, unlimited file recovery, and tiered storage options from 5TB to unlimited. Integration with Microsoft Office, Google Workspace, Slack, Zoom, and hundreds of other apps makes Dropbox the central hub for your team''s files.',
    product_faq = '[
      {"question": "How much storage do we get?", "answer": "Dropbox Business Standard provides 5TB per team, Advanced offers unlimited storage (teams 3+), and Plus gives individuals 2TB."},
      {"question": "What happens if someone deletes a file?", "answer": "Business plans include 180 days of file recovery and unlimited version history. Deleted files can be easily restored."},
      {"question": "Is Dropbox secure?", "answer": "Yes. Dropbox uses 256-bit AES encryption, two-factor authentication, and meets compliance standards including GDPR, HIPAA, and SOC 2."},
      {"question": "Can we migrate from Google Drive or OneDrive?", "answer": "Yes, we provide migration services to move files from other cloud storage platforms to Dropbox."}
    ]'::jsonb,
    product_reviews_1 = 'Dropbox just works. The sync is reliable, sharing is intuitive, and we''ve never lost a file. Essential tool for our distributed team.',
    product_reviews_2 = 'Smart Sync was a game-changer for teams with limited laptop storage. Access everything without filling your hard drive.',
    product_reviews_3 = 'Version history saved us multiple times. Being able to recover files from months ago gives us confidence to work freely.',
    product_geo_delivery = 'Available worldwide with distributed cloud infrastructure for fast, reliable access globally.',
    product_policy_trust = 'Free plan available | 99.9% uptime | SOC 2 Type II certified | ISO 27001 | GDPR compliant | 256-bit AES encryption | 24/7 support',
    meta_title = 'Dropbox Business - Secure Cloud Storage & File Sharing | Denver Infra',
    meta_description = 'Get Dropbox Business for your team. Secure cloud storage, Smart Sync, advanced sharing, and 180-day file recovery. Try free today.',
    og_title = 'Dropbox - Cloud Storage & File Collaboration',
    og_description = 'Secure cloud storage with universal access, Smart Sync, advanced sharing, and unlimited version history. Trusted by 700M+ users.'
  WHERE site_id = denver_site_id AND slug = 'dropbox';

  -- Update Expensify
  UPDATE public.products
  SET
    product_h1 = 'Automated Expense Management & Corporate Cards',
    product_subheading = 'Simplify expense reports, automate approval workflows, and control company spending with smart corporate cards.',
    product_setup = '1. Company account setup and policy configuration
2. Employee onboarding and app installation
3. Corporate card distribution (optional)
4. Approval workflow customization
5. Accounting system integration',
    product_highlights = '[
      {"title": "SmartScan Technology", "description": "Snap photos of receipts and AI extracts all details automatically"},
      {"title": "Expensify Card", "description": "Corporate cards with automatic expense tracking and cash back rewards"},
      {"title": "Automated Workflows", "description": "Expenses auto-route for approval based on your company policies"},
      {"title": "Real-time Accounting", "description": "Direct integration with QuickBooks, Xero, NetSuite, and more"}
    ]'::jsonb,
    product_specs = 'Mobile & web apps | SmartScan OCR | Corporate cards | Multi-level approvals | Policy enforcement | Real-time sync | Mileage tracking | Per diem',
    product_long_description = 'Expensify transforms expense management from a painful monthly chore into an automated, real-time process. Employees snap photos of receipts with their phones and SmartScan technology automatically extracts merchant, date, amount, and category using OCR and AI. Expenses are instantly categorized based on your company policies and routed for approval automatically. Managers review and approve expenses in seconds from mobile or desktop. The Expensify Card is a corporate card that automatically creates expense entries as employees make purchases - no receipt submission needed. Employees get cash back while finance teams get real-time visibility and control. Set spending limits, restrict merchant categories, and require itemization for specific purchase types. All expense data syncs in real-time with your accounting system whether you use QuickBooks, Xero, NetSuite, or Sage. Built-in policy enforcement flags violations before expenses are approved. Track mileage automatically using GPS, manage per diems for travel, and handle international expenses with multi-currency support. Expensify eliminates manual data entry, reduces errors, speeds up reimbursements, and gives finance teams complete visibility into company spending.',
    product_faq = '[
      {"question": "How does SmartScan work?", "answer": "Take a photo of any receipt and SmartScan uses OCR and AI to extract merchant, date, amount, category, and other details automatically."},
      {"question": "What are the benefits of Expensify Card?", "answer": "Expensify Card automatically creates expense entries as you spend, offers cash back rewards, and gives finance teams real-time visibility and control."},
      {"question": "Does it integrate with our accounting system?", "answer": "Yes, Expensify integrates with QuickBooks, Xero, NetSuite, Sage, and other major accounting platforms with real-time sync."},
      {"question": "How quickly do employees get reimbursed?", "answer": "With direct deposit, employees can be reimbursed in 1-2 business days after approval. ACH and checks also available."}
    ]'::jsonb,
    product_reviews_1 = 'Expensify eliminated hours of manual expense report work. SmartScan is incredibly accurate and employees love how easy it is.',
    product_reviews_2 = 'The Expensify Card transformed our spend visibility. Finance sees all transactions in real-time instead of waiting for monthly reports.',
    product_reviews_3 = 'Policy enforcement catches violations before approval, preventing issues that used to require corrections later. Huge time saver.',
    product_geo_delivery = 'Available in US, Canada, UK, Australia, and 150+ countries. Multi-currency support for international expenses.',
    product_policy_trust = 'Free plan available | Bank-level encryption | SOC 2 Type II certified | GDPR compliant | Cash back rewards | 24/7 support',
    meta_title = 'Expensify - Automated Expense Management & Corporate Cards | Denver Infra',
    meta_description = 'Get Expensify for automated expense management. SmartScan OCR, corporate cards with cash back, approval workflows, and accounting integration. Try free.',
    og_title = 'Expensify - Expense Management & Corporate Cards',
    og_description = 'Automate expense reports with SmartScan, corporate cards, approval workflows, and real-time accounting integration. Free plan available.'
  WHERE site_id = denver_site_id AND slug = 'expensify';

  -- Update Mailchimp
  UPDATE public.products
  SET
    product_h1 = 'Email Marketing & Marketing Automation Platform',
    product_subheading = 'Create, send, and automate beautiful email campaigns that grow your business.',
    product_setup = '1. Account creation and audience import
2. Brand kit and template customization
3. Email campaign design and testing
4. Automation journey setup
5. Integration with website and ecommerce',
    product_highlights = '[
      {"title": "Easy Email Builder", "description": "Drag-and-drop email designer with beautiful templates for any campaign"},
      {"title": "Marketing Automation", "description": "Automated customer journeys trigger emails based on behavior and actions"},
      {"title": "Audience Insights", "description": "Understand your subscribers with segmentation and predictive analytics"},
      {"title": "Multi-channel Marketing", "description": "Add landing pages, social media ads, and postcards to your campaigns"}
    ]'::jsonb,
    product_specs = 'Cloud-based | Free tier (up to 500 contacts) | Unlimited email sends | A/B testing | Advanced segmentation | 300+ integrations | Mobile app',
    product_long_description = 'Mailchimp is the leading all-in-one marketing platform for small businesses, serving over 12 million customers worldwide. Create professional email campaigns using the intuitive drag-and-drop editor with hundreds of customizable templates. No design or coding skills required. Send newsletters, promotional emails, product announcements, and automated campaigns that look great on any device. Marketing automation lets you create customer journeys that send the right message at the right time - welcome new subscribers, recover abandoned carts, re-engage inactive customers, and more. Advanced segmentation divides your audience based on behavior, purchase history, demographics, or engagement so you can send targeted, personalized messages. Mailchimp''s analytics show open rates, click rates, revenue attribution, and more to optimize your campaigns. Predictive insights use AI to identify likely purchasers and churn risks. Expand beyond email with landing pages to capture leads, social media ads that retarget your audience, and physical postcards for high-value customers. Integration with Shopify, WooCommerce, Salesforce, and 300+ other platforms ensures customer data stays in sync.',
    product_faq = '[
      {"question": "Is Mailchimp free?", "answer": "Yes! Mailchimp''s free plan includes up to 500 contacts and 1,000 sends per month with core email features. Paid plans add advanced features."},
      {"question": "Do I need design skills to create emails?", "answer": "No! Use pre-designed templates or the drag-and-drop builder to create professional emails without any design or coding experience."},
      {"question": "Can Mailchimp handle ecommerce?", "answer": "Yes, Mailchimp integrates with Shopify, WooCommerce, BigCommerce, and more for abandoned cart emails, product recommendations, and purchase follow-ups."},
      {"question": "What kind of automation can I create?", "answer": "Welcome series, abandoned cart recovery, birthday emails, post-purchase follow-ups, re-engagement campaigns, and custom journeys based on any trigger."}
    ]'::jsonb,
    product_reviews_1 = 'Mailchimp''s automation generates 30% of our revenue on autopilot. The abandoned cart series alone paid for itself many times over.',
    product_reviews_2 = 'User-friendly platform that grew with our business. Started with the free plan, now we''re running sophisticated multi-channel campaigns.',
    product_reviews_3 = 'The segmentation and personalization features dramatically improved our engagement. Open rates increased 40% after implementing targeted campaigns.',
    product_geo_delivery = 'Available worldwide with support for multiple languages and international email compliance requirements.',
    product_policy_trust = 'Free plan available | 99.9% uptime | GDPR compliant | CAN-SPAM compliant | ISO 27001 certified | Award-winning support',
    meta_title = 'Mailchimp - Email Marketing & Marketing Automation Platform | Denver Infra',
    meta_description = 'Get Mailchimp for email marketing and automation. Easy email builder, automated journeys, audience insights, and multi-channel campaigns. Free plan available.',
    og_title = 'Mailchimp - Email Marketing & Automation',
    og_description = 'Create, send, and automate email campaigns with easy drag-and-drop builder, segmentation, and integrations. Trusted by 12M+ businesses.'
  WHERE site_id = denver_site_id AND slug = 'mailchimp';

  -- Update Zoho
  UPDATE public.products
  SET
    product_h1 = 'Complete Business Suite - CRM, Finance, HR & More',
    product_subheading = 'Unified suite of 45+ integrated business applications for every department and function.',
    product_setup = '1. Zoho account and organization setup
2. Application selection and provisioning
3. Data import and customization
4. Integration between Zoho apps
5. User training and rollout',
    product_highlights = '[
      {"title": "45+ Applications", "description": "Complete suite covering CRM, finance, HR, email, collaboration, and more"},
      {"title": "Unified Platform", "description": "All apps share data seamlessly with single sign-on and common interface"},
      {"title": "Privacy-Focused", "description": "Zoho never sells your data or shows ads - your business data stays private"},
      {"title": "Affordable Pricing", "description": "Significantly lower cost than buying individual best-of-breed solutions"}
    ]'::jsonb,
    product_specs = 'Cloud-based | 45+ apps available | Mobile apps | Unlimited customization | API access | Data centers worldwide | Multi-language support',
    product_long_description = 'Zoho is a comprehensive suite of 45+ integrated business applications that covers virtually every business need. Unlike purchasing separate tools from different vendors, Zoho provides a unified platform where all apps work together seamlessly. Zoho CRM is a complete sales and marketing platform with pipeline management, email automation, and analytics. Zoho Books handles accounting, invoicing, and financial reporting. Zoho People manages HR, recruiting, and performance. Zoho Desk provides customer support with ticketing and knowledge base. Zoho Mail offers ad-free business email with calendar and contacts. Zoho Projects enables project management and collaboration. The power of Zoho comes from integration - when you create a customer in CRM, they automatically exist in Books, Desk, and other apps. Data flows seamlessly between applications, eliminating duplicate entry. Zoho is built with privacy as a core principle - they never sell your data or show ads, making money purely from subscriptions. The platform is highly customizable with custom fields, modules, workflows, and extensive API access. With competitive pricing often 50-70% lower than buying separate best-of-breed tools, Zoho delivers exceptional value for businesses wanting an integrated technology stack.',
    product_faq = '[
      {"question": "Do we have to use all 45 apps?", "answer": "No! Start with the apps you need (like CRM and email) and add more over time. You only pay for the apps you use."},
      {"question": "How does Zoho compare to individual tools?", "answer": "Zoho apps are feature-competitive with specialized tools but offer better integration and significantly lower total cost."},
      {"question": "Is Zoho suitable for large companies?", "answer": "Yes, Zoho serves businesses from 1 to 10,000+ employees with enterprise features, dedicated support, and on-premise options."},
      {"question": "What about data migration?", "answer": "Zoho provides migration tools and services to import data from other CRMs, accounting systems, and business applications."}
    ]'::jsonb,
    product_reviews_1 = 'Consolidating to Zoho saved us thousands monthly versus our previous tool stack. The integration between apps is seamless.',
    product_reviews_2 = 'Started with CRM, now use 8 Zoho apps. Having everything work together with shared data eliminated so much duplicate work.',
    product_reviews_3 = 'The privacy commitment matters to us. No ads, no data selling - just solid business software at fair prices.',
    product_geo_delivery = 'Available worldwide with data centers in US, EU, India, Australia, Japan, and China. Supports 25+ languages.',
    product_policy_trust = 'Free tier available | 99.9% uptime SLA | ISO 27001 certified | SOC 2 Type II | GDPR compliant | Privacy-first - never sell data',
    meta_title = 'Zoho - Complete Business Suite for CRM, Finance, HR & More | Denver Infra',
    meta_description = 'Get Zoho''s unified suite of 45+ apps including CRM, accounting, HR, email, and collaboration. Integrated, privacy-focused, affordable. Try free today.',
    og_title = 'Zoho - Unified Business Suite',
    og_description = '45+ integrated business applications covering CRM, finance, HR, email, and more. Privacy-focused platform with no data selling or ads.'
  WHERE site_id = denver_site_id AND slug = 'zoho';

END $$;

-- Verification query
SELECT 
  slug,
  product_h1,
  LEFT(product_long_description, 100) as description_preview,
  meta_title
FROM public.products
WHERE site_id = (SELECT id FROM public.sites WHERE domain = 'denverinfra.com' LIMIT 1)
ORDER BY slug;
