// src/components/BannerCarousel.tsx
import { useEffect, useState } from 'react';
import { getEntries } from '@/lib/site';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import Autoplay from 'embla-carousel-autoplay';

interface PromoSlide {
  slug: string;
  image: string;
}

interface BannerCarouselProps {
  siteId: string;
}

export function BannerCarousel({ siteId }: BannerCarouselProps) {
  const [slides, setSlides] = useState<PromoSlide[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadPromos() {
      try {
        setLoading(true);
        const entries = await getEntries(siteId, 'promo');
        
        if (entries.length === 0) {
          console.warn('No promo entries for site', siteId);
        }

        const promoSlides: PromoSlide[] = entries
          .map((entry) => {
            const data = entry.data as any;
            const image = data?.image || '';
            // Normalize path
            const normalizedImage = image.startsWith('http') 
              ? image 
              : image.startsWith('/') 
                ? image 
                : `/${image}`;
            
            return {
              slug: entry.slug,
              image: normalizedImage,
            };
          })
          .filter((slide) => slide.image);

        // Sort: home-stronglink first, then by weight/slug
        promoSlides.sort((a, b) => {
          if (a.slug === 'home-stronglink') return -1;
          if (b.slug === 'home-stronglink') return 1;
          return a.slug.localeCompare(b.slug);
        });

        setSlides(promoSlides);
      } catch (err) {
        console.error('❌ Error loading promo slides:', err);
        setSlides([]);
      } finally {
        setLoading(false);
      }
    }

    if (siteId) {
      loadPromos();
    }
  }, [siteId]);

  if (loading || slides.length === 0) {
    return null;
  }

  return (
    <section className="w-full bg-background">
      <Carousel
        opts={{
          align: 'center',
          loop: true,
        }}
        plugins={[
          Autoplay({
            delay: 4000,
            stopOnInteraction: false,
          }),
        ]}
        className="w-full"
      >
        <CarouselContent>
          {slides.map((slide) => (
            <CarouselItem key={slide.slug} className="basis-full">
              <div className="relative w-full h-[400px] md:h-[500px] lg:h-[600px] overflow-hidden bg-muted">
                <img
                  src={slide.image}
                  alt="Partner banner"
                  className="w-full h-full object-cover"
                  loading="eager"
                  onError={(e) => {
                    // Hide broken images instead of showing placeholder
                    e.currentTarget.style.display = 'none';
                    console.warn(`Banner 404: ${slide.image}`);
                  }}
                />
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="left-4 hidden md:flex" />
        <CarouselNext className="right-4 hidden md:flex" />
      </Carousel>
    </section>
  );
}
