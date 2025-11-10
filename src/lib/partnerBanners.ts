// src/lib/partnerBanners.ts
/**
 * Partner banner management using /public/*-banner-medium.png images
 * Stronglink is always included
 */

export interface PartnerBanner {
  filename: string;
  alt: string;
  company: string;
}

// All available partner banners in /public
export const AVAILABLE_BANNERS: PartnerBanner[] = [
  { filename: 'stronglink-banner-medium.png', alt: 'Stronglink AI email security', company: 'Stronglink' },
  { filename: 'aws-banner-medium.png', alt: 'Amazon Web Services cloud infrastructure', company: 'AWS' },
  { filename: 'microsoft-365-banner-medium.png', alt: 'Microsoft 365 business solutions', company: 'Microsoft 365' },
  { filename: 'microsoft-azure-banner-medium.png', alt: 'Microsoft Azure cloud platform', company: 'Microsoft Azure' },
  { filename: 'google-cloud-banner-medium.png', alt: 'Google Cloud Platform services', company: 'Google Cloud' },
  { filename: 'google-workspace-banner-medium.png', alt: 'Google Workspace productivity suite', company: 'Google Workspace' },
  { filename: 'hubspot-banner-medium.png', alt: 'HubSpot CRM and marketing platform', company: 'HubSpot' },
  { filename: 'salesforce-banner-medium.png', alt: 'Salesforce CRM platform', company: 'Salesforce' },
  { filename: 'shopify-banner-medium.png', alt: 'Shopify e-commerce platform', company: 'Shopify' },
  { filename: 'slack-banner-medium.png', alt: 'Slack team collaboration tool', company: 'Slack' },
  { filename: 'mailchimp-banner-medium.png', alt: 'Mailchimp email marketing platform', company: 'Mailchimp' },
  { filename: 'dropbox-banner-medium.png', alt: 'Dropbox cloud storage', company: 'Dropbox' },
  { filename: 'expensify-banner-medium.png', alt: 'Expensify expense management', company: 'Expensify' },
  { filename: 'monday-banner-medium.png', alt: 'Monday.com work management', company: 'Monday.com' },
  { filename: 'bamboohr-banner-medium.png', alt: 'BambooHR human resources platform', company: 'BambooHR' },
  { filename: 'zoho-banner-medium.png', alt: 'Zoho business software suite', company: 'Zoho' },
];

/**
 * Select partner banners for display
 * - Stronglink is ALWAYS included first
 * - Other banners selected deterministically based on site_id
 * - Returns between 6-8 banners total
 */
export function selectPartnerBanners(
  siteId: string,
  preferredBanners?: string[],
  options: { limit?: number; shuffle?: boolean } = {}
): PartnerBanner[] {
  const limit = options.limit ?? 6;
  const shuffle = options.shuffle ?? false;

  // Stronglink is always first
  const stronglink = AVAILABLE_BANNERS.find(b => b.filename === 'stronglink-banner-medium.png')!;
  const otherBanners = AVAILABLE_BANNERS.filter(b => b.filename !== 'stronglink-banner-medium.png');

  let selected: PartnerBanner[] = [];

  // If we have preferred banners from DB, use those
  if (preferredBanners && preferredBanners.length > 0) {
    const preferred = preferredBanners
      .map(filename => otherBanners.find(b => b.filename === filename))
      .filter((b): b is PartnerBanner => b !== undefined);
    
    selected = preferred;
  } else {
    // Deterministic selection based on site_id
    const seed = siteId.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
    
    if (shuffle) {
      // Deterministic shuffle
      const shuffled = [...otherBanners];
      for (let i = shuffled.length - 1; i > 0; i--) {
        const x = Math.sin(seed + i) * 10000;
        const random = x - Math.floor(x);
        const j = Math.floor(random * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
      }
      selected = shuffled;
    } else {
      // Alphabetical + seed offset
      const sorted = [...otherBanners].sort((a, b) => a.company.localeCompare(b.company));
      const offset = seed % sorted.length;
      selected = [...sorted.slice(offset), ...sorted.slice(0, offset)];
    }
  }

  // Take limit-1 (reserve 1 spot for stronglink)
  selected = selected.slice(0, limit - 1);

  // Stronglink always first
  return [stronglink, ...selected];
}

/**
 * Generate unique alt text for each banner based on site/brand context
 */
export function generateAltText(banner: PartnerBanner, brandName?: string, category?: string): string {
  const brand = brandName || 'Denver Infrastructure';
  const cat = category || 'enterprise solutions';
  
  const templates = [
    `${banner.company} - ${banner.alt} for ${brand}`,
    `${brand} partners with ${banner.company} for ${cat}`,
    `${banner.company} integration available through ${brand}`,
    `Secure ${banner.company} deployment by ${brand}`,
    `${brand} provides managed ${banner.company} services`,
  ];
  
  // Use banner company name to deterministically pick a template
  const index = banner.company.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0) % templates.length;
  return templates[index];
}
