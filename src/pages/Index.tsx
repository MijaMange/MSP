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
import { loadPromos, type PromoRow } from "@/integrations/supabase/promos";

// 🧰 Vårt nya "verktygsställ" som staplar knapparna nere till höger
import FloatingTools from "@/components/FloatingTools";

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
  const [promosError, setPromosError] = useState<string | null>(null);

  // 📍 Log resolved domain
  console.log("🌐 Resolved domain:", DOMAIN);

  // 🧹 Rensa lokal themeOverride när domänen byts
  useEffect(() => {
    try {
      localStorage.removeItem("themeOverride");
      console.log("🧹 Cleared theme override for domain:", DOMAIN);
    } catch {
      // ignore
    }
  }, [DOMAIN]);

  // 🎯 Hämta promos via RPC (kopplad till domänen)
  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const res = await loadPromos(PROMO_DOMAIN, "home");
        if (!active) return;
        setPromos(res);
        setPromosError(null);
        console.log("🎯 Promos loaded for domain:", PROMO_DOMAIN, res);
      } catch (e: any) {
        if (!active) return;
        setPromos([]);
        setPromosError(e?.message ?? "error");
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

  // ── Applicera theme: API först, fallback till Microsoft ──────────────────
  useEffect(() => {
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
        tenantName={headerFromDb?.brandName}
      />

      {/* Debug-rad (kan tas bort senare) */}
      <div className={`border-b py-2 ${contentError ? 'bg-red-50 text-red-900 border-red-200' : 'bg-emerald-50 text-emerald-900 border-emerald-200'}`}>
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
        </div>
      </div>

      <main className="flex-1">
        {promos.length > 0 ? (
          <section aria-label="Promotions" className="relative w-full bg-gradient-to-br from-primary/5 to-accent/5 py-20 md:py-28">
            <div className="container max-w-7xl">
              <Carousel 
                opts={{
                  align: "start",
                  loop: true,
                }}
                className="w-full"
              >
                <CarouselContent>
                  {promos.map((p) => (
                    <CarouselItem key={p.id}>
                      <div className="relative overflow-hidden rounded-2xl bg-card border border-border shadow-xl">
                        <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12 p-8 md:p-12 lg:p-16">
                          {/* Left: Content */}
                          <div className="flex-1 space-y-6">
                            {p.data?.highlight && (
                              <span className="inline-block px-4 py-2 text-sm font-semibold bg-accent text-accent-foreground rounded-full">
                                {p.data.highlight}
                              </span>
                            )}
                            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground leading-tight">
                              {p.data?.title ?? p.slug}
                            </h1>
                            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl">
                              {p.data?.body}
                            </p>
                            {p.data?.bullets && (
                              <ul className="flex flex-col gap-3">
                                {p.data.bullets.map((bullet: string, i: number) => (
                                  <li key={i} className="flex items-center gap-3 text-base md:text-lg text-foreground">
                                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-accent/20 text-accent flex items-center justify-center font-bold">✓</span>
                                    <span>{bullet}</span>
                                  </li>
                                ))}
                              </ul>
                            )}
                            {p.data?.cta && (
                              <div className="pt-4">
                                <a
                                  href={p.data.cta.href}
                                  className="inline-flex items-center justify-center px-8 py-4 bg-primary text-primary-foreground rounded-xl font-semibold text-lg hover:bg-primary/90 transition-all hover:scale-105 shadow-lg"
                                >
                                  {p.data.cta.label}
                                </a>
                              </div>
                            )}
                          </div>
                          {/* Right: Partner Logo */}
                          {p.data?.imageUrl && (
                            <div className="flex-shrink-0 w-full md:w-80 lg:w-96 flex items-center justify-center p-8 bg-background/50 rounded-xl">
                              <img 
                                src={p.data.imageUrl} 
                                alt={p.data?.highlight || p.slug} 
                                className="w-full h-auto max-h-48 object-contain"
                              />
                            </div>
                          )}
                        </div>
                      </div>
                    </CarouselItem>
                  ))}
                </CarouselContent>
                <CarouselPrevious className="left-4 md:left-8" />
                <CarouselNext className="right-4 md:right-8" />
              </Carousel>
            </div>
          </section>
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
          />
        )}

        {/* Partnerloggor */}
        <section className="border-y border-border/40 bg-muted/30 py-12 transition-colors duration-500">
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

        {/* Tjänster */}
        <section className="py-20 bg-background transition-colors duration-500">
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
        <section className="bg-muted/30 py-20 transition-colors duration-500">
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
