// src/components/PartnerPromoBanner.tsx
import { useEffect, useState } from "react";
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
    <section aria-label="Promotions" className="relative w-full bg-gradient-to-br from-primary/5 to-accent/5 py-12 md:py-16">
      <div className="container max-w-7xl">
        <Carousel
          opts={{ align: "start", loop: true, skipSnaps: false }}
          className="relative w-full"
          setApi={setApi}
        >
          <CarouselContent>
            {items.map((p) => (
              <CarouselItem key={p.id} className="basis-full">
                <article className="relative overflow-hidden rounded-2xl bg-card border border-border shadow-xl">
                  <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12 p-8 md:p-10 lg:p-12">
                    {/* Left copy */}
                    <div className="flex-1 space-y-5">
                      {p.data?.highlight && (
                        <span className="inline-block px-4 py-1.5 text-sm font-semibold bg-accent text-accent-foreground rounded-full">
                          {p.data.highlight}
                        </span>
                      )}
                      <h1 className="text-3xl md:text-4xl font-bold text-foreground leading-tight">
                        {p.data?.title ?? p.slug}
                      </h1>
                      {p.data?.body && (
                        <p className="text-base md:text-lg text-muted-foreground max-w-2xl">
                          {p.data.body}
                        </p>
                      )}
                      {Array.isArray(p.data?.bullets) && p.data!.bullets.length > 0 && (
                        <ul className="grid gap-2 sm:gap-3">
                          {p.data!.bullets.slice(0, 4).map((bullet: string, i: number) => (
                            <li key={i} className="flex items-center gap-3 text-foreground">
                              <span className="flex-shrink-0 w-6 h-6 rounded-full bg-accent/20 text-accent flex items-center justify-center text-sm font-bold">
                                ✓
                              </span>
                              <span className="text-sm md:text-base">{bullet}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                      {p.data?.cta && (
                        <div className="pt-2">
                          <a
                            href={p.data.cta.href}
                            className="inline-flex items-center justify-center px-6 py-3 bg-primary text-primary-foreground rounded-xl font-semibold hover:bg-primary/90 transition-all hover:scale-[1.02] shadow-md"
                          >
                            {p.data.cta.label}
                          </a>
                        </div>
                      )}
                    </div>

                    {/* Right logo */}
                    {p.data?.imageUrl && (
                      <div className="flex-shrink-0 w-full md:w-72 lg:w-80 flex items-center justify-center p-6 bg-background/50 rounded-xl">
                        <img
                          src={
                            p.data.imageUrl.includes("aws-logo") ? awsLogo :
                            p.data.imageUrl.includes("hubspot-logo") ? hubspotLogo :
                            p.data.imageUrl.includes("stronglink-logo") ? stronglinkLogo :
                            p.data.imageUrl
                          }
                          alt={p.data?.highlight || p.slug}
                          className="w-full h-auto max-h-40 object-contain"
                          loading="lazy"
                          decoding="async"
                        />
                      </div>
                    )}
                  </div>
                </article>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="left-2 md:left-6" />
          <CarouselNext className="right-2 md:right-6" />
        </Carousel>

        {/* Dots */}
        {count > 1 && (
          <div className="mt-4 md:mt-6 flex items-center justify-center gap-2">
            {items.map((_, i) => (
              <button
                key={i}
                aria-label={`Go to slide ${i + 1}`}
                className={`h-2.5 w-2.5 rounded-full transition-colors ${
                  selectedIndex === i ? "bg-primary" : "bg-muted-foreground/30 hover:bg-muted-foreground/60"
                }`}
                onClick={() => api?.scrollTo(i)}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
