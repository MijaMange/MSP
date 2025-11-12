-- PART 2: Remaining products 12-34 with complete content
-- Run this AFTER seed_all_denver_products_complete.sql

DO $$
DECLARE
  denver_site_id UUID;
BEGIN
  SELECT id INTO denver_site_id FROM public.sites WHERE domain = 'denverinfra.com' LIMIT 1;

  -- 12. BigCommerce
  UPDATE public.products
  SET
    product_h1 = 'Enterprise E-commerce Platform for High-Growth Brands',
    product_subheading = 'Scalable, feature-rich e-commerce platform built for businesses that need power and flexibility.',
    product_setup = '1. Store setup and design customization
2. Product catalog migration and import
3. Payment and shipping configuration
4. SEO and performance optimization
5. Integration with existing systems',
    product_highlights = '[
      {"title": "B2B & B2C Ready", "description": "Sell to consumers and businesses from the same platform with separate catalogs and pricing"},
      {"title": "Headless Commerce", "description": "Decouple frontend from backend for ultimate flexibility and customization"},
      {"title": "Multi-Channel Selling", "description": "Sell on Amazon, eBay, social media, and marketplaces from one dashboard"},
      {"title": "Built-in Features", "description": "Advanced product options, wishlists, gift cards, and customer groups included"}
    ]'::jsonb,
    product_specs = 'Cloud-based platform | Unlimited products & bandwidth | No transaction fees | Headless architecture | API-first | Multi-storefront | 99.99% uptime',
    product_long_description = 'BigCommerce is an enterprise e-commerce platform designed for high-growth and established brands who need power, flexibility, and scalability. Unlike Shopify, BigCommerce includes advanced B2B features out of the box - create separate B2B and B2C storefronts with custom pricing, quote management, and bulk ordering. The headless architecture lets you decouple the frontend from the backend, giving developers complete freedom to create custom shopping experiences while maintaining powerful commerce functionality. Sell across multiple channels including Amazon, eBay, Facebook, Instagram, and Google Shopping, all managed from one dashboard. BigCommerce never charges transaction fees regardless of payment gateway, saving high-volume stores thousands monthly. Advanced SEO features, page builder, and performance optimization are built-in. With open APIs, unlimited staff accounts, and enterprise-grade security, BigCommerce scales from startup to Fortune 500.',
    product_faq = '[
      {"question": "How is BigCommerce different from Shopify?", "answer": "BigCommerce includes advanced B2B features, headless commerce, and no transaction fees. It''s built for brands that need more flexibility and scalability."},
      {"question": "Are there transaction fees?", "answer": "No, BigCommerce never charges transaction fees on any plan, regardless of which payment gateway you use."},
      {"question": "Can we use custom designs?", "answer": "Yes, BigCommerce supports custom themes, headless frontends with React/Vue, and complete design freedom for developers."},
      {"question": "What about B2B commerce?", "answer": "BigCommerce includes built-in B2B features like customer groups, custom pricing, quote management, and bulk ordering - no additional apps needed."}
    ]'::jsonb,
    product_reviews_1 = 'Switched from Shopify to BigCommerce for the B2B features. Having B2C and B2B on one platform saved us significant complexity and cost.',
    product_reviews_2 = 'No transaction fees alone saves us $3K monthly. The headless capabilities let our dev team build exactly the experience we wanted.',
    product_reviews_3 = 'BigCommerce scales effortlessly. We went from $1M to $10M in revenue without platform limitations or performance issues.',
    product_geo_delivery = 'Available worldwide with global CDN, multi-currency support, and localization for international markets.',
    product_policy_trust = '15-day free trial | 99.99% uptime SLA | PCI DSS Level 1 certified | No transaction fees | 24/7/365 support | Unlimited staff accounts',
    meta_title = 'BigCommerce - Enterprise E-commerce Platform | Denver Infra',
    meta_description = 'Get BigCommerce for your growing business. B2B & B2C, headless commerce, no transaction fees, and unlimited scalability. Try free for 15 days.',
    og_title = 'BigCommerce - Enterprise E-commerce Platform',
    og_description = 'Scalable e-commerce platform with B2B features, headless architecture, and no transaction fees. Built for high-growth brands.'
  WHERE site_id = denver_site_id AND slug = 'bigcommerce';

  -- 13. Dropbox Business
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
    product_long_description = 'Dropbox is the trusted cloud storage and collaboration platform used by over 700 million users worldwide. Store all your files in the cloud and access them from any device - desktop computers, mobile phones, tablets, or web browsers. The Dropbox sync engine keeps files updated across all devices in real-time. Smart Sync lets you see all your files in File Explorer or Finder without taking up hard drive space - files stream on demand when you open them. Share files and folders with team members, clients, or external partners with customizable permissions. Create shared team folders where multiple people can collaborate, with automatic sync ensuring everyone has the latest version. Dropbox Paper provides collaborative document editing with rich media support. Version history means you never lose work - recover previous versions of files or restore deleted files for up to 180 days.',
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

  -- 14. Box
  UPDATE public.products
  SET
    product_h1 = 'Enterprise Content Management & File Sharing',
    product_subheading = 'Secure cloud content platform for enterprise collaboration, compliance, and workflow automation.',
    product_setup = '1. Enterprise account provisioning
