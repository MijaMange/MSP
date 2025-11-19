-- Populate "How It Works" (product_specs) for all Denver Infra products
-- Skip stronglink-email-security (already complete)

-- AWS Cloud Solutions
UPDATE public.products
SET 
  product_specs = '[
    {
      "step": 1,
      "title": "Infrastructure Design",
      "description": "Our certified architects assess your requirements and design a cloud infrastructure optimized for performance, security, and cost-efficiency on AWS."
    },
    {
      "step": 2,
      "title": "Migration & Deployment",
      "description": "We migrate your applications and data to AWS using proven methodologies that minimize downtime and ensure data integrity throughout the process."
    },
    {
      "step": 3,
      "title": "Optimization & Scaling",
      "description": "Continuous monitoring and optimization ensure your AWS environment scales automatically with demand while maintaining peak performance."
    },
    {
      "step": 4,
      "title": "Ongoing Management",
      "description": "24/7 support and proactive management keep your cloud infrastructure secure, updated, and running smoothly with minimal intervention required."
    }
  ]',
  updated_at = NOW()
WHERE 
  slug = 'aws-cloud'
  AND site_id = (SELECT id FROM public.sites WHERE domain = 'denverinfra.com' LIMIT 1);

-- Microsoft Azure
UPDATE public.products
SET 
  product_specs = '[
    {
      "step": 1,
      "title": "Azure Strategy",
      "description": "We evaluate your business needs and create a comprehensive Azure strategy that aligns with your security, compliance, and performance goals."
    },
    {
      "step": 2,
      "title": "Cloud Migration",
      "description": "Your applications, databases, and workloads are migrated to Azure using enterprise-grade tools and best practices to ensure seamless transition."
    },
    {
      "step": 3,
      "title": "Security Integration",
      "description": "Advanced security features including Azure AD, encryption, and threat protection are configured to protect your data and meet compliance requirements."
    },
    {
      "step": 4,
      "title": "Performance Monitoring",
      "description": "Continuous monitoring and automated optimization keep your Azure environment performing efficiently while reducing operational costs."
    }
  ]',
  updated_at = NOW()
WHERE 
  slug = 'microsoft-azure'
  AND site_id = (SELECT id FROM public.sites WHERE domain = 'denverinfra.com' LIMIT 1);

-- Google Cloud Platform
UPDATE public.products
SET 
  product_specs = '[
    {
      "step": 1,
      "title": "Cloud Assessment",
      "description": "Our Google Cloud experts analyze your infrastructure needs and design a solution leveraging GCP''s advanced data analytics and machine learning capabilities."
    },
    {
      "step": 2,
      "title": "Platform Setup",
      "description": "We configure your Google Cloud environment with proper networking, security controls, and integration with your existing systems."
    },
    {
      "step": 3,
      "title": "Application Deployment",
      "description": "Your applications are deployed using Google Cloud''s container services, serverless computing, or traditional VMs based on your specific requirements."
    },
    {
      "step": 4,
      "title": "Continuous Optimization",
      "description": "Ongoing monitoring and cost optimization ensure you''re using Google Cloud resources efficiently while maintaining high performance and reliability."
    }
  ]',
  updated_at = NOW()
WHERE 
  slug = 'google-cloud'
  AND site_id = (SELECT id FROM public.sites WHERE domain = 'denverinfra.com' LIMIT 1);

-- Microsoft 365
UPDATE public.products
SET 
  product_specs = '[
    {
      "step": 1,
      "title": "Seamless Onboarding",
      "description": "We migrate your email, documents, and collaboration tools to Microsoft 365 with minimal disruption to daily operations."
    },
    {
      "step": 2,
      "title": "Security Configuration",
      "description": "Advanced security features including multi-factor authentication, data loss prevention, and threat protection are enabled and customized for your organization."
    },
    {
      "step": 3,
      "title": "Team Enablement",
      "description": "Your team gains access to Office apps, Teams, SharePoint, and OneDrive with training and support to maximize productivity."
    },
    {
      "step": 4,
      "title": "Ongoing Support",
      "description": "Continuous monitoring, updates, and helpdesk support ensure your Microsoft 365 environment stays secure and runs smoothly."
    }
  ]',
  updated_at = NOW()
