// src/hooks/useProductBanners.ts
import { useMemo } from 'react';
import type { Product } from './useProducts';

// Returnera rätt suffix baserat på viewport
function pickSuffix(): '-small' | '-medium' | '-large' {
  if (typeof window === 'undefined') return '-medium';
  const w = window.innerWidth;
  if (w < 768) return '-small';
  if (w >= 1024) return '-large';
  return '-medium';
}

const BANNER_FALLBACK_BASE = '/stronglink-banner';

// Banners mappning (basnamn utan storlek-suffix). Suffix väljs dynamiskt.
const BANNER_MAP: Record<string, string> = {
  'hubspot': '/hubspot-banner',
  'hubspot-crm': '/hubspot-banner',
  'hubspot-marketing': '/hubspot-banner',
  'amazon-web-services': '/aws-banner',
  'aws': '/aws-banner',
  'stronglink': '/stronglink-banner',
  'stronglink-email-security': '/stronglink-banner',
  'salesforce': '/salesforce-banner',
  'google-cloud-platform': '/google-cloud-banner',
  'shopify': '/shopify-banner',
  'zoho-crm': '/zoho-banner',
  'monday': '/monday-banner',
  'dropbox-business': '/dropbox-banner',
  'microsoft-azure': '/microsoft-azure-banner',
  'google-workspace': '/google-workspace-banner',
  'microsoft-365': '/microsoft-365-banner',
  'slack': '/slack-banner',
  'expensify': '/expensify-banner',
  'bamboohr': '/bamboohr-banner',
  'workday': '/workday-banner',
  'mailchimp': '/mailchimp-banner'
};

/**
 * Hook för att få banners till en produkt.
 * Returnerar en enda URL (anpassad storlek) i nuläget.
 */
export function useProductBanners(
  product: Product | null,
  siteDomain?: string
): string[] {
  return useMemo(() => {
    const suffix = pickSuffix();

    // Fallback
    if (!product) return [`${BANNER_FALLBACK_BASE}${suffix}.png`];

    // 1. Försök matcha produktens slug
    const slug = product.slug.toLowerCase();
    let base = BANNER_MAP[slug];

    // 2. Försök matcha produktnamn (sanitize)
    if (!base) {
      const sanitizedName = product.name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '');
      base = BANNER_MAP[sanitizedName];
    }

    // 3. Fallback bas
    if (!base) {
      base = BANNER_FALLBACK_BASE;
    }

    const url = `${base}${suffix}.png`;
    return [url];
  }, [product, siteDomain]);
}

// Seedad shuffle behålls för framtida utökning
export function shuffleBanners(banners: string[], seed: string): string[] {
  if (!seed || banners.length <= 1) return banners;
  const numericSeed = seed.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
  const shuffled = [...banners];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(((numericSeed * (i + 1)) % 1000) / 1000 * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}
