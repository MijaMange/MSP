-- Add company_url to all products

-- Security Solutions
UPDATE products SET company_url = 'https://www.stronglink.com' WHERE slug = 'stronglink-email-security';
UPDATE products SET company_url = 'https://www.crowdstrike.com' WHERE slug IN ('crowdstrike', 'crowdstrike-endpoint-protection');
UPDATE products SET company_url = 'https://www.okta.com' WHERE slug = 'okta';
UPDATE products SET company_url = 'https://duo.com' WHERE slug = 'duo-security';
UPDATE products SET company_url = 'https://www.barracuda.com' WHERE slug = 'barracuda';

-- CRM & Sales
UPDATE products SET company_url = 'https://www.zendesk.com' WHERE slug = 'zendesk';
UPDATE products SET company_url = 'https://www.hubspot.com' WHERE slug IN ('hubspot', 'hubspot-crm', 'hubspot-marketing');
UPDATE products SET company_url = 'https://www.salesforce.com' WHERE slug = 'salesforce';
UPDATE products SET company_url = 'https://www.zoho.com' WHERE slug IN ('zoho', 'zoho-crm');
UPDATE products SET company_url = 'https://www.pipedrive.com' WHERE slug = 'pipedrive';

-- IT & Productivity
UPDATE products SET company_url = 'https://workspace.google.com' WHERE slug = 'google-workspace';
UPDATE products SET company_url = 'https://www.microsoft.com/microsoft-365' WHERE slug IN ('microsoft-365', 'office-365');
UPDATE products SET company_url = 'https://slack.com' WHERE slug = 'slack';
UPDATE products SET company_url = 'https://www.dropbox.com' WHERE slug = 'dropbox';
UPDATE products SET company_url = 'https://monday.com' WHERE slug IN ('monday', 'monday-com');
UPDATE products SET company_url = 'https://www.atlassian.com' WHERE slug = 'atlassian';

-- E-commerce
UPDATE products SET company_url = 'https://www.shopify.com' WHERE slug = 'shopify';
UPDATE products SET company_url = 'https://www.bigcommerce.com' WHERE slug = 'bigcommerce';
UPDATE products SET company_url = 'https://woocommerce.com' WHERE slug = 'woocommerce';

-- Cloud & Infrastructure
UPDATE products SET company_url = 'https://aws.amazon.com' WHERE slug IN ('aws', 'aws-cloud-solutions');
UPDATE products SET company_url = 'https://cloud.google.com' WHERE slug IN ('google-cloud', 'google-cloud-platform');
UPDATE products SET company_url = 'https://azure.microsoft.com' WHERE slug IN ('microsoft-azure', 'microsoft-azure-security');

-- HR & People
UPDATE products SET company_url = 'https://www.workday.com' WHERE slug = 'workday';
UPDATE products SET company_url = 'https://www.bamboohr.com' WHERE slug IN ('bamboohr', 'bamboo-hr');
UPDATE products SET company_url = 'https://www.greenhouse.io' WHERE slug = 'greenhouse';
UPDATE products SET company_url = 'https://gusto.com' WHERE slug = 'gusto';
UPDATE products SET company_url = 'https://www.deel.com' WHERE slug = 'deel';
UPDATE products SET company_url = 'https://www.rippling.com' WHERE slug = 'rippling';

-- Finance & Accounting
UPDATE products SET company_url = 'https://www.expensify.com' WHERE slug = 'expensify';
UPDATE products SET company_url = 'https://quickbooks.intuit.com' WHERE slug = 'quickbooks';
UPDATE products SET company_url = 'https://www.xero.com' WHERE slug = 'xero';
UPDATE products SET company_url = 'https://www.freshbooks.com' WHERE slug = 'freshbooks';
UPDATE products SET company_url = 'https://www.bill.com' WHERE slug IN ('billcom', 'bill-com');

-- Marketing
UPDATE products SET company_url = 'https://mailchimp.com' WHERE slug = 'mailchimp';
UPDATE products SET company_url = 'https://www.klaviyo.com' WHERE slug = 'klaviyo';

-- Storage
UPDATE products SET company_url = 'https://www.box.com' WHERE slug = 'box';

