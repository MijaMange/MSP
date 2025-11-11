// src/hooks/usePromoSlides.ts
import { useState, useEffect } from 'react';
import { getEntries } from '@/lib/site';

const BANNER_TO_SLUG: Record<string, string> = {
  '/stronglink-banner-medium.png': 'stronglink',
  '/aws-banner-medium.png': 'aws',
  '/hubspot-banner-medium.png': 'hubspot-crm',
  '/salesforce-banner-medium.png': 'salesforce',
  '/google-cloud-banner-medium.png': 'google-cloud-platform',
  '/shopify-banner-medium.png': 'shopify',
  '/zoho-banner-medium.png': 'zoho-crm',
  '/monday-banner-medium.png': 'monday',
  '/dropbox-banner-medium.png': 'dropbox',
  '/microsoft-azure-banner-medium.png': 'azure'
};

export interface PromoSlide {
  image: string;
  alt: string;
  headline?: string;
  subline?: string;
  cta?: { label: string; href: string };
  href?: string;
  order: number;
  slug: string;
}

const DEFAULT_SLIDE: PromoSlide = {
  image: '/stronglink-banner-medium.png',
  alt: 'Stronglink AI email security for your business',
  headline: 'Protect Your Business Emails with Stronglink',
  subline: '99.9% phishing detection for SMBs',
  href: '/product/stronglink',
  cta: {
    href: '/product/stronglink',
    label: 'See Our Products'
  },
  order: 0,
  slug: 'home-stronglink'
};

const FALLBACK_CTA_LABELS = [
  'Explore Stronglink',
  'Learn About Stronglink',
  'See Our Products',
  'Discover Solutions',
  'Get Protected Today'
];

/**
 * Hook to fetch promo slides from Supabase entries table.
 */
export function usePromoSlides(siteId?: string) {
  const [slides, setSlides] = useState<PromoSlide[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchSlides() {
      if (!siteId) {
        setSlides([]);
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        
        const entries = await getEntries(siteId, 'promo');
        const activeSlides = entries.filter((e: any) => e.active !== false);

        const mapped: PromoSlide[] = activeSlides.map((entry: any, index: number) => {
          const data = entry.data as any;
          const imageRaw = data?.image || '';
          const image = imageRaw.startsWith('http')
            ? imageRaw
            : imageRaw.startsWith('/')
            ? imageRaw
            : `/${imageRaw}`;

          // Headline & subline (fallbacks)
          const headline = data?.headline || data?.title || '';
          const subline = data?.subline || data?.subtitle || data?.description || '';

          // CTA
          const ctaLabel = data?.cta?.label || data?.ctaLabel || data?.cta_label || 'Learn More';
          const ctaHref = data?.cta?.href || data?.ctaHref || data?.cta_href || '#';
          const cta = { label: ctaLabel, href: ctaHref };

          // href (från data eller härled från banner-to-slug map)
          let href = data?.href || '';
          if (!href && BANNER_TO_SLUG[image]) {
            href = `/product/${BANNER_TO_SLUG[image]}`;
          }

          return {
            image,
            alt: data?.alt || 'Promotional banner',
            headline,
            subline,
            cta,
            href,
            order: entry.weight ?? 999,
            slug: entry.slug,
          };
        });

        // Sort: stronglink first
        mapped.sort((a, b) => {
          if (a.slug === 'home-stronglink') return -1;
          if (b.slug === 'home-stronglink') return 1;
          return a.order - b.order;
        });

        setSlides(mapped);
        setError(null);
      } catch (err) {
        console.error('Error fetching promo slides:', err);
        setError(err instanceof Error ? err.message : 'Failed to fetch promo slides');
        setSlides([]);
      } finally {
        setLoading(false);
      }
    }

    fetchSlides();
  }, [siteId]);

  return { slides, loading, error };
}