2. User migration and SSO integration
3. Folder structure and permission setup
4. Compliance and security configuration
5. Workflow automation deployment',
    product_highlights = '[
      {"title": "Enterprise Security", "description": "Advanced security controls, encryption, DLP, and compliance for regulated industries"},
      {"title": "Content Workflows", "description": "Automate approvals, reviews, and business processes with Box Relay"},
      {"title": "Unlimited Storage", "description": "No storage limits on enterprise plans - scale without constraints"},
      {"title": "1500+ Integrations", "description": "Connect with Office 365, Google Workspace, Salesforce, and enterprise apps"}
    ]'::jsonb,
    product_specs = 'Cloud platform | Unlimited storage (Enterprise) | Advanced security | Workflow automation | E-signature | Mobile apps | SSO & SAML | API access',
    product_long_description = 'Box is the enterprise content management platform trusted by 97,000 organizations including 67% of the Fortune 500. Unlike consumer-focused storage solutions, Box is purpose-built for enterprises with advanced security, compliance, and workflow capabilities. Store, manage, and share files with granular permissions and activity tracking. Box Shield provides AI-powered threat detection, identifying malware, suspicious activity, and compliance violations in real-time. Data Loss Prevention (DLP) policies prevent sensitive content from being shared inappropriately. Box Relay automates content workflows - route documents for review, collect approvals, and trigger actions based on business rules. Box Sign enables native e-signatures without third-party tools. With unlimited storage on enterprise plans, you never worry about capacity. Box integrates deeply with Microsoft 365, Google Workspace, Salesforce, and 1,500+ enterprise applications. Meet compliance requirements for HIPAA, FINRA, FedRAMP, and more with comprehensive audit trails and retention policies.',
    product_faq = '[
      {"question": "How is Box different from Dropbox or Google Drive?", "answer": "Box is purpose-built for enterprises with advanced security, compliance, unlimited storage, and workflow automation that consumer platforms lack."},
      {"question": "Does Box work with Microsoft Office?", "answer": "Yes, Box integrates natively with Office 365, allowing you to edit Word, Excel, and PowerPoint files directly in Box."},
      {"question": "What compliance certifications does Box have?", "answer": "Box meets HIPAA, FINRA, FedRAMP, SOC 2, ISO 27001, GDPR, and many other compliance standards required by regulated industries."},
      {"question": "Can we automate document workflows?", "answer": "Yes, Box Relay provides no-code workflow automation for approvals, reviews, and business processes involving content."}
    ]'::jsonb,
    product_reviews_1 = 'Box''s enterprise security and compliance features were non-negotiable for our healthcare organization. HIPAA compliance is built-in.',
    product_reviews_2 = 'Box Relay automated our contract approval process. What took weeks now completes in days with full audit trail.',
    product_reviews_3 = 'Unlimited storage on the Enterprise plan eliminated capacity planning headaches. We focus on business, not storage limits.',
    product_geo_delivery = 'Available worldwide with data centers in US, EU, Japan, Australia, and Canada. Data residency options for compliance.',
    product_policy_trust = '14-day free trial | 99.9% uptime SLA | FedRAMP authorized | HIPAA compliant | SOC 2 Type II | ISO 27001 | 24/7 enterprise support',
    meta_title = 'Box Enterprise Content Management - Secure File Sharing | Denver Infra',
    meta_description = 'Get Box for enterprise content management. Unlimited storage, advanced security, workflow automation, and compliance. Trusted by Fortune 500.',
    og_title = 'Box - Enterprise Content Management Platform',
    og_description = 'Secure cloud platform for file sharing, workflow automation, and compliance. Unlimited storage with enterprise-grade security.'
  WHERE site_id = denver_site_id AND slug = 'box';

  -- 15. Slack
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
    product_long_description = 'Slack revolutionizes how teams communicate and collaborate. Instead of scattered emails and missed messages, Slack organizes all your team''s conversations in channels where everyone can stay informed and engaged. Channels can be created for any team, project, or topic, making it easy to find the right conversation and get quick answers. With powerful search functionality, you can find any message, file, or decision from months ago in seconds. Slack''s 2000+ app integrations bring all your tools into one place - get notifications from Salesforce, share Google Docs, track Jira tickets, and monitor GitHub commits without leaving Slack. Workflow Builder lets you automate routine tasks like standup reports, approval processes, and onboarding checklists. Huddles provide instant voice or video calls when you need to discuss something in real-time.',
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

  -- 16. Zoom
  UPDATE public.products
  SET
    product_h1 = 'Video Meetings, Webinars & Collaboration Platform',
    product_subheading = 'HD video conferencing, webinars, phone system, and chat in one unified communications platform.',
    product_setup = '1. Account creation and licensing