WHERE 
  slug = 'microsoft-365'
  AND site_id = (SELECT id FROM public.sites WHERE domain = 'denverinfra.com' LIMIT 1);

-- Google Workspace
UPDATE public.products
SET 
  product_specs = '[
    {
      "step": 1,
      "title": "Account Setup",
      "description": "Your Google Workspace is configured with custom email domains, user accounts, and organizational units aligned with your company structure."
    },
    {
      "step": 2,
      "title": "Data Migration",
      "description": "Emails, calendars, documents, and contacts are migrated from your existing systems to Google Workspace without data loss."
    },
    {
      "step": 3,
      "title": "Collaboration Tools",
      "description": "Teams get instant access to Gmail, Drive, Docs, Meet, and Calendar with integrated workflows that enhance productivity."
    },
    {
      "step": 4,
      "title": "Security & Management",
      "description": "Advanced admin controls, security policies, and compliance features keep your workspace secure while giving you full visibility and control."
    }
  ]',
  updated_at = NOW()
WHERE 
  slug = 'google-workspace'
  AND site_id = (SELECT id FROM public.sites WHERE domain = 'denverinfra.com' LIMIT 1);

-- Salesforce
UPDATE public.products
SET 
  product_specs = '[
    {
      "step": 1,
      "title": "CRM Configuration",
      "description": "We customize Salesforce to match your sales process, including custom fields, workflows, and automation rules that fit your business."
    },
    {
      "step": 2,
      "title": "Data Import",
      "description": "Your customer data, deals, and history are imported and organized within Salesforce with proper data mapping and validation."
    },
    {
      "step": 3,
      "title": "Team Training",
      "description": "Your sales team receives comprehensive training on Salesforce features, best practices, and how to leverage the platform for better results."
    },
    {
      "step": 4,
      "title": "Continuous Optimization",
      "description": "Ongoing support, custom reports, and dashboard refinements help you extract maximum value from your Salesforce investment."
    }
  ]',
  updated_at = NOW()
WHERE 
  slug = 'salesforce'
  AND site_id = (SELECT id FROM public.sites WHERE domain = 'denverinfra.com' LIMIT 1);

-- HubSpot
UPDATE public.products
SET 
  product_specs = '[
    {
      "step": 1,
      "title": "Platform Setup",
      "description": "HubSpot is configured with your branding, contact properties, and pipeline stages that reflect your marketing and sales processes."
    },
    {
      "step": 2,
      "title": "Integration & Migration",
      "description": "Your existing customer data and tools are integrated with HubSpot, creating a unified platform for marketing, sales, and service."
    },
    {
      "step": 3,
      "title": "Automation Creation",
      "description": "Marketing workflows, email campaigns, and lead nurturing sequences are built to automate repetitive tasks and improve conversion rates."
    },
    {
      "step": 4,
      "title": "Analytics & Growth",
      "description": "Real-time dashboards and reports provide insights into campaign performance, helping you optimize strategies and drive revenue growth."
    }
  ]',
  updated_at = NOW()
WHERE 
  slug = 'hubspot'
  AND site_id = (SELECT id FROM public.sites WHERE domain = 'denverinfra.com' LIMIT 1);

-- Shopify
UPDATE public.products
SET 
  product_specs = '[
    {
      "step": 1,
      "title": "Store Design",
      "description": "We create a professional Shopify store with custom themes, branding, and layouts optimized for conversion and user experience."
    },
    {
      "step": 2,
      "title": "Product Setup",
      "description": "Your product catalog, images, descriptions, and pricing are organized within Shopify with proper categorization and SEO optimization."
    },
    {
      "step": 3,
      "title": "Payment & Shipping",
      "description": "Payment gateways, shipping options, and tax calculations are configured to provide a seamless checkout experience for customers."
    },
    {
      "step": 4,
      "title": "Launch & Support",
      "description": "After thorough testing, your store goes live with ongoing support for maintenance, updates, and optimization to maximize sales."
    }
  ]',
  updated_at = NOW()
