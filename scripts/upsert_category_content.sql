-- Script to add category SEO content to entries table
-- This adds intro, description, FAQ, breadcrumbs, and schema for each category

-- Add 'category' to entry_kind enum if it doesn't exist
DO $$ 
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_enum 
    WHERE enumlabel = 'category' 
    AND enumtypid = 'public.entry_kind'::regtype
  ) THEN
    ALTER TYPE public.entry_kind ADD VALUE 'category';
  END IF;
END $$;

-- Insert/Update category content for Cloud & Infrastructure
INSERT INTO public.entries (
  site_id,
  kind,
  slug,
  data
) VALUES (
  (SELECT id FROM public.sites WHERE domain = 'denverinfra.com' LIMIT 1),
  'category',
  'cloud-infrastructure',
  jsonb_build_object(
    'title', 'Cloud Infrastructure & Platform Services',
    'body', 'Transform your business with cutting-edge cloud infrastructure solutions. From AWS and Azure to Google Cloud Platform, we provide enterprise-grade cloud services that scale with your needs. Expert implementation, 24/7 support, and cost optimization included.',
    'bullets', jsonb_build_array(
      'Enterprise cloud migration & deployment',
      'Multi-cloud strategy & management',
      '24/7 monitoring & support',
      'Cost optimization & governance',
      'Security & compliance built-in'
    ),
    'cta_label', 'View Cloud Solutions',
    'cta_href', '/products?category=Cloud%20%26%20Infrastructure',
    'image_path', '/categories/cloud-infrastructure.jpg',
    'long_description', '<h2>Why Choose Cloud Infrastructure Solutions?</h2><p>In today''s digital landscape, cloud infrastructure is the backbone of modern business operations. Our comprehensive cloud solutions help organizations of all sizes leverage the power of AWS, Microsoft Azure, and Google Cloud Platform to drive innovation, reduce costs, and scale seamlessly.</p><h3>Benefits of Professional Cloud Services</h3><p>Moving to the cloud isn''t just about technology—it''s about transforming how your business operates. Our cloud infrastructure services include expert consultation, seamless migration, ongoing optimization, and round-the-clock support to ensure your cloud investment delivers maximum value.</p><h3>Complete Cloud Platform Coverage</h3><p>Whether you need compute power, storage solutions, networking capabilities, or advanced services like AI/ML, our cloud experts have you covered. We work with leading providers to deliver tailored solutions that match your specific requirements and budget.</p>',
    'faq', jsonb_build_array(
      jsonb_build_object('question', 'What cloud platforms do you support?', 'answer', 'We provide expert services for AWS, Microsoft Azure, and Google Cloud Platform. Our team is certified across all major cloud providers and can help you choose the best platform for your specific needs, or implement a multi-cloud strategy.'),
      jsonb_build_object('question', 'How long does cloud migration take?', 'answer', 'Migration timelines vary based on your infrastructure complexity and requirements. A typical migration can take anywhere from 2-12 weeks. We provide a detailed assessment and timeline during our initial consultation.'),
      jsonb_build_object('question', 'Will moving to the cloud save money?', 'answer', 'Most organizations see 20-40% cost savings within the first year through optimized resource allocation, reduced hardware costs, and improved operational efficiency. We provide cost analysis and optimization as part of our service.'),
      jsonb_build_object('question', 'Is cloud infrastructure secure?', 'answer', 'Yes. Leading cloud providers offer enterprise-grade security that often exceeds what most organizations can implement on-premises. We implement additional security layers, monitoring, and compliance controls tailored to your industry requirements.'),
      jsonb_build_object('question', 'Do you provide ongoing support?', 'answer', 'Absolutely. All our cloud infrastructure solutions include 24/7 monitoring, regular optimization reviews, security updates, and technical support to ensure your cloud environment runs smoothly and efficiently.')
    ),
    'breadcrumbs', jsonb_build_array(
      jsonb_build_object('label', 'Home', 'href', '/'),
      jsonb_build_object('label', 'Products', 'href', '/products'),
      jsonb_build_object('label', 'Cloud & Infrastructure', 'href', '/products?category=Cloud%20%26%20Infrastructure')
    ),
    'og_title', 'Cloud Infrastructure Solutions | Enterprise Cloud Services',
    'og_description', 'Expert cloud infrastructure services for AWS, Azure & Google Cloud. Migration, optimization & 24/7 support for modern businesses.',
    'meta_title', 'Cloud Infrastructure Solutions | AWS, Azure & GCP Services',
    'meta_description', 'Transform your business with professional cloud infrastructure services. Expert AWS, Azure & Google Cloud implementation, migration & support. Get started today.'
  )
)
ON CONFLICT (site_id, kind, slug)
DO UPDATE SET
  data = EXCLUDED.data,
  updated_at = NOW();

