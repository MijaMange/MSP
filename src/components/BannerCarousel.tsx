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
  href?: string;
}

interface BannerCarouselProps {
  siteId: string;
  siteDomain?: string;
  brandName?: string;
}

const fallbackFor = (slug: string): string => {
  const s = slug.toLowerCase();
  if (s.includes('aws')) return '/aws-logo.png';
  if (s.includes('hubspot')) return '/hubspot-logo.png';
  if (s.includes('stronglink')) return '/stronglink-logo.png';
  if (s.includes('microsoft')) return '/partners/microsoft.svg';
  return '/placeholder.svg';
};


export function BannerCarousel({ siteId }: BannerCarouselProps) {
  const [slides, setSlides] = useState<PromoSlide[]>([]);
  const [loading, setLoading] = useState(true);

  const normalize = (p?: string) => {
    if (!p) return '';
    if (p.startsWith('http')) return p;
    return p.startsWith('/') ? p : `/${p}`;
  };

  useEffect(() => {
    async function loadPromos() {
      try {
        setLoading(true);
        const entries = await getEntries(siteId, 'promo');
        
        const promoSlides: PromoSlide[] = entries
          .map((entry) => {
            const data = entry.data as any;
            return {
              slug: entry.slug,
              image: normalize(data?.image),
              href: data?.cta?.href || data?.href,
            };
          })
          .filter((slide) => slide.image);

        // Sort: home-stronglink first, then by slug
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
          }),
        ]}
        className="w-full"
      >
        <CarouselContent>
          {slides.map((slide) => (
            <CarouselItem key={slide.slug} className="basis-full">
              <div className="relative w-full h-[400px] md:h-[500px] lg:h-[600px] overflow-hidden">
                {slide.href ? (
                  <a href={slide.href} className="block w-full h-full">
                    <img
                      src={slide.image}
                      alt={slide.slug}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        const fb = fallbackFor(slide.slug);
                        e.currentTarget.src = fb;
                        console.warn(`Banner missing: ${slide.image} -> fallback ${fb}`);
                      }}
                    />
                  </a>
                ) : (
                  <img
                    src={slide.image}
                    alt={slide.slug}
                    className="w-full h-full object-cover"
                      onError={(e) => {
                        const fb = fallbackFor(slide.slug);
                        e.currentTarget.src = fb;
                        console.warn(`Banner missing: ${slide.image} -> fallback ${fb}`);
                      }}
                  />
                )}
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
