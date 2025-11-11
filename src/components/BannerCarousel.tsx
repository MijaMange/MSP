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
          
          let href = (data?.href || '').toString();
          const baseName = getBaseBannerName(normalized);

          // Normalize href to canonical product slug so filtering matches existing products
          const aliasMap: Record<string, string> = {
            aws: 'amazon-web-services',
            azure: 'microsoft-azure',
            dropbox: 'dropbox-business',
            stronglink: 'stronglink-email-security',
          };

          const hrefMatch = href.match(/^\/?product\/(.+)$/i);
          let slugFromHref = hrefMatch ? hrefMatch[1] : '';

          if (!slugFromHref && baseName && BANNER_TO_SLUG[baseName]) {
            slugFromHref = BANNER_TO_SLUG[baseName];
          }

          if (slugFromHref && aliasMap[slugFromHref]) {
            slugFromHref = aliasMap[slugFromHref];
          }

          href = slugFromHref ? `/product/${slugFromHref}` : href;
          
          return { slug: entry.slug, image: normalized, href, weight: entry.weight ?? null };
        });

        // Fetch product slugs for this site and filter slides to only those with matching products
        const { data: products, error: prodErr } = await supabase
          .from('products' as any)
          .select('slug')
          .eq('site_id', siteId);
        if (prodErr) {
          console.warn('⚠️ Failed to load products for banner filtering:', prodErr.message);
        }
        const allowed = new Set((products || []).map((p: any) => String(p.slug)));

        const filtered = mapped.filter((s) => {
          if (!s.href) return false;
          const m = s.href.match(/^\/?product\/(.+)$/i);
          const target = m ? m[1] : '';
          return target && allowed.has(target);
        });

        // Debug log only in preview
        const isPreview = window.location.hostname.includes('localhost') 
          || window.location.hostname.includes('lovable');
        if (isPreview) {
          console.log('🎞️ Promo entries fetched:', entries.length);
          console.table(mapped.map(m => ({ slug: m.slug, image: m.image, weight: m.weight, href: m.href })));
          console.log('✅ Allowed product slugs:', [...allowed]);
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

  if (loading || slides.length === 0 || slides.every(s => invalidSlugs.has(s.slug))) {
    return null;
  }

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
          {slides.filter(s => !invalidSlugs.has(s.slug)).map((slide) => (
            <CarouselItem key={slide.slug} className="basis-full">
              <div 
                className="relative w-full overflow-hidden cursor-pointer"
                onClick={() => slide.href && navigate(slide.href)}
              >
                <img
                  srcSet={`${slide.image.replace('-medium', '-small')} 640w, ${slide.image} 1024w, ${slide.image.replace('-medium', '-large')} 1920w`}
                  sizes="(max-width: 640px) 95vw, (max-width: 1024px) 90vw, 82vw"
                  src={slide.image}
                  alt="Partner banner"
                  className="block w-full h-auto"
                  loading="lazy"
                  onError={(e) => {
                    e.currentTarget.src = slide.image;
                    setInvalidSlugs(prev => new Set(prev).add(slide.slug));
                    api?.scrollNext();
                    const isPreview = window.location.hostname.includes('localhost') || window.location.hostname.includes('lovable');
                    if (isPreview) console.warn(`⚠️ Skip slide (404): ${slide.slug} -> ${slide.image}`);
                  }}
                />
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>
      </div>
    </section>
  );
}