-- ==================== CRM & Sales ====================
INSERT INTO public.entries (site_id, kind, slug, data) VALUES (
  (SELECT id FROM public.sites WHERE domain = 'denverinfra.com' LIMIT 1),
  'category',
  'crm-sales',
  jsonb_build_object(
    'title', 'CRM & Sales Management Solutions',
    'body', 'Empower your sales team with industry-leading CRM platforms. From Salesforce and HubSpot to Zoho CRM, we provide complete sales automation and customer relationship management solutions that drive revenue growth and customer satisfaction.',
    'bullets', jsonb_build_array(
      'Complete sales pipeline management',
      'Advanced lead tracking & nurturing',
      'Marketing automation integration',
      'Custom reporting & analytics',
      'Mobile CRM access'
    ),
    'cta_label', 'Explore CRM Solutions',
    'cta_href', '/products?category=CRM%20%26%20Sales',
    'long_description', '<h2>Transform Your Sales Process</h2><p>Modern CRM solutions are essential for businesses looking to scale their sales operations and build lasting customer relationships. Our CRM platforms help you track every interaction, automate repetitive tasks, and gain valuable insights into your sales performance.</p><h3>Why Invest in Professional CRM?</h3><p>A robust CRM system centralizes all customer data, streamlines communication, and provides your team with the tools they need to close deals faster. From lead capture to post-sale support, our CRM solutions cover every stage of the customer journey.</p><h3>Features That Drive Results</h3><p>Our CRM platforms include contact management, deal tracking, email integration, workflow automation, and advanced analytics. Whether you choose Salesforce for enterprise needs, HubSpot for marketing alignment, or Zoho for cost-effective solutions, we ensure seamless implementation and ongoing support.</p>',
    'faq', jsonb_build_array(
      jsonb_build_object('question', 'Which CRM is best for my business?', 'answer', 'The best CRM depends on your business size, industry, and specific needs. Salesforce excels for large enterprises, HubSpot is ideal for marketing-heavy organizations, and Zoho offers excellent value for growing businesses. We provide consultation to help you choose the right platform.'),
      jsonb_build_object('question', 'How long does CRM implementation take?', 'answer', 'Implementation typically takes 4-8 weeks depending on complexity, data migration needs, and customization requirements. We follow a structured approach including discovery, configuration, data migration, training, and go-live support.'),
      jsonb_build_object('question', 'Can I migrate data from my current system?', 'answer', 'Yes. We specialize in data migration from legacy systems, spreadsheets, and other CRM platforms. Our migration process ensures data integrity, proper field mapping, and thorough validation before go-live.'),
      jsonb_build_object('question', 'Do you provide training for our team?', 'answer', 'Absolutely. We offer comprehensive training programs tailored to different user roles - from sales reps to managers and administrators. Training includes both initial onboarding and ongoing support sessions.'),
      jsonb_build_object('question', 'What integrations are available?', 'answer', 'Our CRM solutions integrate with email platforms, marketing automation tools, accounting software, customer support systems, and hundreds of other business applications through native integrations and APIs.')
    ),
    'breadcrumbs', jsonb_build_array(
      jsonb_build_object('label', 'Home', 'href', '/'),
      jsonb_build_object('label', 'Products', 'href', '/products'),
      jsonb_build_object('label', 'CRM & Sales', 'href', '/products?category=CRM%20%26%20Sales')
    ),
    'og_title', 'CRM & Sales Solutions | Salesforce, HubSpot & Zoho CRM',
    'og_description', 'Professional CRM implementation and support. Boost sales productivity with Salesforce, HubSpot, or Zoho CRM. Expert setup & training included.',
    'meta_title', 'CRM Solutions | Salesforce, HubSpot & Zoho Implementation',
    'meta_description', 'Drive sales growth with professional CRM solutions. Expert implementation of Salesforce, HubSpot & Zoho CRM. Complete setup, migration & training services.'
  )
)
ON CONFLICT (site_id, kind, slug) DO UPDATE SET data = EXCLUDED.data, updated_at = NOW();

