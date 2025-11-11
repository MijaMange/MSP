// src/components/BannerCarousel.tsx
import { useEffect, useState } from 'react';
import { getEntries } from '@/lib/site';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from '@/components/ui/carousel';
import Autoplay from 'embla-carousel-autoplay';

interface PromoSlide {
  slug: string;
  image: string;
  weight: number | null;
}

interface BannerCarouselProps {
  siteId: string;
}

export function BannerCarousel({ siteId }: BannerCarouselProps) {
  const [slides, setSlides] = useState<PromoSlide[]>([]);
  const [loading, setLoading] = useState(true);
  const [api, setApi] = useState<CarouselApi | undefined>(undefined);
  const [invalidSlugs, setInvalidSlugs] = useState<Set<string>>(new Set());

  useEffect(() => {
    async function loadPromos() {
      try {
        setLoading(true);
        const entries = await getEntries(siteId, 'promo');
        
        if (entries.length === 0) {
          console.warn('No promo entries for site', siteId);
        }

        // Filter to active=true, sort by weight ASC then slug ASC
        const activeEntries = entries.filter((e: any) => e.active !== false);
        const sorted = activeEntries.sort((a: any, b: any) => {
          const wa = a.weight ?? Number.MAX_SAFE_INTEGER;
          const wb = b.weight ?? Number.MAX_SAFE_INTEGER;
          if (wa !== wb) return wa - wb;
          return String(a.slug).localeCompare(String(b.slug));
        });

        const mapped: PromoSlide[] = sorted.map((entry: any) => {
          const data = entry.data as any;
          const imageRaw = (data?.image ?? '').toString();
          const normalized = imageRaw.startsWith('http')
            ? imageRaw
            : imageRaw.startsWith('/')
            ? imageRaw
            : `/${imageRaw}`;
          return { slug: entry.slug, image: normalized, weight: entry.weight ?? null };
        });

        // Debug log only in preview
        const isPreview = window.location.hostname.includes('localhost') 
          || window.location.hostname.includes('lovable');
        if (isPreview) {
          console.log('🎞️ Promo entries fetched:', entries.length);
          console.table(mapped.map(m => ({ slug: m.slug, image: m.image, weight: m.weight })));
        }
        setSlides(mapped);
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

  if (loading || slides.length === 0 || slides.every(s => invalidSlugs.has(s.slug))) {
    return null;
  }

  return (
    <section className="w-full bg-background">
      <Carousel
        opts={{
          align: 'center',
          loop: true,
        }}
        setApi={setApi}
        plugins={[
          Autoplay({
            delay: 4000,
            stopOnInteraction: false,
          }),
        ]}
        className="w-full"
      >
        <CarouselContent>
          {slides.filter(s => !invalidSlugs.has(s.slug)).map((slide) => (
            <CarouselItem key={slide.slug} className="basis-full">
              <div className="relative w-full h-[400px] md:h-[500px] lg:h-[600px] overflow-hidden bg-muted">
                <img
                  src={slide.image}
                  alt="Partner banner"
                  className="w-full h-full object-cover"
                  loading="eager"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                    setInvalidSlugs(prev => new Set(prev).add(slide.slug));
                    api?.scrollNext();
                    
                    // Log only in preview
                    const isPreview = window.location.hostname.includes('localhost') 
                      || window.location.hostname.includes('lovable');
                    if (isPreview) {
                      console.warn(`⚠️ Skip slide (404): ${slide.slug} -> ${slide.image}`);
                    }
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
