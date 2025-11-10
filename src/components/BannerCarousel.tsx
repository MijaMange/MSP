// src/components/BannerCarousel.tsx
import { useMemo } from 'react';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { useBannerSettings } from '@/hooks/useBannerSettings';

interface BannerCarouselProps {
  siteId?: string;
  siteDomain?: string;
  brandName?: string;
}

// Mappa slug till faktiska filnamn i /public
const BANNER_FILES: Record<string, string> = {
  'stronglink': '/stronglink-banner-medium.png',
  'aws': '/aws-banner-medium.png',
  'hubspot': '/hubspot-banner-medium.png',
  'microsoft-365': '/microsoft-365-banner-medium.png',
  'salesforce': '/salesforce-banner-medium.png',
  'google-cloud': '/google-cloud-banner-medium.png',
  'monday': '/monday-banner-medium.png',
  'mailchimp': '/mailchimp-banner-medium.png',
  'shopify': '/shopify-banner-medium.png',
  'slack': '/slack-banner-medium.png',
  'zoho': '/zoho-banner-medium.png',
  'expensify': '/expensify-banner-medium.png',
  'dropbox': '/dropbox-banner-medium.png',
  'workday': '/workday-banner-medium.png',
  'microsoft-azure': '/microsoft-azure-banner-medium.png',
  'google-workspace': '/google-workspace-banner-medium.png',
  'bamboohr': '/bamboohr-banner-medium.png',
};

export const BannerCarousel = ({ siteId, siteDomain, brandName }: BannerCarouselProps) => {
  const { settings, loading } = useBannerSettings(siteId);

  const banners = useMemo(() => {
    // Stronglink alltid först
    const result = ['stronglink'];

    // Lägg till tillåtna banners från settings
    const allowed = settings.allow.filter(slug => 
      BANNER_FILES[slug] && slug !== 'stronglink'
    );

    // Shuffle om inställt
    if (settings.shuffle && siteDomain) {
      const seed = siteDomain.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
      allowed.sort(() => (seed % 2 === 0 ? 1 : -1));
    }

    // Ta bara limit antal
    result.push(...allowed.slice(0, settings.limit - 1));

    return result;
  }, [settings, siteDomain]);

  const bannerData = useMemo(() => 
    banners.map(slug => ({
      slug,
      src: BANNER_FILES[slug] || BANNER_FILES['stronglink'],
      alt: `${slug.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')} integration for ${brandName || 'your business'}`,
      href: slug === 'stronglink' ? '/products/stronglink' : `/products/${slug}`,
    })),
    [banners, brandName]
  );

  if (loading) {
    return (
      <section className="py-12 bg-muted/30">
        <div className="container">
          <p className="text-center text-muted-foreground">Loading partners...</p>
        </div>
      </section>
    );
  }

  return (
    <section className="py-12 bg-muted/30">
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
            {bannerData.map((banner, index) => (
              <CarouselItem key={`${banner.slug}-${index}`} className="md:basis-1/2 lg:basis-1/3">
                <a
                  href={banner.href}
                  className="block p-4 rounded-lg hover:bg-muted/50 transition-colors"
                >
                  <div className="aspect-[16/9] bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                    <img
                      src={banner.src}
                      alt={banner.alt}
                      className="w-full h-full object-contain p-4"
                      loading="lazy"
                    />
                  </div>
                </a>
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