-- ==================== E-commerce & Marketing ====================
INSERT INTO public.entries (site_id, kind, slug, data) VALUES (
  (SELECT id FROM public.sites WHERE domain = 'denverinfra.com' LIMIT 1),
  'category',
  'e-commerce-marketing',
  jsonb_build_object(
    'title', 'E-commerce & Marketing Platforms',
    'body', 'Build and grow your online business with powerful e-commerce and marketing solutions. From Shopify and Mailchimp to comprehensive marketing automation, we help you sell more and reach your target audience effectively.',
    'bullets', jsonb_build_array(
      'Complete online store setup',
      'Email marketing automation',
      'Customer engagement tools',
      'Multi-channel selling',
      'Analytics & conversion tracking'
    ),
    'cta_label', 'Explore E-commerce Tools',
    'cta_href', '/products?category=E-commerce%20%26%20Marketing',
    'long_description', '<h2>Grow Your Online Business</h2><p>E-commerce success requires more than just a website - you need integrated tools for selling, marketing, and customer engagement. Our e-commerce and marketing platforms provide everything you need to launch, manage, and scale your online business.</p><h3>Complete E-commerce Solutions</h3><p>Whether you are starting your first online store or scaling an existing business, platforms like Shopify provide robust features for product management, payment processing, inventory tracking, and order fulfillment. We handle the technical setup so you can focus on growing your business.</p><h3>Marketing That Converts</h3><p>Combine your e-commerce platform with powerful marketing tools like Mailchimp for email campaigns, customer segmentation, and automation workflows. Our integrated approach ensures your marketing efforts drive real revenue growth through targeted campaigns and data-driven strategies.</p>',
    'faq', jsonb_build_array(
      jsonb_build_object('question', 'Can I sell on multiple channels?', 'answer', 'Yes. Our e-commerce solutions support multi-channel selling including your website, social media platforms (Facebook, Instagram), marketplaces (Amazon, eBay), and physical retail locations through POS integrations.'),
      jsonb_build_object('question', 'What payment methods are supported?', 'answer', 'We support all major payment processors including credit cards, PayPal, Apple Pay, Google Pay, and various regional payment methods. Payment processing is secure, PCI-compliant, and optimized for conversion.'),
      jsonb_build_object('question', 'How do I handle inventory management?', 'answer', 'Our platforms include built-in inventory tracking with real-time updates, low stock alerts, and automatic synchronization across all sales channels. You can manage inventory from a single dashboard.'),
      jsonb_build_object('question', 'Can I automate my marketing campaigns?', 'answer', 'Absolutely. We set up automated email sequences for abandoned carts, welcome series, post-purchase follow-ups, and customer win-back campaigns. Automation saves time while increasing revenue.'),
      jsonb_build_object('question', 'What analytics and reporting are available?', 'answer', 'Get comprehensive insights into sales performance, customer behavior, marketing ROI, inventory levels, and more. Custom reports and dashboards help you make data-driven decisions.')
    ),
    'breadcrumbs', jsonb_build_array(
      jsonb_build_object('label', 'Home', 'href', '/'),
      jsonb_build_object('label', 'Products', 'href', '/products'),
      jsonb_build_object('label', 'E-commerce & Marketing', 'href', '/products?category=E-commerce%20%26%20Marketing')
    ),
    'og_title', 'E-commerce & Marketing Solutions | Shopify & Mailchimp',
    'og_description', 'Launch and grow your online store with professional e-commerce and marketing tools. Shopify setup, Mailchimp automation & expert support.',
    'meta_title', 'E-commerce & Marketing Platforms | Shopify & Mailchimp',
    'meta_description', 'Complete e-commerce and marketing solutions for online businesses. Expert Shopify setup, Mailchimp integration & marketing automation. Start selling today.'
  )
)
ON CONFLICT (site_id, kind, slug) DO UPDATE SET data = EXCLUDED.data, updated_at = NOW();

