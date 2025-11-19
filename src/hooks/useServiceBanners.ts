import { useMemo } from 'react';
import type { Service } from './useServices';

// Determine suffix based on viewport size
function pickSuffix() {
  const w = window.innerWidth;
  if (w < 768) return '-small';
  if (w < 1280) return '-medium';
  return '-large';
}

/**
 * Map of service slugs and names to their base banner paths (without suffix)
 */
const BANNER_MAP: Record<string, string> = {
  'aws': '/aws-banner',
  'aws-cloud-solutions': '/aws-banner',
  'amazon-web-services': '/aws-banner',
  'hubspot': '/hubspot-banner',
  'hubspot-crm': '/hubspot-banner',
  'microsoft-365': '/microsoft-365-banner',
  'office-365': '/microsoft-365-banner',
  'google-workspace': '/google-workspace-banner',
  'shopify': '/shopify-banner',
  'salesforce': '/salesforce-banner',
  'bamboohr': '/bamboohr-banner',
  'bamboo-hr': '/bamboohr-banner',
  'dropbox': '/dropbox-banner',
  'workday': '/workday-banner',
  'expensify': '/expensify-banner',
  'mailchimp': '/mailchimp-banner',
  'monday': '/monday-banner',
  'monday-com': '/monday-banner',
  'google-cloud': '/google-cloud-banner',
  'google-cloud-platform': '/google-cloud-banner',
  'microsoft-azure': '/microsoft-azure-banner',
  'microsoft-azure-security': '/microsoft-azure-banner',
  'zoho': '/zoho-banner',
  'zoho-crm': '/zoho-banner',
  'slack': '/slack-banner',
  'stronglink-email-security': '/stronglink-banner',
};

/**
 * Hook: useServiceBanners
 * Returns an array of banner image URLs for the given service, responsive to viewport size
 */
export function useServiceBanners(service: Service | null, siteDomain?: string): string[] {
  return useMemo(() => {
    if (!service) return ['/stronglink-banner-large.png'];

    const suffix = pickSuffix();
    const sanitizedName = service.name.toLowerCase().replace(/\s+/g, '-');

    // Try slug first, then sanitized name
    const basePath = BANNER_MAP[service.slug] || BANNER_MAP[sanitizedName];

    if (basePath) {
      return [`${basePath}${suffix}.png`];
    }

    // Fallback
    return ['/stronglink-banner-large.png'];
  }, [service, siteDomain]);
}

/**
 * Utility: shuffleBanners
 * Shuffles an array of banner strings based on a seed
 */
export function shuffleBanners(banners: string[], seed: string): string[] {
  if (!seed || banners.length <= 1) return banners;

  const arr = [...banners];
  let hash = 0;
  for (let i = 0; i < seed.length; i++) {
    hash = ((hash << 5) - hash) + seed.charCodeAt(i);
    hash |= 0;
  }
  const rng = () => ((hash = (hash * 9301 + 49297) % 233280) / 233280);
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}
