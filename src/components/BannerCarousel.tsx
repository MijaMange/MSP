// src/components/BannerCarousel.tsx
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { useSiteSettings } from '@/hooks/useSiteSettings';
import { useState, useEffect, useMemo } from 'react';
import { getEntries } from '@/lib/site';
import Autoplay from 'embla-carousel-autoplay';

interface PromoSlide {
  slug: string;
  image: string;
  alt?: string;
  cta?: {
    href: string;
    label: string;
  };
}

interface BannerCarouselProps {
  siteId?: string;
  siteDomain?: string;
  brandName?: string;
}

export const BannerCarousel = ({ siteId }: BannerCarouselProps) => {
  const { settings } = useSiteSettings(siteId);
  const [slides, setSlides] = useState<PromoSlide[]>([]);
  const [loading, setLoading] = useState(true);

  // Fetch promo entries (kind='promo') ordered by slug
  useEffect(() => {
    async function fetchPromos() {
      if (!siteId) {
        setLoading(false);
        return;
      }

      try {
        const entries = await getEntries(siteId, 'promo');
        console.log(`📦 Loaded ${entries.length} promo slides for site ${siteId}`);
        
        const parsed = entries.map(entry => {
          const data = entry.data && typeof entry.data === 'object' ? entry.data as any : {};
          return {
            slug: entry.slug,
            image: data.image || '',
            alt: data.alt || '',
            cta: data.cta || undefined,
          };
        }).filter(s => s.image); // Only slides with images

        setSlides(parsed);
      } catch (err) {
        console.error('Error fetching promo slides:', err);
      } finally {
        setLoading(false);
      }
    }

    fetchPromos();
  }, [siteId]);

  // Apply limit and shuffle from settings.carousel
  const displaySlides = useMemo(() => {
    if (!slides || slides.length === 0) return [];
    
    let processed = [...slides];
    
    // Stronglink always first
    const stronglinkIndex = processed.findIndex(s => s.slug === 'home-stronglink');
    let stronglink: PromoSlide | null = null;
    
    if (stronglinkIndex !== -1) {
      stronglink = processed[stronglinkIndex];
      processed.splice(stronglinkIndex, 1);
    }
    
    // Apply shuffle if enabled
    if (settings.carousel?.shuffle && siteId) {
      const seed = siteId.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
      for (let i = processed.length - 1; i > 0; i--) {
        const x = Math.sin(seed + i) * 10000;
        const j = Math.floor((x - Math.floor(x)) * (i + 1));
        [processed[i], processed[j]] = [processed[j], processed[i]];
      }
    }
    
    // Put stronglink back at beginning
    if (stronglink) {
      processed.unshift(stronglink);
    }
    
    // Apply limit
    const limit = settings.carousel?.limit ?? 6;
    return limit > 0 ? processed.slice(0, limit) : processed;
  }, [slides, settings.carousel?.shuffle, settings.carousel?.limit, siteId]);

  if (loading || displaySlides.length === 0) {
    return null;
  }

  return (
    <section className="w-full bg-gradient-to-br from-primary/5 via-background to-secondary/5">
      <div className="container py-8">
        <Carousel
          opts={{
            align: 'center',
            loop: true,
          }}
          plugins={[
            Autoplay({
              delay: 4000,
              stopOnInteraction: true,
            }),
          ]}
          className="w-full max-w-4xl mx-auto"
        >
          <CarouselContent>
            {displaySlides.map((slide, index) => (
              <CarouselItem key={`slide-${index}`}>
                <div className="w-full aspect-[21/9] bg-white dark:bg-muted rounded-lg overflow-hidden">
                  <img
                    src={slide.image.startsWith('/') ? slide.image : slide.image}
                    alt={slide.alt || 'Partner banner'}
                    className="w-full h-full object-contain"
                    loading="lazy"
                    onError={(e) => {
                      console.error('Failed to load banner:', slide.image);
                      e.currentTarget.src = '/placeholder.svg';
                    }}
                  />
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="hidden md:flex" />
          <CarouselNext className="hidden md:flex" />
        </Carousel>
      </div>
    </section>
  );
};