-- ==================== Finance & Accounting ====================
INSERT INTO public.entries (site_id, kind, slug, data) VALUES (
  (SELECT id FROM public.sites WHERE domain = 'denverinfra.com' LIMIT 1),
  'category',
  'finance-accounting',
  jsonb_build_object(
    'title', 'Finance & Accounting Software',
    'body', 'Streamline your financial operations with professional accounting and expense management solutions. From Expensify for expense tracking to comprehensive financial management systems, we help you maintain accurate books and gain financial clarity.',
    'bullets', jsonb_build_array(
      'Automated expense tracking',
      'Invoice & billing management',
      'Financial reporting & compliance',
      'Receipt scanning & categorization',
      'Multi-currency support'
    ),
    'cta_label', 'View Finance Tools',
    'cta_href', '/products?category=Finance%20%26%20Accounting',
    'long_description', '<h2>Master Your Financial Operations</h2><p>Efficient financial management is crucial for business success. Our finance and accounting solutions automate tedious tasks, ensure compliance, and provide real-time visibility into your financial health. Stop wasting time on manual data entry and start making informed financial decisions.</p><h3>Expense Management Made Easy</h3><p>Solutions like Expensify revolutionize how businesses handle expenses. Employees can snap photos of receipts, submit expense reports from their phones, and get reimbursed faster. Meanwhile, finance teams gain complete visibility and control over company spending with automated approval workflows.</p><h3>Complete Financial Visibility</h3><p>From accounts payable and receivable to financial reporting and tax preparation, our platforms provide comprehensive tools for managing every aspect of your finances. Real-time dashboards and automated reports help you stay on top of cash flow and make better business decisions.</p>',
    'faq', jsonb_build_array(
      jsonb_build_object('question', 'How does automated expense tracking work?', 'answer', 'Employees photograph receipts using mobile apps, and our systems automatically extract data, categorize expenses, and route for approval. Integration with corporate cards provides real-time expense capture without manual entry.'),
      jsonb_build_object('question', 'Is the software compliant with accounting standards?', 'answer', 'Yes. Our financial solutions comply with GAAP, IFRS, and local accounting standards. They include audit trails, proper documentation, and reporting features that satisfy regulatory requirements.'),
      jsonb_build_object('question', 'Can I integrate with my bank accounts?', 'answer', 'Absolutely. Direct bank feeds automatically import transactions, reconcile accounts, and keep your books up-to-date in real-time. Supports thousands of financial institutions worldwide.'),
      jsonb_build_object('question', 'What about multi-currency transactions?', 'answer', 'Our platforms handle multiple currencies automatically, including real-time exchange rates, currency conversion, and proper accounting for foreign exchange gains/losses.'),
      jsonb_build_object('question', 'How secure is our financial data?', 'answer', 'Financial data is protected with bank-level encryption, role-based access controls, regular security audits, and compliance with SOC 2, PCI-DSS, and other security standards.')
    ),
    'breadcrumbs', jsonb_build_array(
      jsonb_build_object('label', 'Home', 'href', '/'),
      jsonb_build_object('label', 'Products', 'href', '/products'),
      jsonb_build_object('label', 'Finance & Accounting', 'href', '/products?category=Finance%20%26%20Accounting')
    ),
    'og_title', 'Finance & Accounting Software | Expensify & More',
    'og_description', 'Streamline financial operations with professional accounting software. Automated expense tracking, invoicing & financial reporting.',
    'meta_title', 'Finance & Accounting Solutions | Expense & Financial Management',
    'meta_description', 'Professional finance and accounting software for modern businesses. Automated expense tracking with Expensify and comprehensive financial management tools.'
  )
)
ON CONFLICT (site_id, kind, slug) DO UPDATE SET data = EXCLUDED.data, updated_at = NOW();

