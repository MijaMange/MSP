// src/components/BannerCarousel.tsx
import { useEffect, useState, useRef } from 'react';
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
  'aws-banner': 'aws-cloud-solutions',
  'hubspot-banner': 'hubspot-crm',
  'salesforce-banner': 'salesforce',
  'google-cloud-banner': 'google-cloud-platform',
  'shopify-banner': 'shopify',
  'zoho-banner': 'zoho-crm',
  'monday-banner': 'monday',
  'dropbox-banner': 'dropbox-business',
  'microsoft-azure-banner': 'microsoft-azure-security',
  'google-workspace-banner': 'google-workspace',
  'microsoft-365-banner': 'microsoft-365',
  'slack-banner': 'slack',
  'expensify-banner': 'expensify',
  'bamboohr-banner': 'bamboohr',
  'workday-banner': 'workday',
  'mailchimp-banner': 'mailchimp'
};

// Map product slug to banner base path (without size suffix)
const SLUG_TO_BASE: Record<string, string> = {
  'stronglink-email-security': '/stronglink-banner',
  'aws-cloud-solutions': '/aws-banner',
  'hubspot-crm': '/hubspot-banner',
  'salesforce': '/salesforce-banner',
  'google-cloud-platform': '/google-cloud-banner',
  'shopify': '/shopify-banner',
  'zoho-crm': '/zoho-banner',
  'monday': '/monday-banner',
  'dropbox-business': '/dropbox-banner',
  'microsoft-azure-security': '/microsoft-azure-banner',
  'google-workspace': '/google-workspace-banner',
  'microsoft-365': '/microsoft-365-banner',
  'slack': '/slack-banner',
  'expensify': '/expensify-banner',
  'bamboohr': '/bamboohr-banner',
  'workday': '/workday-banner',
  'mailchimp': '/mailchimp-banner',
};

// Extract base filename without size suffix
function getBaseBannerName(filename: string): string {
  const withSuffix = filename.match(/\/([^/]+?)-(?:mobil|ipad|large|small|medium)\.png$/);
  if (withSuffix) return withSuffix[1];
  const withoutSuffix = filename.match(/\/([^/]+)\.png$/);
  return withoutSuffix ? withoutSuffix[1] : '';
}

interface PromoSlide {
  slug: string;
  image: string;
  href?: string;
  weight: number | null;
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
  const [loadedVariant, setLoadedVariant] = useState<Record<string, 'small' | 'medium' | 'large'>>({});
  const [variantIndex, setVariantIndex] = useState<Record<string, number>>({});
  const [viewportWidth, setViewportWidth] = useState<number>(typeof window !== 'undefined' ? window.innerWidth : 0);
  const [imgBuster] = useState<string>(() => `v=${Math.floor(Date.now()/60000)}`);
  const isPreview = typeof window !== 'undefined' && (window.location.hostname.includes('localhost') || window.location.hostname.includes('lovable'));
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [containerWidth, setContainerWidth] = useState<number>(viewportWidth);
  const band: 'small' | 'medium' | 'large' = viewportWidth >= 1024 ? 'large' : viewportWidth >= 768 ? 'medium' : 'small';

