// src/components/BannerCarousel.tsx
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { usePromoSlides } from '@/hooks/usePromoSlides';
import { useSiteSettings } from '@/hooks/useSiteSettings';
import { Button } from '@/components/ui/button';
import { useMemo } from 'react';

interface BannerCarouselProps {
  siteId?: string;
  siteDomain?: string;
  brandName?: string;
}

export const BannerCarousel = ({ siteId }: BannerCarouselProps) => {
  const { slides, loading, error } = usePromoSlides(siteId);
  const { settings } = useSiteSettings(siteId);

  // Apply shuffle and limit from settings.carousel
  const displaySlides = useMemo(() => {
    if (!slides || slides.length === 0) return [];
    
    let processed = [...slides];
    
    // Separate home-stronglink from the rest
    const stronglinkIndex = processed.findIndex(s => s.slug === 'home-stronglink');
    let stronglinkSlide: typeof processed[0] | null = null;
    
    if (stronglinkIndex !== -1) {
      stronglinkSlide = processed[stronglinkIndex];
      processed.splice(stronglinkIndex, 1);
    }
    
    // Apply shuffle if enabled in settings.carousel.shuffle (only to non-stronglink slides)
    if (settings.carousel?.shuffle && siteId && processed.length > 0) {
      // Deterministic shuffle based on siteId
      const seed = siteId.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
      const seededRandom = (index: number) => {
        const x = Math.sin(seed + index) * 10000;
        return x - Math.floor(x);
      };
      
      for (let i = processed.length - 1; i > 0; i--) {
        const j = Math.floor(seededRandom(i) * (i + 1));
        [processed[i], processed[j]] = [processed[j], processed[i]];
      }
    }
    
    // Put stronglink back at the beginning
    if (stronglinkSlide) {
      processed.unshift(stronglinkSlide);
    }
    
    // Apply limit from settings.carousel.limit (default 6)
    const limit = settings.carousel?.limit ?? 6;
    if (limit > 0) {
      processed = processed.slice(0, limit);
    }
    
    return processed;
  }, [slides, settings.carousel?.shuffle, settings.carousel?.limit, siteId]);

  if (loading) {
    return (
      <section className="py-12 bg-muted/30">
        <div className="container">
          <p className="text-center text-muted-foreground">Loading partners...</p>
        </div>
      </section>
    );
  }

  // Don't show anything if no slides
  if (!displaySlides || displaySlides.length === 0) {
    return null;
  }

  return (
    <section className="py-12 bg-gradient-to-br from-primary/5 via-background to-secondary/5">
      <div className="container">
        <h2 className="text-2xl md:text-3xl font-bold text-center mb-8">
          Our Technology Partners
        </h2>
        
        <Carousel
          opts={{
            align: 'start',
            loop: true,
          }}
          className="w-full max-w-5xl mx-auto"
        >
          <CarouselContent>
            {displaySlides.map((slide, index) => (
              <CarouselItem key={`slide-${index}`} className="md:basis-1/2 lg:basis-1/3">
                <div className="p-4 rounded-lg bg-card border hover:shadow-md transition-shadow">
                  <div className="aspect-[16/9] bg-white dark:bg-muted rounded-lg overflow-hidden mb-4">
                    <img
                      src={slide.image}
                      alt={slide.alt}
                      className="w-full h-full object-contain p-4"
                      loading="lazy"
                    />
                  </div>
                  {slide.headline && (
                    <h3 className="text-lg font-semibold mb-2">{slide.headline}</h3>
                  )}
                  {slide.subline && (
                    <p className="text-sm text-muted-foreground mb-4">{slide.subline}</p>
                  )}
                  {slide.cta && (
                    <Button asChild variant="outline" size="sm" className="w-full">
                      <a href={slide.cta.href}>{slide.cta.label}</a>
                    </Button>
                  )}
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