-- ==================== HR & People Operations ====================
INSERT INTO public.entries (site_id, kind, slug, data) VALUES (
  (SELECT id FROM public.sites WHERE domain = 'denverinfra.com' LIMIT 1),
  'category',
  'hr-people-operations',
  jsonb_build_object(
    'title', 'HR & People Operations Software',
    'body', 'Modernize your HR operations with comprehensive people management solutions. From BambooHR and Workday to complete HRIS systems, we help you attract, manage, and retain top talent while streamlining HR processes.',
    'bullets', jsonb_build_array(
      'Employee database & records management',
      'Recruitment & onboarding automation',
      'Time & attendance tracking',
      'Performance management',
      'Self-service portals'
    ),
    'cta_label', 'Discover HR Solutions',
    'cta_href', '/products?category=HR%20%26%20People%20Operations',
    'long_description', '<h2>Transform Your HR Operations</h2><p>Modern HR software goes beyond basic record-keeping to become a strategic tool for building great teams and company culture. Our HR platforms help you manage the entire employee lifecycle from recruitment to retirement, while ensuring compliance and improving employee experience.</p><h3>Streamlined HR Processes</h3><p>Automate time-consuming HR tasks like onboarding paperwork, time-off requests, performance reviews, and benefits administration. Self-service portals empower employees to update their information and access important documents, reducing HR workload while improving employee satisfaction.</p><h3>Data-Driven People Decisions</h3><p>Gain insights into workforce metrics like turnover rates, time-to-hire, employee engagement, and performance trends. Our HR analytics help you identify issues early, optimize hiring strategies, and make informed decisions about compensation and development programs.</p>',
    'faq', jsonb_build_array(
      jsonb_build_object('question', 'What HR processes can be automated?', 'answer', 'We can automate onboarding workflows, time-off requests and approvals, performance review cycles, training assignments, benefits enrollment, and much more. Automation reduces administrative burden and ensures consistency.'),
      jsonb_build_object('question', 'How does employee self-service work?', 'answer', 'Employees access a secure portal where they can view pay stubs, update personal information, request time off, view company policies, enroll in benefits, and complete required training - all without HR intervention.'),
      jsonb_build_object('question', 'Can I manage recruitment and applicant tracking?', 'answer', 'Yes. Our systems include full applicant tracking functionality with job postings, resume parsing, interview scheduling, candidate communication, and hiring workflow automation.'),
      jsonb_build_object('question', 'Is employee data secure and compliant?', 'answer', 'Absolutely. Our HR platforms comply with GDPR, CCPA, and employment regulations. Data is encrypted, access is role-based, and comprehensive audit trails track all changes to sensitive information.'),
      jsonb_build_object('question', 'What reporting capabilities are included?', 'answer', 'Generate reports on headcount, turnover, demographics, compensation, time-off balances, performance metrics, and more. Custom report builders and scheduled reports keep you informed.')
    ),
    'breadcrumbs', jsonb_build_array(
      jsonb_build_object('label', 'Home', 'href', '/'),
      jsonb_build_object('label', 'Products', 'href', '/products'),
      jsonb_build_object('label', 'HR & People Operations', 'href', '/products?category=HR%20%26%20People%20Operations')
    ),
    'og_title', 'HR & People Operations Software | BambooHR & Workday',
    'og_description', 'Comprehensive HR management solutions. Streamline recruiting, onboarding, performance management & employee records with expert support.',
    'meta_title', 'HR Software Solutions | BambooHR, Workday & HRIS Systems',
    'meta_description', 'Modern HR and people operations software for growing businesses. Complete employee management, recruiting automation & HR analytics. Expert implementation included.'
  )
)
ON CONFLICT (site_id, kind, slug) DO UPDATE SET data = EXCLUDED.data, updated_at = NOW();