2. Desktop and mobile app deployment
3. Calendar integration (Outlook, Google)
4. Meeting room hardware setup (optional)
5. Admin controls and security configuration',
    product_highlights = '[
      {"title": "HD Video Meetings", "description": "Crystal-clear video for up to 1,000 participants with screen sharing and recording"},
      {"title": "Webinars & Events", "description": "Host professional webinars for up to 50,000 attendees with registration and analytics"},
      {"title": "Zoom Phone", "description": "Cloud phone system with call routing, voicemail, and SMS replaces legacy PBX"},
      {"title": "Team Chat", "description": "Persistent messaging with file sharing and searchable chat history"}
    ]'::jsonb,
    product_specs = 'Cloud-based platform | Up to 1,000 participants | Meeting recording | Screen sharing | Virtual backgrounds | Breakout rooms | API & integrations',
    product_long_description = 'Zoom is the leading video communications platform, powering billions of meeting minutes and trusted by organizations worldwide. Host HD video meetings with up to 1,000 participants featuring screen sharing, virtual backgrounds, breakout rooms, and cloud recording. The interface is intuitive - anyone can join a Zoom meeting with one click, no account required. Zoom Webinars enables professional virtual events for up to 50,000 attendees with registration, polls, Q&A, and detailed analytics. Zoom Phone is a complete cloud phone system that replaces traditional PBX with features like call routing, voicemail-to-email, SMS, and analytics. Zoom Rooms brings video collaboration to conference rooms with dedicated hardware. Team Chat provides persistent messaging with file sharing and search. Integration with calendars (Google, Outlook), productivity tools (Slack, Microsoft Teams), and CRMs (Salesforce, HubSpot) makes scheduling and joining meetings effortless.',
    product_faq = '[
      {"question": "How many people can join a Zoom meeting?", "answer": "The basic plan supports 100 participants. Paid plans support up to 1,000 participants, and webinars can host up to 50,000 attendees."},
      {"question": "Can we record meetings?", "answer": "Yes, Zoom allows local recording (all plans) and cloud recording (paid plans) with automatic transcription available."},
      {"question": "Is Zoom secure?", "answer": "Yes, Zoom uses end-to-end encryption (E2EE), waiting rooms, passcodes, and comprehensive security controls. Meets compliance requirements for many industries."},
      {"question": "Does Zoom work on mobile devices?", "answer": "Absolutely. Zoom has full-featured apps for iOS and Android, allowing you to join or host meetings from your phone or tablet."}
    ]'::jsonb,
    product_reviews_1 = 'Zoom became essential for our remote team. Reliable video quality, easy for non-technical users, and recording feature is invaluable.',
    product_reviews_2 = 'We host monthly webinars for 2,000+ attendees. Zoom Webinars handles the scale effortlessly with professional features.',
    product_reviews_3 = 'Replaced our expensive PBX with Zoom Phone. Same features, better quality, half the cost, and managed from the cloud.',
    product_geo_delivery = 'Available worldwide with data centers globally for optimal performance and regional data compliance.',
    product_policy_trust = 'Free plan available | 99.9% uptime SLA | SOC 2 Type II certified | GDPR & HIPAA compliant | End-to-end encryption | 24/7 support',
    meta_title = 'Zoom - Video Meetings, Webinars & Cloud Phone System | Denver Infra',
    meta_description = 'Get Zoom for video conferencing, webinars, and cloud phone. HD meetings up to 1,000 participants, recording, and integrations. Try free today.',
    og_title = 'Zoom - Video Communications Platform',
    og_description = 'HD video meetings, professional webinars, cloud phone system, and team chat in one platform. Trusted by millions worldwide.'
  WHERE site_id = denver_site_id AND slug = 'zoom';

  -- 17. Atlassian Suite  
  UPDATE public.products
  SET
    product_h1 = 'Jira, Confluence & Development Tools for Teams',
    product_subheading = 'Complete suite of collaboration and development tools for agile teams and software development.',
    product_setup = '1. Atlassian account and site creation