  useEffect(() => {
    const onResize = () => setViewportWidth(window.innerWidth);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  // Track the actual carousel container width for accurate image sizing
  useEffect(() => {
    if (!containerRef.current) return;
    const el = containerRef.current;
    const ro = new ResizeObserver((entries) => {
      const cr = entries[0].contentRect;
      setContainerWidth(Math.round(cr.width));
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, [containerRef]);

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

        // Move stronglink to first position
        const stronglinkIndex = sorted.findIndex((e: any) => 
          e.slug.includes('stronglink') || e.data?.image?.includes('stronglink')
        );
        if (stronglinkIndex > 0) {
          const [stronglink] = sorted.splice(stronglinkIndex, 1);
          sorted.unshift(stronglink);
        }

        const mapped: PromoSlide[] = sorted.map((entry: any) => {
          const data = entry.data as any;
          const imageRaw = (data?.image ?? '').toString();
          const normalized = imageRaw.startsWith('http')
            ? imageRaw
            : imageRaw.startsWith('/')
            ? imageRaw
            : `/${imageRaw}`;
          
          let href = '';
          // Robust mapping: detect known banner keys anywhere in the path first
          let mappedSlug = '';
          for (const key of Object.keys(BANNER_TO_SLUG)) {
            if (normalized.includes(key)) {
              mappedSlug = BANNER_TO_SLUG[key];
              break;
            }
          }
          // Fallback to base-name extraction
          if (!mappedSlug) {
            const baseName = getBaseBannerName(normalized);
            if (baseName && BANNER_TO_SLUG[baseName]) {
              mappedSlug = BANNER_TO_SLUG[baseName];
            }
          }
          href = mappedSlug ? `/product/${mappedSlug}` : (data?.href || '');

          // Force kända banners att använda våra lokala varianter (-small/-medium/-large)
          const imageForKnown = mappedSlug && SLUG_TO_BASE[mappedSlug]
            ? `${SLUG_TO_BASE[mappedSlug]}-medium.png`
            : normalized;

          return { slug: entry.slug, image: imageForKnown, href, weight: entry.weight ?? null };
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
          'aws': 'aws-cloud-solutions',
          'azure': 'microsoft-azure-security', 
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

        setSlides(filtered);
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
    return (
      <section className="w-full bg-background py-4">
        <div className="w-[95vw] sm:w-[90vw] md:w-[86vw] lg:w-[82vw] mx-auto h-[200px] md:h-[300px] lg:h-[400px] rounded-2xl bg-muted/30 animate-pulse" />
      </section>
    );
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
    <section className="w-full bg-background py-4">
      <div className="w-[95vw] sm:w-[90vw] md:w-[86vw] lg:w-[82vw] mx-auto">
        <Carousel
          opts={{
            align: 'center',
            loop: true,
          }}
          setApi={setApi}
          plugins={[
            Autoplay({
              delay: 6000,
              stopOnInteraction: false,
            }),
          ]}
          className="w-full animate-fade-in"
        >
        <CarouselContent>
          {effectiveSlides.filter(s => !invalidSlugs.has(s.slug)).map((slide) => (
            <CarouselItem key={slide.slug} className="basis-full">
                <div 
                  ref={containerRef}
                  className="relative w-full cursor-pointer overflow-hidden group"
                  onClick={() => slide.href && navigate(slide.href)}
              >
                {isPreview && (
                  <div className="hidden absolute left-2 top-2 z-10 rounded px-2 py-1 text-xs bg-background/80 text-foreground">
                    {(() => {
                      const v = loadedVariant[slide.slug];
                      const label = v === 'large' ? 'large' : v === 'medium' ? 'ipad' : v === 'small' ? 'mobil' : 'loading';
                      return `${label} • vw:${viewportWidth}px • cw:${containerWidth}px`;
                    })()}
                  </div>
                )}
                {(() => {
                  const base = slide.image
                    .replace(/-(?:mobil|ipad|large|small|medium)\.png$/, '')
                    .replace(/\.png$/, '');
                  const addCache = (p: string) => (imgBuster ? `${p}?${imgBuster}` : p);

                  const small = addCache(`${base}-small.png`);
                  const medium = addCache(`${base}-medium.png`);
                  const large = addCache(`${base}-large.png`);
                  const fallback = addCache(slide.image.replace(/^\/?/, '/'));

                  return (
                    <picture>
                      <source media="(min-width: 1024px)" srcSet={large} />
                      <source media="(min-width: 768px)" srcSet={medium} />
                      <img
                        key={`${slide.slug}`}
                        src={small}
                        alt={`Partner banner: ${slide.slug}`}
                        className="block w-full h-auto transform scale-[1.02] md:scale-[1.03] transition-transform duration-500 group-hover:scale-105"
                        loading="lazy"
                        onLoad={(e) => {
                          const url = (e.currentTarget as HTMLImageElement).currentSrc || (e.currentTarget as HTMLImageElement).src;
                          let variant: 'small' | 'medium' | 'large' = 'small';
                          if (url.includes('-large')) variant = 'large';
                          else if (url.includes('-medium') || url.includes('-ipad')) variant = 'medium';
                          else if (url.includes('-small') || url.includes('-mobil')) variant = 'small';
                          setLoadedVariant(prev => ({ ...prev, [slide.slug]: variant }));
                          if (isPreview) console.log(`🧩 Banner loaded (picture): ${slide.slug} -> ${variant} (${url})`);
                        }}
                        onError={(e) => {
                          const img = e.currentTarget as HTMLImageElement;
                          if (img.src !== fallback) {
                            img.src = fallback;
                            return;
                          }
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