-- ==================== IT & Productivity ====================
INSERT INTO public.entries (site_id, kind, slug, data) VALUES (
  (SELECT id FROM public.sites WHERE domain = 'denverinfra.com' LIMIT 1),
  'category',
  'it-productivity',
  jsonb_build_object(
    'title', 'IT & Productivity Solutions',
    'body', 'Boost team productivity with modern collaboration and productivity tools. From Google Workspace and Microsoft 365 to project management platforms like Monday.com and communication tools like Slack, we provide integrated solutions for efficient teamwork.',
    'bullets', jsonb_build_array(
      'Email & calendar management',
      'Document collaboration',
      'Team messaging & video calls',
      'Project management & tracking',
      'Cloud storage & file sharing'
    ),
    'cta_label', 'Explore Productivity Tools',
    'cta_href', '/products?category=IT%20%26%20Productivity',
    'long_description', '<h2>Empower Your Team to Do Their Best Work</h2><p>Modern productivity suites are essential for distributed teams and remote work. Our IT and productivity solutions provide the tools your team needs to collaborate effectively, manage projects, and stay connected regardless of location. Integrated platforms mean less time switching between apps and more time getting work done.</p><h3>Complete Productivity Ecosystems</h3><p>Whether you choose Google Workspace or Microsoft 365, you get email, calendaring, document creation, cloud storage, and video conferencing in one integrated package. We handle migration from legacy systems, configure security settings, and train your team for a smooth transition.</p><h3>Enhanced Team Collaboration</h3><p>Add project management with Monday.com to visualize workflows and track progress. Use Slack for instant team communication and integration with your other tools. Store and share files securely with Dropbox Business. Our integrated approach ensures all your productivity tools work together seamlessly.</p>',
    'faq', jsonb_build_array(
      jsonb_build_object('question', 'Google Workspace vs Microsoft 365 - which is better?', 'answer', 'Both are excellent choices. Google Workspace excels in real-time collaboration and ease of use, while Microsoft 365 offers more advanced features and better integration with Windows. We help you evaluate based on your specific needs and existing infrastructure.'),
      jsonb_build_object('question', 'Can we migrate from our current email system?', 'answer', 'Yes. We handle complete email migrations including all messages, contacts, and calendars. Our migration process minimizes downtime and ensures no data loss during the transition.'),
      jsonb_build_object('question', 'How do we manage user accounts and permissions?', 'answer', 'All our productivity platforms include centralized admin consoles for managing users, groups, permissions, and security settings. We can also integrate with your existing identity provider for single sign-on.'),
      jsonb_build_object('question', 'What security features are included?', 'answer', 'Enterprise productivity suites include two-factor authentication, data loss prevention, encryption, mobile device management, audit logging, and compliance tools. We configure security settings based on your requirements.'),
      jsonb_build_object('question', 'How much storage do we get?', 'answer', 'Storage varies by plan, typically starting at 30GB per user for basic plans up to unlimited storage for enterprise plans. We help you select the right tier based on your usage patterns.')
    ),
    'breadcrumbs', jsonb_build_array(
      jsonb_build_object('label', 'Home', 'href', '/'),
      jsonb_build_object('label', 'Products', 'href', '/products'),
      jsonb_build_object('label', 'IT & Productivity', 'href', '/products?category=IT%20%26%20Productivity')
    ),
    'og_title', 'IT & Productivity Solutions | Google Workspace, Microsoft 365 & More',
    'og_description', 'Boost team productivity with modern collaboration tools. Expert setup of Google Workspace, Microsoft 365, Slack, Monday.com & Dropbox.',
    'meta_title', 'Productivity Software | Google Workspace, Microsoft 365 & Collaboration Tools',
    'meta_description', 'Complete productivity and collaboration solutions for modern teams. Google Workspace, Microsoft 365, Slack, Monday.com setup & support. Work smarter together.'
  )
)
ON CONFLICT (site_id, kind, slug) DO UPDATE SET data = EXCLUDED.data, updated_at = NOW();

