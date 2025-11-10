// src/hooks/usePromoSlides.ts
import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import type { Json } from '@/integrations/supabase/types';

export interface PromoSlide {
  image: string;
  alt: string;
  headline?: string;
  subline?: string;
  cta?: {
    href: string;
    label: string;
  };
  order?: number;
  slug?: string;
}

const DEFAULT_SLIDE: PromoSlide = {
  image: '/stronglink-banner-medium.png',
  alt: 'Stronglink AI email security for your business',
  headline: 'Protect Your Business Emails with Stronglink',
  subline: '99.9% phishing detection for SMBs',
  cta: {
    href: '/products/stronglink',
    label: 'See Our Products'
  }
};

const FALLBACK_CTA_LABELS = [
  'Explore Stronglink',
  'Learn About Stronglink',
  'See Our Products',
  'Discover Solutions',
  'Get Protected Today'
];

function parsePromoData(data: Json): Partial<PromoSlide> {
  if (typeof data === 'object' && data !== null && !Array.isArray(data)) {
    return data as Partial<PromoSlide>;
  }
  return {};
}

/**
 * Hook to fetch promo slides from Supabase entries table.
 * Fetches entries where kind='promo' and slug starts with 'home-'.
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
        
        // Fetch ALL entries where kind='promo' for this site
        const { data, error: fetchError } = await supabase
          .from('entries')
          .select('slug, data')
          .eq('site_id', siteId)
          .eq('kind', 'promo' as any)
          .order('slug', { ascending: true });

        if (fetchError) {
          console.warn('Promo fetch error:', fetchError);
          throw fetchError;
        }

        if (data && data.length > 0) {
          console.log(`📦 Loaded ${data.length} promo slides for site ${siteId}`);
          
          // Parse slides
          const parsedSlides: PromoSlide[] = data.map((entry, index) => {
            const slideData = parsePromoData(entry.data);

            // Generate varied CTA label if missing
            const ctaLabel = slideData.cta?.label || FALLBACK_CTA_LABELS[index % FALLBACK_CTA_LABELS.length];

            return {
              image: slideData.image || DEFAULT_SLIDE.image,
              alt: slideData.alt || DEFAULT_SLIDE.alt,
              headline: slideData.headline,
              subline: slideData.subline,
              cta: {
                href: slideData.cta?.href || '/products',
                label: ctaLabel
              },
              order: slideData.order ?? index,
              slug: entry.slug
            };
          });

          // Sort: home-stronglink first, then by slug
          parsedSlides.sort((a, b) => {
            if (a.slug === 'home-stronglink') return -1;
            if (b.slug === 'home-stronglink') return 1;
            return (a.slug || '').localeCompare(b.slug || '');
          });
          
          setSlides(parsedSlides);
        } else {
          console.log(`ℹ️ No promo slides found for site ${siteId}`);
          setSlides([]);
        }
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
