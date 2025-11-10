// src/components/Hero.tsx
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { config } from "@/config";
import { ArrowRight, Shield } from "lucide-react";
import { useImageLuma } from "@/hooks/useImageLuma";
import { useEffect } from "react";
import { useProductBanners } from "@/hooks/useProductBanners";
import { useSiteContent } from "@/lib/site-content";
import type { Product } from "@/hooks/useProducts";

type Cta = { label: string; href: string };

type HeroProps = {
  title?: string;
  subtitle?: string;
  image?: string;
  primaryCta?: Cta;
  secondaryCta?: Cta;
  showWatermark?: boolean;
  dark?: boolean;
  product?: Product | null;
};

export const Hero = ({
  title,
  subtitle,
  image,
  primaryCta,
  secondaryCta,
  showWatermark = true,
  dark = false,
  product,
}: HeroProps) => {
  const WATERMARK_DEBUG = false;
  const { data: siteData } = useSiteContent();
  
  // Get banners for product if provided
  const banners = useProductBanners(product || null, siteData?.site?.domain);
  const heroImage = image || (product && banners[0]) || undefined;

  // Use hero content from Supabase if available
  const heroData = siteData?.content?.hero;
  const heroTitle = title || (heroData && typeof heroData === 'object' && 'headline' in heroData ? String(heroData.headline) : config.tagline);
  const heroSubtitle = subtitle || (heroData && typeof heroData === 'object' && 'sub' in heroData ? String(heroData.sub) : "Protect your business with 24/7 managed cybersecurity, monitoring, and proactive defense against emerging threats.");
  
  const primary = primaryCta || (heroData && typeof heroData === 'object' && 'cta' in heroData && heroData.cta && typeof heroData.cta === 'object' && 'label' in heroData.cta && 'href' in heroData.cta
    ? { label: String(heroData.cta.label), href: String(heroData.cta.href) }
    : { label: config.ctaText, href: config.ctaUrl });
  
  const secondary = secondaryCta || { label: "View Our Services", href: "/services" };

  const luma = useImageLuma(heroImage);
  
  const isDarkBg = heroImage 
    ? (luma !== null ? luma < 0.5 : true)
    : dark;

  useEffect(() => {
    if (heroImage) {
      console.log({ luma, isDarkBg, src: heroImage });
    }
  }, [luma, isDarkBg, heroImage]);

  const watermarkSrc = isDarkBg
    ? "/partners/stronglink-logo-outline.svg"
    : "/partners/stronglink-logo-min-dark.svg";

  return (
    <section
      className={`relative overflow-hidden py-20 md:py-32 ${
        isDarkBg ? "text-white" : "text-slate-900"
      }`}
      style={
        heroImage
          ? {
              backgroundImage: `url(${heroImage})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }
          : !isDarkBg
          ? {
              background: "var(--gradient-hero, linear-gradient(to bottom right, hsl(var(--primary) / 0.05), hsl(var(--accent) / 0.1)))",
            }
          : {
              background: "linear-gradient(to bottom right, hsl(222 20% 8%), hsl(222 20% 12%))",
            }
      }
    >
      {heroImage && (
        <div 
          className="absolute inset-0 z-0"
          style={{
            background: isDarkBg
              ? "linear-gradient(180deg, rgba(0,0,0,0.15), rgba(0,0,0,0.25), rgba(0,0,0,0.35))"
              : "linear-gradient(180deg, rgba(0,0,0,0.35), rgba(0,0,0,0.25), rgba(0,0,0,0.4))",
          }}
        />
      )}

      {!heroImage && (
        <div className="absolute inset-0 -z-10 overflow-hidden">
          <div className="absolute left-1/2 top-0 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-primary/10 blur-3xl opacity-25" />
          <div className="absolute right-[-12%] bottom-[-12%] h-[340px] w-[340px] rounded-full bg-accent/10 blur-3xl opacity-20" />
          <div className="absolute left-[-12%] top-1/2 h-[240px] w-[240px] -translate-y-1/2 rounded-full bg-secondary/20 blur-2xl opacity-20" />
        </div>
      )}

      {showWatermark && (
        <>
          {WATERMARK_DEBUG ? (
            <div
              className="absolute left-1/2 top-[60%] -translate-x-1/2 -translate-y-1/2 z-0 border-2 border-red-500/70 bg-white/20"
              style={{ width: 900, height: 900 }}
            >
              <img
                src={watermarkSrc}
                alt=""
                aria-hidden="true"
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "contain",
                  opacity: 0.35,
                  filter: "none",
                }}
              />
            </div>
          ) : (
            <img
              src={watermarkSrc}
              alt=""
              aria-hidden="true"
              className="
                pointer-events-none select-none
                absolute left-1/2 top-[58%] -translate-x-1/2 -translate-y-1/2
                w-[1600px] md:w-[1900px] lg:w-[2100px]
                z-0
              "
              style={{
                opacity: isDarkBg ? 0.04 : 0.06,
                filter: "blur(1px)",
              }}
            />
          )}
        </>
      )}

      <div className="container relative z-10">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 backdrop-blur-sm px-4 py-2 text-sm font-medium shadow-sm text-white">
            <Shield size={16} />
            Trusted by 500+ Businesses
          </div>

          <h1 
            className="mb-6 text-5xl font-heading font-extrabold tracking-tight sm:text-6xl md:text-7xl lg:text-8xl opacity-0 animate-fade-in text-white drop-shadow-[0_2px_8px_rgba(0,0,0,.6)]"
          >
            {heroTitle}
          </h1>

          <p
            className="mb-8 text-lg md:text-xl font-light opacity-0 animate-fade-in [animation-delay:200ms] text-gray-100 drop-shadow-[0_1px_4px_rgba(0,0,0,.5)]"
          >
            {heroSubtitle}
          </p>

          <div className="flex flex-col gap-4 sm:flex-row sm:justify-center opacity-0 animate-slide-in-right [animation-delay:400ms]">
            <Button
              size="lg"
              asChild
              className="shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 group bg-primary text-primary-foreground"
            >
              <Link to={primary.href}>
                {primary.label}
                <ArrowRight
                  className="ml-2 transition-transform group-hover:translate-x-1"
                  size={20}
                />
              </Link>
            </Button>

            <Button
              size="lg"
              variant="outline"
              asChild
              className="shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 border-white/40 bg-white/5 backdrop-blur-sm text-white hover:bg-white/15"
            >
              <Link to={secondary.href}>{secondary.label}</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};
