// src/pages/Index.tsx
import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Footer } from "@/components/Footer";
import { CTASection } from "@/components/CTASection";
import { ServiceCard } from "@/components/ServiceCard";
import { Testimonial } from "@/components/Testimonial";
import {
  getServices,
  getTestimonials,
  type Service,
  type Testimonial as TestimonialType,
} from "@/lib/db";
import { config } from "@/config";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { applyTheme } from "@/lib/applyTheme";
import { useContent } from "@/hooks/useContent";
import PartnerLogo from "@/components/PartnerLogo";
import PartnerPromoBanner from "@/components/PartnerPromoBanner";
import { loadPromos, type PromoRow } from "@/integrations/supabase/promos";

// 🧰 Vårt nya "verktygsställ" som staplar knapparna nere till höger
import FloatingTools from "@/components/FloatingTools";
import { CategoryGrid } from "@/components/CategoryGrid";

// ✅ API måste sluta med /api/content
const API = "https://express-js-on-vercel-lovat-nine.vercel.app/api/content";

// 🔧 Lokala presets (Microsoft = default)
const MICROSOFT_PRESET = {
  background: "#f5f6f8",
  foreground: "#1a1a1a",
  border: "#e5e7eb",
  input: "#e5e7eb",
  ring: "#94a3b8",
  primary: "#0078d4",
  secondary: "#f1f3f6",
  muted: "#eef1f5",
  accent: "#106ebe",
  card: "#ffffff",
  popover: "#ffffff",
  radius: "16px",
} as const;

