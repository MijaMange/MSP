// src/components/BannerCarousel.tsx
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { useSiteSettings } from '@/hooks/useSiteSettings';
import { useMemo, useState, useEffect } from 'react';
import { selectPartnerBanners, type PartnerBanner } from '@/lib/partnerBanners';
import { getEntry } from '@/lib/site';
import Autoplay from 'embla-carousel-autoplay';

interface BannerCarouselProps {
  siteId?: string;
  siteDomain?: string;
  brandName?: string;
}

export const BannerCarousel = ({ siteId }: BannerCarouselProps) => {
  const { settings } = useSiteSettings(siteId);
  const [preferredBanners, setPreferredBanners] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  // Fetch preferred banners from entries (kind='partners')
  useEffect(() => {
    async function fetchPartnerPrefs() {
      if (!siteId) {
        setLoading(false);
        return;
      }

      try {
        const entry = await getEntry(siteId, 'partners', 'default');
        if (entry?.data && typeof entry.data === 'object' && 'banners' in entry.data) {
          const banners = entry.data.banners;
          if (Array.isArray(banners)) {
            setPreferredBanners(banners as string[]);
          }
        }
      } catch (err) {
        console.error('Error fetching partner preferences:', err);
      } finally {
        setLoading(false);
      }
    }

    fetchPartnerPrefs();
  }, [siteId]);

  // Select banners using /public images
  const displayBanners = useMemo(() => {
    if (!siteId) return [];
    
    return selectPartnerBanners(
      siteId,
      preferredBanners.length > 0 ? preferredBanners : undefined,
      {
        limit: settings.carousel?.limit ?? 6,
        shuffle: settings.carousel?.shuffle ?? false,
      }
    );
  }, [siteId, preferredBanners, settings.carousel?.limit, settings.carousel?.shuffle]);

  if (loading) {
    return null;
  }

  // Don't show if no site
  if (!siteId || displayBanners.length === 0) {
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
            {displayBanners.map((banner, index) => (
              <CarouselItem key={`banner-${index}`}>
                <div className="w-full aspect-[21/9] bg-gradient-to-r from-primary/10 to-secondary/10 rounded-lg overflow-hidden flex items-center justify-center">
                  <div className="text-center p-8">
                    <h3 className="text-2xl font-bold text-foreground mb-2">{banner.company}</h3>
                    <p className="text-sm text-muted-foreground">{banner.alt}</p>
                    <p className="text-xs text-muted-foreground mt-4">
                      Image: /{banner.filename}
                    </p>
                  </div>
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
