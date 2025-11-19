// Product logo mapping
// Maps product slugs to their logo file paths

import awsLogo from '@/assets/logos/aws.png';
import amazonWebServicesLogo from '@/assets/logos/amazon-web-services.png';
import hubspotLogo from '@/assets/logos/hubspot.png';
import salesforceLogo from '@/assets/logos/salesforce.png';
import shopifyLogo from '@/assets/logos/shopify.png';
import microsoft365Logo from '@/assets/logos/microsoft-365.png';
import microsoftAzureLogo from '@/assets/logos/microsoft-azure.png';
import googleWorkspaceLogo from '@/assets/logos/google-workspace.png';
import googleCloudLogo from '@/assets/logos/google-cloud.png';
import mondayLogo from '@/assets/logos/monday.png';
import dropboxLogo from '@/assets/logos/dropbox.png';
import boxLogo from '@/assets/logos/box.png';
import zohoLogo from '@/assets/logos/zoho.png';
import mailchimpLogo from '@/assets/logos/mailchimp.png';
import klaviyoLogo from '@/assets/logos/klaviyo.png';
import bigcommerceLogo from '@/assets/logos/bigcommerce.png';
import expensifyLogo from '@/assets/logos/expensify.png';
import crowdstrikeLogo from '@/assets/logos/crowdstrike.png';
import oktaLogo from '@/assets/logos/okta.png';
import quickbooksLogo from '@/assets/logos/quickbooks.png';
import billcomLogo from '@/assets/logos/billcom.png';
import freshbooksLogo from '@/assets/logos/freshbooks.png';
import workdayLogo from '@/assets/logos/workday.png';
import bamboohrLogo from '@/assets/logos/bamboohr.png';
import deelLogo from '@/assets/logos/deel.png';
import greenhouseLogo from '@/assets/logos/greenhouse.png';
import stronglinkLogo from '@/assets/logos/stronglink.png';

export const productLogos: Record<string, string> = {
  // Cloud & Infrastructure
  'aws': awsLogo,
  'aws-cloud-solutions': awsLogo, // Same logo as AWS
  'amazon-web-services': amazonWebServicesLogo,
  'microsoft-azure': microsoftAzureLogo,
  'microsoft-azure-security': microsoftAzureLogo, // Same logo as Azure
  'azure': microsoftAzureLogo, // Same as microsoft-azure
  'google-cloud': googleCloudLogo,
  'google-cloud-platform': googleCloudLogo,
  
  // CRM & Sales
  'hubspot': hubspotLogo,
  'hubspot-crm': hubspotLogo,
  'hubspot-marketing': hubspotLogo,
  'salesforce': salesforceLogo,
  'zoho': zohoLogo,
  'zoho-crm': zohoLogo,
  
  // E-commerce
  'shopify': shopifyLogo,
  'bigcommerce': bigcommerceLogo,
  
  // IT & Productivity  
  'microsoft-365': microsoft365Logo,
  'office-365': microsoft365Logo, // Alias
  'google-workspace': googleWorkspaceLogo,
  'monday': mondayLogo,
  'monday-com': mondayLogo,
  
  // Storage & Collaboration
  'dropbox': dropboxLogo,
  'box': boxLogo,
  
  // Marketing
  'mailchimp': mailchimpLogo,
  'klaviyo': klaviyoLogo,
  
  // Finance & Accounting
  'expensify': expensifyLogo,
  'quickbooks': quickbooksLogo,
  'xero': quickbooksLogo, // Reuse till you get xero logo
  'billcom': billcomLogo,
  'bill-com': billcomLogo,
  'freshbooks': freshbooksLogo,
  
  // HR & People
  'workday': workdayLogo,
  'bamboohr': bamboohrLogo,
  'bamboo-hr': bamboohrLogo,
  'deel': deelLogo,
  'greenhouse': greenhouseLogo,
  'gusto': deelLogo, // Reuse till you get gusto logo
  
  // Security
  'crowdstrike': crowdstrikeLogo,
  'crowdstrike-endpoint-protection': crowdstrikeLogo,
  'okta': oktaLogo,
  'duo': oktaLogo, // Reuse till you get duo logo
  'duo-security': oktaLogo,
  'barracuda': crowdstrikeLogo, // Reuse till you get barracuda logo
  'stronglink-email-security': stronglinkLogo,
  'stronglink': stronglinkLogo,
  
  // Productivity & Collaboration
  'atlassian-suite': mondayLogo, // Temporary - using Monday logo until Atlassian logo is added
  'jira': mondayLogo, // Temporary
  'confluence': mondayLogo, // Temporary
};

export function getProductLogo(slug: string): string | null {
  return productLogos[slug] || null;
}
