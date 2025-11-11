// src/components/BannerCarousel.tsx
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getEntries } from '@/lib/site';
import { supabase } from '@/integrations/supabase/client';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from '@/components/ui/carousel';
import Autoplay from 'embla-carousel-autoplay';

// Map banner filenames to product slugs for proper linking
const BANNER_TO_SLUG: Record<string, string> = {
  'stronglink-banner': 'stronglink-email-security',
  'aws-banner': 'amazon-web-services',
  'hubspot-banner': 'hubspot-crm',
  'salesforce-banner': 'salesforce',
  'google-cloud-banner': 'google-cloud-platform',
  'shopify-banner': 'shopify',
  'zoho-banner': 'zoho-crm',
  'monday-banner': 'monday',
  'dropbox-banner': 'dropbox-business',
  'microsoft-azure-banner': 'microsoft-azure',
  'google-workspace-banner': 'google-workspace',
  'microsoft-365-banner': 'microsoft-365',
  'slack-banner': 'slack',
  'expensify-banner': 'expensify',
  'bamboohr-banner': 'bamboohr',
  'workday-banner': 'workday',
  'mailchimp-banner': 'mailchimp'
};

// Extract base filename without size suffix
function getBaseBannerName(filename: string): string {
  const match = filename.match(/\/([^/]+)-(?:small|medium|large)\.png$/);
  return match ? match[1] + '-banner' : '';
}

// Preload to measure intrinsic aspect ratio
async function getImageRatio(url: string): Promise<number | null> {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => {
      resolve(img.naturalHeight ? img.naturalWidth / img.naturalHeight : null);
    };
    img.onerror = () => resolve(null);
    img.src = url;
  });
}

interface PromoSlide {
  slug: string;
  image: string;
  href?: string;
  weight: number | null;
  ratio?: number | null;
}

interface BannerCarouselProps {
  siteId: string;
}