const Index = () => {
  const [searchParams] = useSearchParams();
  const hostname = typeof window !== "undefined" ? window.location.hostname : "";
  const queryDomain = (searchParams.get("domain") || "").trim().toLowerCase();
  const isPreviewHost = /(?:lovable|tenantflow|launchpad)/i.test(hostname);
  const [showDebug, setShowDebug] = useState(false);

  const DOMAIN = useMemo(() => {
    try {
      const persisted = (localStorage.getItem("selectedDomain") || "").trim().toLowerCase();
      if (queryDomain) return queryDomain;
      if (isPreviewHost && persisted) return persisted;
      if (isPreviewHost) return "secure-texas.local";
    } catch {}
    return hostname || "secure-default.local";
  }, [queryDomain, isPreviewHost, hostname]);

  const PROMO_DOMAIN = isPreviewHost ? "secure-texas.local" : DOMAIN;

  // Persist the selected domain from query so reloads in preview keep working
  useEffect(() => {
    if (queryDomain) {
      try {
        localStorage.setItem("selectedDomain", queryDomain);
      } catch {}
    }
  }, [queryDomain]);

  const [services, setServices] = useState<Service[]>([]);
  const [testimonials, setTestimonials] = useState<TestimonialType[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [promos, setPromos] = useState<PromoRow[]>([]);
  const [promosLoading, setPromosLoading] = useState(true);
  const [promosError, setPromosError] = useState<string | null>(null);

  // 📍 Log resolved domain
  console.log("🌐 Resolved domain:", DOMAIN);


  // 🎯 Hämta promos via RPC (kopplad till domänen)
  useEffect(() => {
    let active = true;
    setPromosLoading(true);
    (async () => {
      try {
        const res = await loadPromos(PROMO_DOMAIN, "home");
        if (!active) return;
        setPromos(res);
        setPromosError(null);
        setPromosLoading(false);
        console.log("🎯 Promos loaded for domain:", PROMO_DOMAIN, res);
      } catch (e: any) {
        if (!active) return;
        setPromos([]);
        setPromosError(e?.message ?? "error");
        setPromosLoading(false);
        console.warn("⚠️ Failed to load promos for:", PROMO_DOMAIN, e);
      }
    })();
    return () => {
      active = false;
    };
  }, [PROMO_DOMAIN]);

  // Hämta innehåll från ditt API
  const {
    data,
    loading: contentLoading,
    error: contentError,
    url: requestUrl, // från hooken, för debuglänken
  } = useContent(API, DOMAIN);

  // ── Plocka sektioner & tema från API ─────────────────────────────────────
  const settingsFromDb = data?.content?.settings ?? null;
  const themeSlug: string = settingsFromDb?.themeSlug ?? "graphite";

  // 🎨 Extrahera tema från API med bättre logik (prioritera light mode)
  const themeFromDb = (() => {
    const apiTheme = data?.content?.theme;
    if (!apiTheme || typeof apiTheme !== "object") return null;

    let rawTheme: any = null;

    // 1️⃣ Försök hitta specifikt tema baserat på themeSlug
    if (themeSlug && (apiTheme as any)[themeSlug]) {
      rawTheme = (apiTheme as any)[themeSlug];
    }
    // 2️⃣ Försök använda default-tema
    else if ((apiTheme as any).default) {
      rawTheme = (apiTheme as any).default;
    }
    // 3️⃣ Annars använd apiTheme själv
    else {
      rawTheme = apiTheme;
    }

    // 🌓 Filtrera bort dark mode om det finns, prioritera light mode
    if (rawTheme?.mode === 'dark') {
      console.log("⚠️ Theme has mode='dark', looking for light alternative...");
      // Leta efter ett light-tema bland alla tillgängliga teman
      const allThemes = Object.entries(apiTheme);
      const lightTheme = allThemes.find(([key, theme]: [string, any]) => 
        theme?.mode === 'light' || theme?.colors?.mode === 'light'
      );
      
      if (lightTheme) {
        console.log("✅ Found light theme:", lightTheme[0]);
        rawTheme = lightTheme[1];
      } else {
        console.log("⚠️ No light theme found, will use fallback Microsoft theme");
        return null; // Trigger fallback
      }
    }

    // 🔑 VIKTIGT: Om temat har en .colors property, använd den istället
    if (rawTheme?.colors && typeof rawTheme.colors === "object") {
      console.log("✅ Using theme.colors from API for domain:", DOMAIN);
      return rawTheme.colors;
    }

    // 4️⃣ Om rawTheme själv är ett färgobjekt (har background/primary etc)
    if (rawTheme?.background || rawTheme?.primary) {
      console.log("✅ Using theme object directly from API for domain:", DOMAIN);
      return rawTheme;
    }

    return null;
  })();

  const headerFromDb = data?.content?.header ?? null;

  const heroFromDb =
    data?.content?.pages?.home?.find?.((b: any) => b?.kind === "hero")?.data ??
    data?.content?.hero?.home ??
    data?.content?.page?.home ??
    null;

  const ctaFromDb = data?.content?.cta?.default ?? null;
  const footerFromDb = data?.content?.footer?.default ?? null;

  // Apply theme: respect local override if present; else use API or fallback
  useEffect(() => {
    try {
      const raw = localStorage.getItem("themeOverride");
      if (raw) {
        const data = JSON.parse(raw);
        applyTheme({ ...data, radius: "16px" });
        return;
      }
    } catch {}
    if (themeFromDb) {
      console.log("🎨 Applying theme from API:", themeFromDb);
      applyTheme({ ...themeFromDb, radius: "16px" });
    } else {
      console.log("🎨 Applying fallback Microsoft theme");
      applyTheme(MICROSOFT_PRESET);
    }
  }, [themeFromDb]);

  // Lokala fallback-data (mockar)
  useEffect(() => {
    const loadData = async () => {
      const [servicesData, testimonialsData] = await Promise.all([
        getServices(config.tenantId),
        getTestimonials(config.tenantId),
      ]);
      setServices(servicesData.slice(0, 6));
      setTestimonials(testimonialsData);
      setIsLoading(false);
    };
    loadData();
  }, []);

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground transition-colors duration-500">
      <Header
        nav={headerFromDb?.nav?.map?.((n: any) => ({ to: n.href, label: n.label }))}
        cta={
          headerFromDb?.cta
            ? { href: headerFromDb.cta.href, label: headerFromDb.cta.label }
            : undefined
        }
        logoUrl={headerFromDb?.logoUrl}
        tenantName={data ? (headerFromDb?.brandName || settingsFromDb?.brandName || (DOMAIN === 'secure-texas.local' ? config.tenantName : undefined)) : undefined}
      />

      {/* Debug-rad (kan tas bort senare) */}
      <div className="relative">
        <button
          onClick={() => setShowDebug(!showDebug)}
          className="absolute top-0 right-4 z-10 px-3 py-1 text-xs bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-b-md transition-colors"
          aria-label="Toggle debug info"
        >
          {showDebug ? "Hide" : "Debug"} ℹ️
        </button>
        
        {showDebug && (
          <div className={`border-b py-2 ${contentError ? 'bg-red-50 text-red-900 border-red-200' : 'bg-emerald-50 text-emerald-900 border-emerald-200'} animate-fade-in`}>
            <div className="container text-sm flex flex-wrap gap-4 items-center">
              <span>
                <strong>Domain:</strong> {DOMAIN}
              </span>
              {requestUrl && (
                <a href={requestUrl} target="_blank" rel="noreferrer" className="underline">
                  Open API request
                </a>
              )}
              {contentLoading && <span>Loading content…</span>}
              {contentError && (
                <span className="text-red-700">
                  ⚠️ Site not found for this domain. Using fallback data.
                </span>
              )}
              {!contentLoading && !contentError && heroFromDb?.title && (
                <span>
                  <strong>Hero:</strong> {heroFromDb.title}
                </span>
              )}
              {!contentLoading && !contentError && (
                <span>
                  <strong>Theme:</strong> {themeSlug}
                </span>
              )}
              <span>
                <strong>Promos:</strong> {promos.length}
              </span>
            </div>
          </div>
        )}
      </div>

      <main className="flex-1">
        {promosLoading ? null : promos.length > 0 ? (
          <PartnerPromoBanner items={promos} />
        ) : (
          <Hero
            title={heroFromDb?.title ?? config.tagline}
            subtitle={
              heroFromDb?.subtitle ??
              "Protect your business with comprehensive managed IT services and cybersecurity."
            }
            image={heroFromDb?.image}
            primaryCta={
              heroFromDb?.ctaPrimary ?? { label: config.ctaText, href: config.ctaUrl }
            }
            secondaryCta={
              heroFromDb?.ctaSecondary ?? { label: "View Our Services", href: "/services" }
            }
            showWatermark={false}
          />
        )}

        {/* Partnerloggor */}
        <section className="border-y border-border bg-background py-12 transition-colors duration-500">
          <div className="container">
            <p className="mb-8 text-center text-sm font-medium uppercase tracking-wider text-muted-foreground">
              Trusted Partners
            </p>
            <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12">
              {config.partnerLogos.map((p) => (
                <PartnerLogo key={p.name} name={p.name} src={p.url} />
              ))}
            </div>
          </div>
        </section>

        {/* Category Grid */}
        <CategoryGrid />

        {/* Tjänster */}
        <section className="py-20 bg-muted/30 transition-colors duration-500">
          <div className="container">
            <div className="mb-12 text-center">
              <h2 className="mb-4 text-3xl font-bold md:text-4xl text-foreground">
                {data?.content?.services?.title ?? "Our MSP Services"}
              </h2>
              <p className="text-lg text-muted-foreground">
                {data?.content?.services?.subtitle ??
                  "Comprehensive solutions to keep your business secure and efficient"}
              </p>
            </div>

            {isLoading ? (
              <div className="text-center text-muted-foreground">Loading services...</div>
            ) : (
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {services.map((service) => (
                  <ServiceCard key={service.id} service={service} />
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Testimonials */}
        <section className="bg-background py-20 transition-colors duration-500">
          <div className="container">
            <div className="mb-12 text-center">
              <h2 className="mb-4 text-3xl font-bold md:text-4xl text-foreground">
                {data?.content?.testimonials?.title ?? "What Our Clients Say"}
              </h2>
              <p className="text-lg text-muted-foreground">
                {data?.content?.testimonials?.subtitle ?? "Don't just take our word for it"}
              </p>
            </div>

            {isLoading ? (
              <div className="text-center text-muted-foreground">Loading testimonials...</div>
            ) : (
              <Carousel className="mx-auto max-w-5xl">
                <CarouselContent>
                  {testimonials.map((testimonial) => (
                    <CarouselItem key={testimonial.id} className="md:basis-1/2 lg:basis-1/3">
                      <Testimonial testimonial={testimonial} />
                    </CarouselItem>
                  ))}
                </CarouselContent>
                <CarouselPrevious />
                <CarouselNext />
              </Carousel>
            )}
          </div>
        </section>

        <CTASection
          title={ctaFromDb?.title}
          text={ctaFromDb?.text}
          buttonText={ctaFromDb?.buttonText}
          buttonHref={ctaFromDb?.buttonHref}
        />
      </main>

      <Footer
        text={footerFromDb?.text}
        quickLinks={footerFromDb?.quickLinks}
        legalLinks={footerFromDb?.legalLinks}
        contact={footerFromDb?.contact}
        social={footerFromDb?.social}
      />

      {/* ➜ Allt staplat nere till höger */}
      <FloatingTools api={API} domain={DOMAIN} />
    </div>
  );
};

export default Index;