WHERE 
  slug = 'shopify'
  AND site_id = (SELECT id FROM public.sites WHERE domain = 'denverinfra.com' LIMIT 1);

-- Workday
UPDATE public.products
SET 
  product_specs = '[
    {
      "step": 1,
      "title": "System Configuration",
      "description": "Workday is configured with your organizational structure, job roles, compensation plans, and HR policies tailored to your business."
    },
    {
      "step": 2,
      "title": "Data Migration",
      "description": "Employee records, payroll history, and benefit information are securely migrated to Workday with complete accuracy and compliance."
    },
    {
      "step": 3,
      "title": "Process Automation",
      "description": "HR workflows including onboarding, performance reviews, and time tracking are automated to reduce manual work and improve efficiency."
    },
    {
      "step": 4,
      "title": "Analytics & Insights",
      "description": "Advanced reporting and workforce analytics provide real-time insights into talent management, helping you make better strategic decisions."
    }
  ]',
  updated_at = NOW()
WHERE 
  slug = 'workday'
  AND site_id = (SELECT id FROM public.sites WHERE domain = 'denverinfra.com' LIMIT 1);

-- BambooHR
UPDATE public.products
SET 
  product_specs = '[
    {
      "step": 1,
      "title": "Easy Implementation",
      "description": "BambooHR is set up with your company information, organizational chart, and custom fields that match your HR requirements."
    },
    {
      "step": 2,
      "title": "Employee Onboarding",
      "description": "New hire data is imported and organized, while automated onboarding workflows ensure every employee has a smooth start."
    },
    {
      "step": 3,
      "title": "Self-Service Portal",
      "description": "Employees access their own profiles, request time off, and view company information through an intuitive self-service interface."
    },
    {
      "step": 4,
      "title": "HR Automation",
      "description": "Performance tracking, PTO management, and reporting are automated, giving your HR team more time to focus on strategic initiatives."
    }
  ]',
  updated_at = NOW()
WHERE 
  slug = 'bamboohr'
  AND site_id = (SELECT id FROM public.sites WHERE domain = 'denverinfra.com' LIMIT 1);

-- Slack
UPDATE public.products
SET 
  product_specs = '[
    {
      "step": 1,
      "title": "Workspace Setup",
      "description": "Your Slack workspace is created with organized channels, user groups, and permissions that align with your team structure."
    },
    {
      "step": 2,
      "title": "Integration Configuration",
      "description": "We connect Slack with your existing tools like email, calendar, project management, and CRM systems for seamless workflows."
    },
    {
      "step": 3,
      "title": "Team Adoption",
      "description": "Your team is onboarded with best practices, shortcuts, and tips to maximize productivity and collaboration through Slack."
    },
    {
      "step": 4,
      "title": "Workflow Automation",
      "description": "Custom bots, automated notifications, and workflow builders streamline repetitive tasks and keep everyone informed in real-time."
    }
  ]',
  updated_at = NOW()
WHERE 
  slug = 'slack'
  AND site_id = (SELECT id FROM public.sites WHERE domain = 'denverinfra.com' LIMIT 1);

-- Monday.com
UPDATE public.products
SET 
  product_specs = '[
    {
      "step": 1,
      "title": "Board Creation",
      "description": "Custom boards are created to match your workflows, with columns, automations, and views tailored to your project management needs."
    },
    {
      "step": 2,
      "title": "Team Onboarding",
      "description": "Your team is set up with proper access levels and trained on how to use Monday.com effectively for task tracking and collaboration."
    },
    {
      "step": 3,
      "title": "Process Automation",
      "description": "Automated notifications, status updates, and integrations eliminate manual work and keep projects moving forward efficiently."
    },
    {
      "step": 4,
      "title": "Reporting & Insights",
      "description": "Dashboards and reports provide real-time visibility into project progress, team capacity, and deadline tracking across all initiatives."
    }
  ]',
  updated_at = NOW()