export function BannerCarousel({ siteId }: BannerCarouselProps) {
  const navigate = useNavigate();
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
          
          let href = data?.href || '';
          if (!href) {
            const baseName = getBaseBannerName(normalized);
            if (baseName && BANNER_TO_SLUG[baseName]) {
              href = `/product/${BANNER_TO_SLUG[baseName]}`;
            }
          }
          
          return { slug: entry.slug, image: normalized, href, weight: entry.weight ?? null };
        });

        // Fetch product slugs and match against normalized hrefs
        const { data: products, error: prodErr } = await supabase
          .from('products' as any)
          .select('slug')
          .eq('site_id', siteId);
        if (prodErr) {
          console.warn('⚠️ Failed to load products for banner filtering:', prodErr.message);
        }
        const productSlugs = new Set((products || []).map((p: any) => String(p.slug)));
        
        // Alias mapping för att matcha korta slugs mot riktiga produkt-slugs
        const aliasMap: Record<string, string> = {
          'aws': 'amazon-web-services',
          'azure': 'microsoft-azure', 
          'dropbox': 'dropbox-business',
          'stronglink': 'stronglink-email-security',
        };

        const filtered = mapped.filter((s) => {
          if (!s.href) return false;
          const m = s.href.match(/^\/?product\/(.+)$/i);
          let slug = m ? m[1] : '';
          // Normalisera via alias om den finns
          if (slug && aliasMap[slug]) {
            slug = aliasMap[slug];
          }
          return slug && productSlugs.has(slug);
        });

        // Debug log only in preview
        const isPreview = window.location.hostname.includes('localhost') 
          || window.location.hostname.includes('lovable');
        if (isPreview) {
          console.log('🎞️ Promo entries fetched:', entries.length);
          console.table(mapped.map(m => ({ slug: m.slug, image: m.image, weight: m.weight, href: m.href })));
          console.log('✅ Allowed product slugs:', [...productSlugs]);
          console.log('✅ Slides after product-filter:', filtered.length);
        }

        // Compute intrinsic ratio per slide (based on medium asset)
        const withRatios = await Promise.all(
          filtered.map(async (s) => ({ ...s, ratio: await getImageRatio(s.image) }))
        );

        if (withRatios.length === 0) {
          // Fallback in preview: avoid empty carousel if filtering mismatches
          const allWithRatios = await Promise.all(
            mapped.map(async (s) => ({ ...s, ratio: await getImageRatio(s.image) }))
          );
          setSlides(allWithRatios);
        } else {
          setSlides(withRatios);
        }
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

  if (loading) {
    return null;
  }

  const fallbackSlide: PromoSlide = {
    slug: 'fallback-stronglink',
    image: '/stronglink-banner-medium.png',
    href: '/product/stronglink-email-security',
    weight: 0,
  };

  const effectiveSlides = (slides.length === 0 || slides.every(s => invalidSlugs.has(s.slug)))
    ? [fallbackSlide]
    : slides;

  return (
    <section className="w-full bg-background pt-8 md:pt-12 pb-8 md:pb-12">
      <div className="w-[95vw] sm:w-[90vw] md:w-[86vw] lg:w-[82vw] mx-auto rounded-lg overflow-hidden shadow-[0_8px_30px_rgb(0,0,0,0.12)] bg-muted">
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
          {effectiveSlides.filter(s => !invalidSlugs.has(s.slug)).map((slide) => (
            <CarouselItem key={slide.slug} className="basis-full">
              <div 
                className="relative w-full overflow-hidden cursor-pointer"
                onClick={() => slide.href && navigate(slide.href)}
              >
                {(() => {
                  const ratio = slide.ratio ?? 2.0; // default fallback
                  const small = slide.image.replace('-medium', '-small');
                  const medium = slide.image;
                  const large = slide.image.replace('-medium', '-large');

                  // Ratio-based logic:
                  // - ratio < 1.5: tall/portrait → use small for mobile, medium for tablet+
                  // - ratio > 2.5: very wide/landscape → use large for desktop, medium for smaller
                  // - 1.5 ≤ ratio ≤ 2.5: balanced → use all three variants

                  const isTall = ratio < 1.5;
                  const isVeryWide = ratio > 2.5;

                  const isPreview = window.location.hostname.includes('localhost') || window.location.hostname.includes('lovable');
                  if (isPreview && slide.ratio) {
                    console.log(`📐 ${slide.slug}: ratio=${ratio.toFixed(2)} → ${isTall ? 'TALL' : isVeryWide ? 'WIDE' : 'BALANCED'}`);
                  }

                  if (isTall) {
                    // Tall banners: small on mobile, medium on tablet+
                    return (
                      <picture>
                        <source media="(max-width: 640px)" srcSet={small} />
                        <img
                          src={medium}
                          alt={`Promo banner: ${slide.slug}`}
                          className="block w-full h-auto"
                          loading="lazy"
                          onLoad={(e) => {
                            const isPreview = window.location.hostname.includes('localhost') || window.location.hostname.includes('lovable');
                            if (isPreview) {
                              const img = e.currentTarget as HTMLImageElement;
                              console.log(`🖼️ ${slide.slug} (tall) currentSrc=${img.currentSrc} vw=${window.innerWidth} dpr=${window.devicePixelRatio} ratio=${slide.ratio?.toFixed?.(2) ?? 'n/a'}`);
                            }
                          }}
                          onError={(e) => {
                            if (isPreview) console.warn(`⚠️ Banner 404: ${slide.slug} -> ${e.currentTarget.src}`);
                            setInvalidSlugs(prev => new Set(prev).add(slide.slug));
                            api?.scrollNext();
                          }}
                        />
                      </picture>
                    );
                  }

                  if (isVeryWide) {
                    // Very wide banners: medium on mobile/tablet, large on desktop
                    return (
                      <picture>
                        <source media="(min-width: 1024px)" srcSet={large} />
                        <img
                          src={medium}
                          alt={`Promo banner: ${slide.slug}`}
                          className="block w-full h-auto"
                          loading="lazy"
                          onLoad={(e) => {
                            const isPreview = window.location.hostname.includes('localhost') || window.location.hostname.includes('lovable');
                            if (isPreview) {
                              const img = e.currentTarget as HTMLImageElement;
                              console.log(`🖼️ ${slide.slug} (wide) currentSrc=${img.currentSrc} vw=${window.innerWidth} dpr=${window.devicePixelRatio} ratio=${slide.ratio?.toFixed?.(2) ?? 'n/a'}`);
                            }
                          }}
                          onError={(e) => {
                            if (isPreview) console.warn(`⚠️ Banner 404: ${slide.slug} -> ${e.currentTarget.src}`);
                            setInvalidSlugs(prev => new Set(prev).add(slide.slug));
                            api?.scrollNext();
                          }}
                        />
                      </picture>
                    );
                  }

                  // Balanced banners: use all three variants
                  return (
                    <picture>
                      <source media="(max-width: 640px)" srcSet={small} />
                      <source media="(min-width: 1024px)" srcSet={large} />
                      <img
                        src={medium}
                        alt={`Promo banner: ${slide.slug}`}
                        className="block w-full h-auto"
                        loading="lazy"
                        onLoad={(e) => {
                          const isPreview = window.location.hostname.includes('localhost') || window.location.hostname.includes('lovable');
                          if (isPreview) {
                            const img = e.currentTarget as HTMLImageElement;
                            console.log(`🖼️ ${slide.slug} (balanced) currentSrc=${img.currentSrc} vw=${window.innerWidth} dpr=${window.devicePixelRatio} ratio=${slide.ratio?.toFixed?.(2) ?? 'n/a'}`);
                          }
                        }}
                        onError={(e) => {
                          if (isPreview) console.warn(`⚠️ Banner 404: ${slide.slug} -> ${e.currentTarget.src}`);
                          setInvalidSlugs(prev => new Set(prev).add(slide.slug));
                          api?.scrollNext();
                        }}
                      />
                    </picture>
                  );
                })()}
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>
      </div>
    </section>
  );
}
