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
  type CarouselApi,
} from "@/components/ui/carousel";
import type { PromoRow } from "@/integrations/supabase/promos";
import { Particles3D } from "@/components/Particles3D";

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
      className="relative w-full bg-white dark:bg-background pt-12 md:pt-16 pb-3 md:pb-4 overflow-hidden">
      {/* 3D Particles Background */}
      <div className="absolute inset-0 z-[1] opacity-30 pointer-events-none">
        <Particles3D />
      </div>
      
      <div className="container max-w-5xl mx-auto px-4 pb-4 md:pb-6 relative z-[2]">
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
                <article className="relative overflow-hidden rounded-xl bg-white dark:bg-card transition-all duration-500 ease-out max-h-[320px]">
                  <div className="flex flex-col lg:flex-row items-stretch gap-0 h-full">
                    {/* Left copy */}
                    <div className="flex-1 flex flex-col justify-center p-4 md:p-5 lg:p-6 space-y-2.5 lg:space-y-3">
                      <h2 className="text-lg md:text-xl lg:text-2xl font-semibold text-foreground leading-[1.15] tracking-tight animate-fade-in">
                        {(() => {
                          const title = p.data?.title ?? p.slug;
                          const companyName = p.data?.highlight;
                          
                          if (!companyName || !title.includes(companyName)) {
                            return title;
                          }
                          
                          const parts = title.split(companyName);
                          
                          // Determine gradient color based on company
                          const isStrongLink = companyName.toLowerCase().includes('stronglink');
                          const gradientClass = isStrongLink
                            ? "bg-gradient-to-r from-indigo-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent bg-[length:200%_auto] animate-[shimmer_3s_linear_infinite]"
                            : "bg-gradient-to-r from-orange-500 via-blue-900 to-orange-500 bg-clip-text text-transparent bg-[length:200%_auto] animate-[shimmer_3s_linear_infinite]";
                          
                          return (
                            <>
                              {parts[0]}
                              <span className={gradientClass}>
                                {companyName}
                              </span>
                              {parts[1]}
                            </>
                          );
                        })()}
                      </h2>
                      {p.data?.body && (
                        <p className="text-xs md:text-sm text-muted-foreground max-w-xl leading-relaxed animate-fade-in">
                          {p.data.body}
                        </p>
                      )}
                      {Array.isArray(p.data?.bullets) && p.data!.bullets.length > 0 && (
                        <ul className="grid gap-1.5 sm:gap-2 animate-fade-in">
                          {p.data!.bullets.slice(0, 3).map((bullet: string, i: number) => (
                            <li key={i} className="flex items-start gap-2 text-foreground">
                              <span className="flex-shrink-0 w-1 h-1 mt-1.5 rounded-full bg-muted-foreground">
                              </span>
                              <span className="text-xs md:text-sm leading-relaxed">{bullet}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                      {p.data?.cta && (
                        <div className="pt-1 animate-fade-in flex flex-wrap gap-3">
                          <a
                            href={p.data.cta.href}
                            className="inline-flex items-center justify-center px-5 py-2 bg-gradient-to-r from-teal-400 via-cyan-400 to-teal-400 bg-[length:200%_100%] text-gray-900 font-semibold text-xs hover:bg-[position:100%_0] transition-all duration-500 shadow-lg hover:shadow-teal-400/50 active:scale-[0.97]"
                            aria-label={p.data.cta.label}
                          >
                            {p.data.cta.label}
                          </a>
                          <a
                            href="/products"
                            className="inline-flex items-center justify-center px-5 py-2 border-2 border-foreground bg-transparent text-foreground font-semibold text-xs hover:bg-foreground/10 transition-all duration-200 active:scale-[0.97]"
                            aria-label="See Our Products"
                          >
                            See Our Products
                          </a>
                        </div>
                      )}
                    </div>

                    {/* Right logo card */}
                    {p.data?.imageUrl && (
                      <div className="flex-shrink-0 w-full lg:w-[240px] flex items-center justify-center p-4 lg:p-5">
                        <div className="w-full h-full min-h-[140px] lg:min-h-[160px] flex items-center justify-center">
                          <img
                            src={
                              p.data.imageUrl.includes("aws-logo") ? awsLogo :
                              p.data.imageUrl.includes("hubspot-logo") ? hubspotLogo :
                              p.data.imageUrl.includes("stronglink-logo") ? stronglinkLogo :
                              p.data.imageUrl
                            }
                            alt={`${p.data?.highlight || p.slug} logo`}
                            className={`w-full h-auto object-contain opacity-90 ${
                              p.data.imageUrl.includes("aws-logo") || p.data.imageUrl.includes("hubspot-logo")
                                ? "max-h-[140px] lg:max-h-[160px]"
                                : "max-h-[100px] lg:max-h-[120px]"
                            }`}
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
        </Carousel>

        {/* Pill Dots */}
        {count > 1 && (
          <div 
            className="mt-5 flex items-center justify-center gap-1.5 opacity-20"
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
                    ? "w-4 h-1 bg-foreground" 
                    : "w-1 h-1 bg-muted-foreground hover:bg-foreground/60"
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
