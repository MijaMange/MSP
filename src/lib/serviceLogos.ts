// Service logo imports
import awsLogo from '@/assets/logos/aws.png';
import azureLogo from '@/assets/logos/microsoft-azure.png';
import googleCloudLogo from '@/assets/logos/google-cloud.png';
import shopifyLogo from '@/assets/logos/shopify.png';
import hubspotLogo from '@/assets/logos/hubspot.png';
import salesforceLogo from '@/assets/logos/salesforce.png';
import office365Logo from '@/assets/logos/microsoft-365.png';
import googleWorkspaceLogo from '@/assets/logos/google-workspace.png';
import dropboxLogo from '@/assets/logos/dropbox.png';
import boxLogo from '@/assets/logos/box.png';
import bamboohrLogo from '@/assets/logos/bamboohr.png';
import workdayLogo from '@/assets/logos/workday.png';
import expensifyLogo from '@/assets/logos/expensify.png';
import quickbooksLogo from '@/assets/logos/quickbooks.png';
import mailchimpLogo from '@/assets/logos/mailchimp.png';
import mondayLogo from '@/assets/logos/monday.png';
import zohoLogo from '@/assets/logos/zoho.png';
import deelLogo from '@/assets/logos/deel.png';
import greenhouseLogo from '@/assets/logos/greenhouse.png';
import oktaLogo from '@/assets/logos/okta.png';
import crowdstrikeLogo from '@/assets/logos/crowdstrike.png';
import stronglinkLogo from '@/assets/logos/stronglink.png';
import billcomLogo from '@/assets/logos/billcom.png';
import freshbooksLogo from '@/assets/logos/freshbooks.png';
import bigcommerceLogo from '@/assets/logos/bigcommerce.png';
import klaviyoLogo from '@/assets/logos/klaviyo.png';

// Service logo mapping
export const serviceLogos: Record<string, string> = {
  'aws': awsLogo,
  'aws-cloud-solutions': awsLogo,
  'amazon-web-services': awsLogo,
  'microsoft-azure': azureLogo,
  'microsoft-azure-security': azureLogo,
  'azure': azureLogo,
  'google-cloud': googleCloudLogo,
  'google-cloud-platform': googleCloudLogo,
  'shopify': shopifyLogo,
  'hubspot': hubspotLogo,
  'hubspot-crm': hubspotLogo,
  'hubspot-marketing': hubspotLogo,
  'salesforce': salesforceLogo,
  'microsoft-365': office365Logo,
  'office-365': office365Logo,
  'google-workspace': googleWorkspaceLogo,
  'dropbox': dropboxLogo,
  'box': boxLogo,
  'bamboohr': bamboohrLogo,
  'bamboo-hr': bamboohrLogo,
  'workday': workdayLogo,
  'expensify': expensifyLogo,
  'quickbooks': quickbooksLogo,
  'mailchimp': mailchimpLogo,
  'monday': mondayLogo,
  'monday-com': mondayLogo,
  'zoho': zohoLogo,
  'zoho-crm': zohoLogo,
  'deel': deelLogo,
  'greenhouse': greenhouseLogo,
  'okta': oktaLogo,
  'crowdstrike': crowdstrikeLogo,
  'crowdstrike-endpoint-protection': crowdstrikeLogo,
  'stronglink-email-security': stronglinkLogo,
  'stronglink': stronglinkLogo,
  'billcom': billcomLogo,
  'bill-com': billcomLogo,
  'freshbooks': freshbooksLogo,
  'bigcommerce': bigcommerceLogo,
  'klaviyo': klaviyoLogo,
  
  // Aliases (temporary)
  'atlassian-suite': mondayLogo,
  'atlassian': mondayLogo,
  'pipedrive': salesforceLogo,
  'zendesk': hubspotLogo,
  'slack': office365Logo,
  'duo-security': oktaLogo,
  'barracuda': crowdstrikeLogo,
  'woocommerce': shopifyLogo,
  'gusto': bamboohrLogo,
  'rippling': workdayLogo,
  'xero': quickbooksLogo,
};

export function getServiceLogo(slug: string): string | null {
  return serviceLogos[slug] || null;
}
