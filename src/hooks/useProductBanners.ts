// src/hooks/useProductBanners.ts
import { useMemo } from 'react';
import type { Product } from './useProducts';

const BANNER_FALLBACK = '/partners/stronglink-banner-medium.png';

// Banners mappning (expandera när fler banners finns)
const BANNER_MAP: Record<string, string> = {
  'hubspot': '/hubspot-banner-medium.png',
  'hubspot-crm': '/hubspot-banner-medium.png',
  'hubspot-marketing': '/hubspot-banner-medium.png',
  'aws': '/aws-banner-medium.png',
  'stronglink': '/stronglink-banner-medium.png',
  // Lägg till fler här när du har banners
};

/**
 * Hook för att få banners till en produkt.
 * 
 * @param product - Produktobjektet
 * @param siteDomain - Domän för variation (optional)
 * @returns Array med 1-3 banner-URLs
 */
export function useProductBanners(
  product: Product | null,
  siteDomain?: string
): string[] {
  return useMemo(() => {
    if (!product) return [BANNER_FALLBACK];

    // 1. Försök matcha produktens slug
    const slug = product.slug.toLowerCase();
    let banner = BANNER_MAP[slug];

    // 2. Försök matcha produktnamn (sanitize)
    if (!banner) {
      const sanitizedName = product.name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '');
      banner = BANNER_MAP[sanitizedName];
    }

    // 3. Fallback
    if (!banner) {
      banner = BANNER_FALLBACK;
    }

    // 4. Variation: Blanda ordning baserat på siteDomain för SEO-variation
    // (Detta är för framtida expansion med flera banners)
    const banners = [banner];

    // Om vi vill lägga till fler banners i framtiden kan vi randomisera här
    // baserat på en seed från siteDomain
    if (siteDomain && banners.length > 1) {
      const seed = siteDomain.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
      const shuffled = [...banners].sort(() => (seed % 2 === 0 ? 1 : -1));
      return shuffled.slice(0, 3); // Max 3 banners
    }

    return banners;
  }, [product, siteDomain]);
}

/**
 * Genererar en slumpmässig ordning på en lista med banners baserat på en seed.
 * Används för att ge olika siter olika ordning på samma banners (SEO-variation).
 */
export function shuffleBanners(banners: string[], seed: string): string[] {
  if (!seed || banners.length <= 1) return banners;
  
  const numericSeed = seed.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
  const shuffled = [...banners];
  
  // Simple seeded shuffle
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(((numericSeed * (i + 1)) % 1000) / 1000 * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  
  return shuffled;
}
