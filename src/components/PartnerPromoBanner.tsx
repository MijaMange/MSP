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
      className="relative w-full bg-background py-8 md:py-12"
    >
      <div className="container max-w-[1040px] mx-auto px-4">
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
                <article className="relative overflow-hidden rounded-2xl bg-card transition-all duration-500 ease-out">
                  <div className="flex flex-col lg:flex-row items-stretch gap-0 h-full">
                    {/* Left copy */}
                    <div className="flex-1 flex flex-col justify-center p-6 md:p-8 lg:p-12 space-y-4 lg:space-y-5">
                      {p.data?.highlight && (
                        <span className="inline-block w-fit px-4 py-1.5 text-xs md:text-sm font-medium text-muted-foreground animate-fade-in">
                          {p.data.highlight}
                        </span>
                      )}
                      <h2 className="text-2xl md:text-3xl lg:text-4xl font-semibold text-foreground leading-[1.15] tracking-tight animate-fade-in">
                        {p.data?.title ?? p.slug}
                      </h2>
                      {p.data?.body && (
                        <p className="text-sm md:text-base text-muted-foreground max-w-xl leading-relaxed animate-fade-in">
                          {p.data.body}
                        </p>
                      )}
                      {Array.isArray(p.data?.bullets) && p.data!.bullets.length > 0 && (
                        <ul className="grid gap-2 sm:gap-3 animate-fade-in">
                          {p.data!.bullets.slice(0, 4).map((bullet: string, i: number) => (
                            <li key={i} className="flex items-start gap-3 text-foreground/80">
                              <span className="flex-shrink-0 w-1 h-1 mt-2 rounded-full bg-foreground/40">
                              </span>
                              <span className="text-sm md:text-base leading-relaxed">{bullet}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                      {p.data?.cta && (
                        <div className="pt-2 animate-fade-in">
                          <a
                            href={p.data.cta.href}
                            className="inline-flex items-center justify-center px-6 py-2.5 bg-foreground text-background rounded-full font-medium text-sm hover:bg-foreground/90 transition-all duration-200 active:scale-[0.97]"
                            aria-label={p.data.cta.label}
                          >
                            {p.data.cta.label}
                          </a>
                        </div>
                      )}
                    </div>

                    {/* Right logo card */}
                    {p.data?.imageUrl && (
                      <div className="flex-shrink-0 w-full lg:w-[280px] flex items-center justify-center p-6 lg:p-10">
                        <div className="w-full h-full min-h-[180px] lg:min-h-[220px] flex items-center justify-center">
                          <img
                            src={
                              p.data.imageUrl.includes("aws-logo") ? awsLogo :
                              p.data.imageUrl.includes("hubspot-logo") ? hubspotLogo :
                              p.data.imageUrl.includes("stronglink-logo") ? stronglinkLogo :
                              p.data.imageUrl
                            }
                            alt={`${p.data?.highlight || p.slug} logo`}
                            className="w-full h-auto max-h-[140px] lg:max-h-[160px] object-contain opacity-80"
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
            className="left-2 lg:left-4 w-10 h-10 rounded-full bg-foreground/5 backdrop-blur-sm hover:bg-foreground/10 transition-colors duration-200"
            aria-label="Previous promotion"
          />
          <CarouselNext 
            className="right-2 lg:right-4 w-10 h-10 rounded-full bg-foreground/5 backdrop-blur-sm hover:bg-foreground/10 transition-colors duration-200"
            aria-label="Next promotion"
          />
        </Carousel>

        {/* Pill Dots */}
        {count > 1 && (
          <div 
            className="mt-5 flex items-center justify-center gap-2"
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
                    ? "w-6 h-1.5 bg-foreground/80" 
                    : "w-1.5 h-1.5 bg-foreground/20 hover:bg-foreground/40"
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