WHERE 
  slug = 'monday'
  AND site_id = (SELECT id FROM public.sites WHERE domain = 'denverinfra.com' LIMIT 1);

-- Dropbox
UPDATE public.products
SET 
  product_specs = '[
    {
      "step": 1,
      "title": "Account Provisioning",
      "description": "Dropbox Business is set up with user accounts, team folders, and sharing permissions that match your organizational structure."
    },
    {
      "step": 2,
      "title": "File Migration",
      "description": "Your existing files and folder structures are migrated to Dropbox with complete organization and access controls maintained."
    },
    {
      "step": 3,
      "title": "Collaboration Setup",
      "description": "Team members gain instant access to shared folders, file requests, and collaboration features that streamline document workflows."
    },
    {
      "step": 4,
      "title": "Security & Compliance",
      "description": "Advanced security features including encryption, two-factor authentication, and audit logs keep your data protected and compliant."
    }
  ]',
  updated_at = NOW()
WHERE 
  slug = 'dropbox'
  AND site_id = (SELECT id FROM public.sites WHERE domain = 'denverinfra.com' LIMIT 1);

-- Mailchimp
UPDATE public.products
SET 
  product_specs = '[
    {
      "step": 1,
      "title": "Account Configuration",
      "description": "Mailchimp is set up with your branding, audience segments, and contact lists imported from your existing marketing systems."
    },
    {
      "step": 2,
      "title": "Campaign Design",
      "description": "Professional email templates are created that match your brand guidelines and are optimized for engagement across all devices."
    },
    {
      "step": 3,
      "title": "Automation Setup",
      "description": "Automated email sequences, welcome series, and triggered campaigns are built to nurture leads and maintain customer engagement."
    },
    {
      "step": 4,
      "title": "Analytics & Optimization",
      "description": "Detailed reports on open rates, clicks, and conversions help you refine campaigns and improve marketing performance over time."
    }
  ]',
  updated_at = NOW()
WHERE 
  slug = 'mailchimp'
  AND site_id = (SELECT id FROM public.sites WHERE domain = 'denverinfra.com' LIMIT 1);

-- Zoho
UPDATE public.products
SET 
  product_specs = '[
    {
      "step": 1,
      "title": "Suite Configuration",
      "description": "Zoho applications are configured to work together seamlessly, with custom modules and fields aligned to your business processes."
    },
    {
      "step": 2,
      "title": "Data Integration",
      "description": "Your existing customer data, contacts, and business records are imported into Zoho with proper mapping and validation."
    },
    {
      "step": 3,
      "title": "Workflow Automation",
      "description": "Business processes are automated across CRM, projects, and operations, reducing manual tasks and improving team efficiency."
    },
    {
      "step": 4,
      "title": "Reporting & Analytics",
      "description": "Custom dashboards and reports provide visibility into sales pipelines, project status, and business metrics from a unified platform."
    }
  ]',
  updated_at = NOW()
WHERE 
  slug = 'zoho'
  AND site_id = (SELECT id FROM public.sites WHERE domain = 'denverinfra.com' LIMIT 1);

-- Expensify
UPDATE public.products
SET 
  product_specs = '[
    {
      "step": 1,
      "title": "Policy Setup",
      "description": "Expense policies, approval workflows, and reimbursement rules are configured to match your company''s financial controls."
    },
    {
      "step": 2,
      "title": "Integration & Automation",
      "description": "Expensify connects with your accounting system, credit cards, and bank accounts for automatic expense tracking and categorization."
    },
    {
      "step": 3,
      "title": "Easy Submission",
      "description": "Employees simply photograph receipts or forward emails, and Expensify automatically extracts data and creates expense reports."
    },
    {
      "step": 4,
      "title": "Approval & Reimbursement",
      "description": "Automated approval routing and direct deposit reimbursement streamline the entire expense process from submission to payment."
    }
  ]',
  updated_at = NOW()
WHERE 
  slug = 'expensify'
  AND site_id = (SELECT id FROM public.sites WHERE domain = 'denverinfra.com' LIMIT 1);

