// src/components/Hero.tsx
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { config } from "@/config";
import { ArrowRight, Shield } from "lucide-react";
import { useImageLuma } from "@/hooks/useImageLuma";
import { useEffect } from "react";

type Cta = { label: string; href: string };

type HeroProps = {
  title?: string;
  subtitle?: string;
  image?: string;
  primaryCta?: Cta;
  secondaryCta?: Cta;
  showWatermark?: boolean;
  dark?: boolean; // mörk variant av hero-bakgrund
};

export const Hero = ({
  title,
  subtitle,
  image,
  primaryCta,
  secondaryCta,
  showWatermark = true,
  dark = false,
}: HeroProps) => {
  // ===== DEBUG-SWITCH: sätt till true en minut för att bekräfta renderingen
  const WATERMARK_DEBUG = false;

  const heroTitle = title || config.tagline;
  const heroSubtitle =
    subtitle ||
    "Protect your business with 24/7 managed cybersecurity, monitoring, and proactive defense against emerging threats.";
  const primary = primaryCta || { label: config.ctaText, href: config.ctaUrl };
  const secondary = secondaryCta || { label: "View Our Services", href: "/services" };

  // Mät bildljushet
  const luma = useImageLuma(image);
  
  // Bestäm om bakgrunden är mörk:
  // - Om bild finns och luma mätt: använd luma < 0.5
  // - Om bild finns men luma === null (CORS-fel): fallback till true
  // - Om ingen bild: använd dark-prop
  const isDarkBg = image 
    ? (luma !== null ? luma < 0.5 : true)
    : dark;

  useEffect(() => {
    if (image) {
      console.log({ luma, isDarkBg, src: image });
    }
  }, [luma, isDarkBg, image]);

  // Ljus bakgrund => mörk watermark. Mörk bakgrund => ljus outline.
  const watermarkSrc = isDarkBg
    ? "/partners/stronglink-logo-outline.svg"
    : "/partners/stronglink-logo-min-dark.svg";

  return (
    <section
      className={`relative overflow-hidden py-20 md:py-32 ${
        isDarkBg ? "text-white" : "text-slate-900"
      }`}
      style={
        image
          ? {
              backgroundImage: `url(${image})`,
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
      {/* Dynamisk scrim-overlay baserat på bildljushet */}
      {image && (
        <div 
          className="absolute inset-0 z-0"
          style={{
            background: isDarkBg
              ? "linear-gradient(180deg, rgba(255,255,255,0.28), rgba(255,255,255,0.18), rgba(255,255,255,0.36))"
              : "linear-gradient(180deg, rgba(0,0,0,0.45), rgba(0,0,0,0.35), rgba(0,0,0,0.5))",
          }}
        />
      )}

      {/* Nedtonade dekor-blobbar långt bak (endast om ingen bild) */}
      {!image && (
        <div className="absolute inset-0 -z-10 overflow-hidden">
          <div className="absolute left-1/2 top-0 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-primary/10 blur-3xl opacity-25" />
          <div className="absolute right-[-12%] bottom-[-12%] h-[340px] w-[340px] rounded-full bg-accent/10 blur-3xl opacity-20" />
          <div className="absolute left-[-12%] top-1/2 h-[240px] w-[240px] -translate-y-1/2 rounded-full bg-secondary/20 blur-2xl opacity-20" />
        </div>
      )}

      {/* WATERMARK */}
      {showWatermark && (
        <>
          {WATERMARK_DEBUG ? (
            // 🔴 DEBUG-LÄGE: SYNLIG, MED RAM — ändra till true ovan i 1 minut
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
                  opacity: 0.35, // kraftigt så du SER den
                  filter: "none",
                }}
              />
            </div>
          ) : (
            // ✅ PRODUKTIONSLÄGE: subtil & stor (avhuggen justerat snyggt)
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
                // kör inline style för att garantera opacitet genereras
                opacity: isDarkBg ? 0.04 : 0.06, // tunare för mörk, lite mer för ljus
                filter: "blur(1px)",
                // ingen mask/blend: enklast & mest förutsägbart
              }}
            />
          )}
        </>
      )}

      {/* Innehåll */}
      <div className="container relative z-10">
        <div className="mx-auto max-w-3xl text-center">
          <div
            className={`mb-6 inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium shadow-sm ${
              isDarkBg
                ? "border-primary/40 bg-primary/15 text-primary-foreground/90"
                : "border-primary/30 bg-primary/10 text-primary"
            }`}
          >
            <Shield size={16} />
            Trusted by 500+ Businesses
          </div>

          <h1 
            className={`mb-6 text-4xl font-heading font-bold tracking-tight sm:text-5xl md:text-6xl opacity-0 animate-fade-in ${
              isDarkBg ? "drop-shadow-[0_2px_8px_rgba(0,0,0,.5)]" : "drop-shadow-[0_2px_6px_rgba(0,0,0,.35)]"
            }`}
          >
            {heroTitle}
          </h1>

          <p
            className={`mb-8 text-lg md:text-xl font-light opacity-0 animate-fade-in [animation-delay:200ms] ${
              isDarkBg 
                ? "text-gray-100 drop-shadow-[0_1px_4px_rgba(0,0,0,.4)]" 
                : "text-slate-800 drop-shadow-[0_1px_3px_rgba(0,0,0,.25)]"
            }`}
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
              variant={isDarkBg ? "secondary" : "outline"}
              asChild
              className="shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105"
            >
              <Link to={secondary.href}>{secondary.label}</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};