-- ==================== Security ====================
INSERT INTO public.entries (site_id, kind, slug, data) VALUES (
  (SELECT id FROM public.sites WHERE domain = 'denverinfra.com' LIMIT 1),
  'category',
  'security',
  jsonb_build_object(
    'title', 'Enterprise Security Solutions',
    'body', 'Protect your business with comprehensive security solutions. From email security and threat protection to cloud security and compliance tools, we help you defend against cyber threats while maintaining business continuity.',
    'bullets', jsonb_build_array(
      'Email security & phishing protection',
      'Endpoint protection & antivirus',
      'Cloud security & compliance',
      'Threat detection & response',
      'Security awareness training'
    ),
    'cta_label', 'Secure Your Business',
    'cta_href', '/products?category=Security',
    'long_description', '<h2>Comprehensive Cyber Security Protection</h2><p>Cyber threats are constantly evolving, and businesses need robust security solutions to protect sensitive data, maintain compliance, and ensure business continuity. Our security platforms provide multi-layered protection from email threats, malware, ransomware, and data breaches.</p><h3>Advanced Threat Protection</h3><p>Modern security requires more than basic antivirus. Our solutions include advanced threat detection, behavioral analysis, zero-day protection, and automated response capabilities. We monitor for threats 24/7 and respond immediately to potential security incidents.</p><h3>Security for Cloud and On-Premises</h3><p>Whether your data lives in the cloud, on-premises, or in a hybrid environment, we provide consistent security controls. Cloud security solutions protect your Microsoft 365, Google Workspace, AWS, and Azure environments with data loss prevention, access controls, and threat monitoring.</p>',
    'faq', jsonb_build_array(
      jsonb_build_object('question', 'What types of threats do you protect against?', 'answer', 'Our security solutions protect against phishing, malware, ransomware, business email compromise, data leaks, insider threats, zero-day exploits, and advanced persistent threats. Multi-layered protection provides defense in depth.'),
      jsonb_build_object('question', 'Do you offer email security specifically?', 'answer', 'Yes. Our email security solutions provide advanced phishing protection, malware scanning, spam filtering, email encryption, and data loss prevention. Protection works for Microsoft 365, Google Workspace, and other email platforms.'),
      jsonb_build_object('question', 'How do you handle security incidents?', 'answer', 'We provide 24/7 monitoring and automated threat response. When threats are detected, our systems can automatically quarantine files, block malicious IPs, and alert your security team. We also offer incident response services and forensic analysis.'),
      jsonb_build_object('question', 'Can you help with compliance requirements?', 'answer', 'Absolutely. Our security platforms help you meet requirements for GDPR, HIPAA, SOC 2, PCI-DSS, and other compliance frameworks. We provide audit reports, security assessments, and documentation needed for certification.'),
      jsonb_build_object('question', 'Do you provide security training for employees?', 'answer', 'Yes. Security awareness training is crucial. We offer phishing simulation, security best practices training, and ongoing education to help employees become your first line of defense against cyber threats.')
    ),
    'breadcrumbs', jsonb_build_array(
      jsonb_build_object('label', 'Home', 'href', '/'),
      jsonb_build_object('label', 'Products', 'href', '/products'),
      jsonb_build_object('label', 'Security', 'href', '/products?category=Security')
    ),
    'og_title', 'Enterprise Security Solutions | Email & Cloud Security',
    'og_description', 'Comprehensive cyber security protection for businesses. Email security, threat detection, cloud protection & compliance tools with 24/7 monitoring.',
    'meta_title', 'Security Solutions | Email Security, Threat Protection & Compliance',
    'meta_description', 'Protect your business with enterprise security solutions. Advanced email security, cloud protection, threat detection & compliance support. 24/7 monitoring included.'
  )
)
ON CONFLICT (site_id, kind, slug) DO UPDATE SET data = EXCLUDED.data, updated_at = NOW();