-- QuickBooks
UPDATE public.products
SET 
  product_specs = '[
    {
      "step": 1,
      "title": "Account Setup",
      "description": "QuickBooks is configured with your chart of accounts, tax settings, and company information tailored to your industry and needs."
    },
    {
      "step": 2,
      "title": "Data Import",
      "description": "Existing financial data, customer records, and vendor information are imported accurately with proper categorization."
    },
    {
      "step": 3,
      "title": "Banking Connection",
      "description": "Your bank accounts and credit cards are securely connected for automatic transaction downloads and real-time financial visibility."
    },
    {
      "step": 4,
      "title": "Reporting & Compliance",
      "description": "Automated financial reports, tax preparation tools, and audit trails ensure accurate bookkeeping and simplified tax compliance."
    }
  ]',
  updated_at = NOW()
WHERE 
  slug = 'quickbooks'
  AND site_id = (SELECT id FROM public.sites WHERE domain = 'denverinfra.com' LIMIT 1);

-- Greenhouse
UPDATE public.products
SET 
  product_specs = '[
    {
      "step": 1,
      "title": "Recruiting Setup",
      "description": "Greenhouse is configured with your hiring workflows, interview stages, and scorecard templates optimized for your recruitment process."
    },
    {
      "step": 2,
      "title": "Job Posting",
      "description": "Job openings are created and distributed across multiple job boards and career sites automatically from a single platform."
    },
    {
      "step": 3,
      "title": "Candidate Management",
      "description": "Applications are tracked through every stage with automated communications, interview scheduling, and collaborative candidate evaluation."
    },
    {
      "step": 4,
      "title": "Analytics & Improvement",
      "description": "Detailed recruiting metrics and reports reveal bottlenecks, improve hiring quality, and optimize your talent acquisition strategy."
    }
  ]',
  updated_at = NOW()
WHERE 
  slug = 'greenhouse'
  AND site_id = (SELECT id FROM public.sites WHERE domain = 'denverinfra.com' LIMIT 1);

-- Klaviyo
UPDATE public.products
SET 
  product_specs = '[
    {
      "step": 1,
      "title": "Data Integration",
      "description": "Klaviyo connects with your ecommerce platform and other data sources to build comprehensive customer profiles automatically."
    },
    {
      "step": 2,
      "title": "Segmentation",
      "description": "Customer segments are created based on behavior, purchase history, and engagement patterns for highly targeted campaigns."
    },
    {
      "step": 3,
      "title": "Automated Flows",
      "description": "Triggered email and SMS campaigns are set up for abandoned carts, post-purchase follow-ups, and customer win-back sequences."
    },
    {
      "step": 4,
      "title": "Performance Tracking",
      "description": "Real-time analytics show revenue attribution, campaign ROI, and customer lifetime value to optimize your marketing spend."
    }
  ]',
  updated_at = NOW()
WHERE 
  slug = 'klaviyo'
  AND site_id = (SELECT id FROM public.sites WHERE domain = 'denverinfra.com' LIMIT 1);

-- CrowdStrike
UPDATE public.products
SET 
  product_specs = '[
    {
      "step": 1,
      "title": "Endpoint Deployment",
      "description": "Lightweight agents are deployed across your devices with minimal impact, providing immediate visibility into endpoint activity."
    },
    {
      "step": 2,
      "title": "Threat Detection",
      "description": "AI-powered analysis continuously monitors for malicious behavior, zero-day threats, and advanced persistent threats in real time."
    },
    {
      "step": 3,
      "title": "Automated Response",
      "description": "Suspicious activity is automatically contained and remediated before damage occurs, with detailed forensics captured for investigation."
    },
    {
      "step": 4,
      "title": "Continuous Protection",
      "description": "Cloud-based threat intelligence updates protection instantly across all endpoints without manual intervention or signature updates."
    }
  ]',
  updated_at = NOW()
WHERE 
  slug = 'crowdstrike'
  AND site_id = (SELECT id FROM public.sites WHERE domain = 'denverinfra.com' LIMIT 1);