2. Product selection (Jira, Confluence, etc.)
3. Project and space configuration
4. User provisioning and permissions
5. Integration with development tools',
    product_highlights = '[
      {"title": "Jira Software", "description": "Leading project tracking and agile development tool with scrum and kanban boards"},
      {"title": "Confluence", "description": "Team workspace for documentation, knowledge base, and collaboration"},
      {"title": "Jira Service Management", "description": "ITSM and service desk platform with incident and change management"},
      {"title": "Bitbucket", "description": "Git repository management with CI/CD pipelines built-in"}
    ]'::jsonb,
    product_specs = 'Cloud & self-hosted options | Unlimited users (free tier) | Agile boards | REST APIs | 3000+ marketplace apps | Mobile apps | Advanced roadmaps',
    product_long_description = 'Atlassian provides a comprehensive suite of collaboration and development tools used by over 250,000 teams worldwide. Jira Software is the leading project tracking tool for agile teams, offering scrum boards, kanban boards, backlog management, sprint planning, and advanced reporting. Development teams use Jira to track issues, plan releases, and deliver software iteratively. Confluence is a team workspace where you create, collaborate, and organize all your work in one place - perfect for documentation, knowledge bases, meeting notes, and project plans. Pages are easy to create with rich formatting, macros, and templates. Jira Service Management (formerly Jira Service Desk) is a complete ITSM platform with incident management, change management, knowledge base, and SLA tracking. Bitbucket provides Git repository management with pull requests, code review, and built-in CI/CD. The Atlassian ecosystem integrates deeply - link Jira issues to Confluence pages, trigger deployments from Jira, and more.',
    product_faq = '[
      {"question": "Is Atlassian free?", "answer": "Yes! Jira and Confluence offer free plans for up to 10 users. Paid plans add advanced features and unlimited users."},
      {"question": "Cloud or self-hosted?", "answer": "Atlassian offers both cloud (recommended for most teams) and self-hosted Data Center options for enterprises with specific requirements."},
      {"question": "Do we need all Atlassian products?", "answer": "No, choose what you need. Many teams start with Jira and Confluence, then add other products as needs grow."},
      {"question": "Can developers integrate with their tools?", "answer": "Yes, Atlassian products have extensive REST APIs and integrate with GitHub, GitLab, Jenkins, and thousands of development tools."}
    ]'::jsonb,
    product_reviews_1 = 'Jira transformed our development process. Scrum boards, sprint planning, and reporting give us complete visibility into our work.',
    product_reviews_2 = 'Confluence became our single source of truth. Documentation, runbooks, and project plans are all searchable in one place.',
    product_reviews_3 = 'The integration between Jira and Confluence is seamless. Link tickets to docs, embed reports - everything connects naturally.',
    product_geo_delivery = 'Available worldwide. Cloud hosted in multiple regions. Data Center option for on-premise deployment.',
    product_policy_trust = 'Free tier available | 99.9% uptime SLA (Premium) | SOC 2 Type II certified | ISO 27001 | GDPR compliant | 24/7 support (Premium)',
    meta_title = 'Atlassian Suite - Jira, Confluence & Development Tools | Denver Infra',
    meta_description = 'Get Atlassian tools for your team. Jira for project tracking, Confluence for documentation, and complete dev tools. Free tier for up to 10 users.',
    og_title = 'Atlassian - Jira, Confluence & Dev Tools',
    og_description = 'Complete collaboration suite with Jira project tracking, Confluence team workspace, and development tools. Used by 250,000+ teams.'
  WHERE site_id = denver_site_id AND slug = 'atlassian';

  -- 18. BambooHR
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
    product_long_description = 'BambooHR is the leading HR software platform designed specifically for small and medium-sized businesses. Replace spreadsheets and scattered systems with a single, intuitive platform for all your HR needs. Store all employee data, documents, and history in one secure, searchable database accessible to managers and employees with appropriate permissions. The Applicant Tracking System (ATS) streamlines hiring - post jobs to multiple boards with one click, track candidates through your pipeline, collaborate with hiring managers, and make better hiring decisions. Automated onboarding workflows ensure new hires complete all necessary paperwork, training, and setup before day one. Employees can request PTO, update personal information, and access company documents through the self-service portal. Managers get time tracking, approval workflows, and team insights.',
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

  -- Continue in next section...

END $$;
