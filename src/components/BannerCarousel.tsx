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

  // Shuffle slides if settings.shuffle is true
  const displaySlides = useMemo(() => {
    if (!settings.shuffle) return slides;
    
    // Fisher-Yates shuffle
    const shuffled = [...slides];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
  }, [slides, settings.shuffle]);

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