-- Okta
UPDATE public.products
SET 
  product_specs = '[
    {
      "step": 1,
      "title": "Identity Setup",
      "description": "User identities are imported and organized with role-based access controls aligned to your organizational structure."
    },
    {
      "step": 2,
      "title": "Application Integration",
      "description": "Your cloud and on-premise applications are connected to Okta for centralized single sign-on and access management."
    },
    {
      "step": 3,
      "title": "Multi-Factor Authentication",
      "description": "Adaptive authentication policies are configured to require additional verification based on risk factors and user behavior."
    },
    {
      "step": 4,
      "title": "Continuous Monitoring",
      "description": "User activity and authentication events are monitored in real time, with automated responses to suspicious access attempts."
    }
  ]',
  updated_at = NOW()
WHERE 
  slug = 'okta'
  AND site_id = (SELECT id FROM public.sites WHERE domain = 'denverinfra.com' LIMIT 1);

-- Deel
UPDATE public.products
SET 
  product_specs = '[
    {
      "step": 1,
      "title": "Contractor Onboarding",
      "description": "International contractors are onboarded with compliant contracts, tax forms, and payment details specific to their country."
    },
    {
      "step": 2,
      "title": "Compliance Management",
      "description": "Deel ensures all employment relationships comply with local labor laws, tax regulations, and data privacy requirements automatically."
    },
    {
      "step": 3,
      "title": "Automated Payments",
      "description": "Contractors and employees are paid in their local currency through multiple payment methods with automatic tax calculations and withholdings."
    },
    {
      "step": 4,
      "title": "Global HR Management",
      "description": "Time tracking, PTO management, and document storage are centralized in one platform for seamless global workforce management."
    }
  ]',
  updated_at = NOW()
WHERE 
  slug = 'deel'
  AND site_id = (SELECT id FROM public.sites WHERE domain = 'denverinfra.com' LIMIT 1);

-- FreshBooks
UPDATE public.products
SET 
  product_specs = '[
    {
      "step": 1,
      "title": "Business Setup",
      "description": "FreshBooks is configured with your business information, services, and client list for streamlined invoicing and expense tracking."
    },
    {
      "step": 2,
      "title": "Invoice Creation",
      "description": "Professional invoices are created in seconds with automatic payment reminders and online payment options for faster collection."
    },
    {
      "step": 3,
      "title": "Expense Tracking",
      "description": "Receipts are captured via mobile app and automatically categorized, making tax time and financial reporting effortless."
    },
    {
      "step": 4,
      "title": "Financial Reports",
      "description": "Real-time profit and loss statements, expense reports, and tax summaries give you clear visibility into your business finances."
    }
  ]',
  updated_at = NOW()
WHERE 
  slug = 'freshbooks'
  AND site_id = (SELECT id FROM public.sites WHERE domain = 'denverinfra.com' LIMIT 1);

-- Bill.com
UPDATE public.products
SET 
  product_specs = '[
    {
      "step": 1,
      "title": "Account Configuration",
      "description": "Bill.com connects with your accounting system and bank accounts to centralize all payables and receivables management."
    },
    {
      "step": 2,
      "title": "Digital Bill Capture",
      "description": "Vendor bills arrive electronically or via email and are automatically extracted, coded, and routed for approval."
    },
    {
      "step": 3,
      "title": "Approval Workflow",
      "description": "Bills move through customized approval chains automatically, with notifications and audit trails for complete financial control."
    },
    {
      "step": 4,
      "title": "Payment Execution",
      "description": "Approved bills are paid electronically via ACH or check with automatic synchronization to your accounting system."
    }
  ]',
  updated_at = NOW()
WHERE 
  slug = 'billcom'
  AND site_id = (SELECT id FROM public.sites WHERE domain = 'denverinfra.com' LIMIT 1);

-- Verification query
SELECT 
  slug,
  name,
  jsonb_array_length(product_specs::jsonb) AS steps
FROM public.products
WHERE site_id = (SELECT id FROM public.sites WHERE domain = 'denverinfra.com' LIMIT 1)
ORDER BY sort_order;
