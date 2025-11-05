// src/components/PartnerPromoBanner.tsx
import { useEffect, useState, useRef } from "react";
import Autoplay from "embla-carousel-autoplay";
import awsLogo from "@/assets/aws-logo.png";
import hubspotLogo from "@/assets/hubspot-logo.png";
import stronglinkLogo from "@/assets/stronglink-logo.png";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel";
import type { PromoRow } from "@/integrations/supabase/promos";

export type PartnerPromoBannerProps = {
  items: PromoRow[];
};

// A focused, full-width promo carousel that replaces the Hero when data exists
export default function PartnerPromoBanner({ items }: PartnerPromoBannerProps) {
  const [api, setApi] = useState<CarouselApi | null>(null);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const count = items?.length ?? 0;

  const autoplayPlugin = useRef(
    Autoplay({ 
      delay: 6000, 
      stopOnInteraction: true,
      stopOnMouseEnter: true,
      playOnInit: true
    })
  );

  useEffect(() => {
    if (!api) return;
    const onSelect = () => setSelectedIndex(api.selectedScrollSnap());
    onSelect();
    api.on("select", onSelect);
    api.on("reInit", onSelect);
    return () => {
      api.off("select", onSelect);
    };
  }, [api]);

  if (!items || items.length === 0) return null;

  return (
    <section 
      role="region" 
      aria-roledescription="carousel"
      aria-label="Partner Promotions"
      className="relative w-full bg-gradient-to-br from-primary/5 via-background to-accent/5 py-16 md:py-20 lg:py-24"
    >
      <div className="container max-w-[1200px] mx-auto px-4">
        <Carousel
          opts={{ 
            align: "center", 
            loop: true, 
            skipSnaps: false,
            duration: 25
          }}
          plugins={[autoplayPlugin.current]}
          className="relative w-full"
          setApi={setApi}
          onMouseEnter={() => autoplayPlugin.current.stop()}
          onMouseLeave={() => autoplayPlugin.current.play()}
        >
          <CarouselContent className="-ml-4">
            {items.map((p, index) => (
              <CarouselItem 
                key={p.id} 
                className="pl-4 basis-full"
                role="group"
                aria-roledescription="slide"
                aria-label={`${index + 1} of ${count}`}
              >
                <article className="relative overflow-hidden rounded-3xl bg-card border border-border/50 shadow-2xl transition-all duration-500 ease-out hover:shadow-primary/10 hover:border-primary/20 min-h-[480px] lg:min-h-[520px]">
                  <div className="flex flex-col lg:flex-row items-stretch gap-0 h-full">
                    {/* Left copy */}
                    <div className="flex-1 flex flex-col justify-center p-8 md:p-10 lg:p-14 xl:p-16 space-y-6 lg:space-y-7">
                      {p.data?.highlight && (
                        <span className="inline-block w-fit px-5 py-2 text-sm font-semibold bg-primary/10 text-primary rounded-full border border-primary/20 animate-fade-in">
                          {p.data.highlight}
                        </span>
                      )}
                      <h2 className="text-4xl md:text-5xl lg:text-[3rem] font-bold text-foreground leading-[1.15] tracking-tight animate-fade-in">
                        {p.data?.title ?? p.slug}
                      </h2>
                      {p.data?.body && (
                        <p className="text-base md:text-lg lg:text-xl text-muted-foreground max-w-xl leading-relaxed animate-fade-in">
                          {p.data.body}
                        </p>
                      )}
                      {Array.isArray(p.data?.bullets) && p.data!.bullets.length > 0 && (
                        <ul className="grid gap-3 sm:gap-4 animate-fade-in">
                          {p.data!.bullets.slice(0, 4).map((bullet: string, i: number) => (
                            <li key={i} className="flex items-start gap-3 text-foreground group">
                              <span className="flex-shrink-0 w-6 h-6 mt-0.5 rounded-full bg-primary/15 text-primary flex items-center justify-center text-sm font-bold transition-transform group-hover:scale-110">
                                ✓
                              </span>
                              <span className="text-sm md:text-base lg:text-lg leading-relaxed">{bullet}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                      {p.data?.cta && (
                        <div className="pt-2 animate-fade-in">
                          <a
                            href={p.data.cta.href}
                            className="inline-flex items-center justify-center px-8 py-3.5 bg-primary text-primary-foreground rounded-xl font-semibold text-base hover:bg-primary/90 transition-all duration-300 hover:scale-[1.03] hover:shadow-lg hover:shadow-primary/25 active:scale-[0.98]"
                            aria-label={p.data.cta.label}
                          >
                            {p.data.cta.label}
                          </a>
                        </div>
                      )}
                    </div>

                    {/* Right logo card */}
                    {p.data?.imageUrl && (
                      <div className="flex-shrink-0 w-full lg:w-[380px] xl:w-[420px] flex items-center justify-center p-8 lg:p-12">
                        <div className="w-full h-full min-h-[240px] lg:min-h-[320px] flex items-center justify-center p-8 lg:p-10 bg-white dark:bg-white rounded-2xl shadow-lg">
                          <img
                            src={
                              p.data.imageUrl.includes("aws-logo") ? awsLogo :
                              p.data.imageUrl.includes("hubspot-logo") ? hubspotLogo :
                              p.data.imageUrl.includes("stronglink-logo") ? stronglinkLogo :
                              p.data.imageUrl
                            }
                            alt={`${p.data?.highlight || p.slug} logo`}
                            className="w-full h-auto max-h-[180px] lg:max-h-[220px] object-contain drop-shadow-sm"
                            loading="lazy"
                            decoding="async"
                          />
                        </div>
                      </div>
                    )}
                  </div>
                </article>
              </CarouselItem>
            ))}
          </CarouselContent>
          
          <CarouselPrevious 
            className="left-4 lg:left-6 w-12 h-12 rounded-full bg-background/95 backdrop-blur-sm border-2 border-border/50 shadow-lg hover:bg-background hover:border-primary/50 hover:scale-110 transition-all duration-300"
            aria-label="Previous promotion"
          />
          <CarouselNext 
            className="right-4 lg:right-6 w-12 h-12 rounded-full bg-background/95 backdrop-blur-sm border-2 border-border/50 shadow-lg hover:bg-background hover:border-primary/50 hover:scale-110 transition-all duration-300"
            aria-label="Next promotion"
          />
        </Carousel>

        {/* Pill Dots */}
        {count > 1 && (
          <div 
            className="mt-8 flex items-center justify-center gap-2"
            role="tablist"
            aria-label="Carousel navigation"
          >
            {items.map((_, i) => (
              <button
                key={i}
                role="tab"
                aria-selected={selectedIndex === i}
                aria-label={`Go to promotion ${i + 1}`}
                className={`transition-all duration-300 rounded-full ${
                  selectedIndex === i 
                    ? "w-8 h-3 bg-primary shadow-md shadow-primary/30" 
                    : "w-3 h-3 bg-muted-foreground/40 hover:bg-muted-foreground/60 hover:scale-110"
                }`}
                onClick={() => api?.scrollTo(i)}
              />
            ))}
          </div>
        )}
        
        <div className="sr-only" aria-live="polite" aria-atomic="true">
          Showing promotion {selectedIndex + 1} of {count}
        </div>
      </div>
    </section>
  );
}
