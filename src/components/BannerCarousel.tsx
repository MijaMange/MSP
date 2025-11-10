// src/components/BannerCarousel.tsx
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { useSiteSettings } from '@/hooks/useSiteSettings';
import { Button } from '@/components/ui/button';
import { useMemo } from 'react';
import { selectPartnerBanners, generateAltText, type PartnerBanner } from '@/lib/partnerBanners';
import { getEntry } from '@/lib/site';
import { useState, useEffect } from 'react';

interface BannerCarouselProps {
  siteId?: string;
  siteDomain?: string;
  brandName?: string;
}

export const BannerCarousel = ({ siteId, brandName }: BannerCarouselProps) => {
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
    return (
      <section className="py-12 bg-muted/30">
        <div className="container">
          <p className="text-center text-muted-foreground">Loading partners...</p>
        </div>
      </section>
    );
  }

  // Don't show if no site
  if (!siteId || displayBanners.length === 0) {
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
            {displayBanners.map((banner, index) => (
              <CarouselItem key={`banner-${index}`} className="md:basis-1/2 lg:basis-1/3">
                <div className="p-4 rounded-lg bg-card border hover:shadow-md transition-shadow">
                  <div className="aspect-[16/9] bg-white dark:bg-muted rounded-lg overflow-hidden mb-4">
                    <img
                      src={`/${banner.filename}`}
                      alt={generateAltText(banner, brandName, 'enterprise IT solutions')}
                      className="w-full h-full object-contain p-4"
                      loading="lazy"
                    />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{banner.company}</h3>
                  <p className="text-sm text-muted-foreground mb-4">{banner.alt}</p>
                  <Button asChild variant="outline" size="sm" className="w-full">
                    <a href="/products">Explore Solutions</a>
                  </Button>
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
