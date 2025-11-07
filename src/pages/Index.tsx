// src/pages/Index.tsx
import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import heroSoft3 from "@/assets/hero-soft-3.jpg";
import enterpriseTechCenter from "@/assets/enterprise-tech-center.png";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Footer } from "@/components/Footer";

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
    <div className="flex min-h-screen flex-col bg-background text-foreground transition-colors duration-500 pt-4">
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
          className="absolute top-0 right-4 z-10 px-2 py-0.5 text-[10px] bg-muted/30 hover:bg-muted/50 text-muted-foreground/50 hover:text-muted-foreground rounded-b transition-all opacity-30 hover:opacity-100"
          aria-label="Toggle debug info"
        >
          {showDebug ? "Hide" : "Debug"}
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
          <div className="-mb-px">
            <PartnerPromoBanner items={promos} />
            
            {/* Trusted Partners Section on black background */}
            <section className="pt-2 pb-8 overflow-hidden bg-background">
              <div className="container">
                <p className="mb-8 text-center text-sm font-medium uppercase tracking-wider text-muted-foreground">
                  Trusted Partners
                </p>
              </div>
              <div className="relative overflow-hidden">
                <div className="flex animate-scroll-left">
                  {/* First set of logos */}
                  {config.partnerLogos.map((p) => (
                    <div key={p.name} className="flex-shrink-0 mx-8">
                      <PartnerLogo name={p.name} src={p.url} />
                    </div>
                  ))}
                  {/* Duplicate set for seamless loop */}
                  {config.partnerLogos.map((p) => (
                    <div key={`${p.name}-dup`} className="flex-shrink-0 mx-8">
                      <PartnerLogo name={p.name} src={p.url} />
                    </div>
                  ))}
                </div>
              </div>
            </section>
          </div>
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

        {/* Full-width Image Section - AI Security Agents Style */}
        <section className="w-full relative overflow-hidden bg-gray-950">
          <div className="relative h-[600px] md:h-[700px] lg:h-[800px] w-full overflow-hidden">
            {/* Dark background with image */}
            <div className="absolute inset-0">
              <div className="absolute inset-0 overflow-hidden">
                <img
                  src={heroSoft3}
                  alt="Professional collaboration"
                  className="absolute inset-0 h-full w-full object-cover brightness-[0.3] saturate-50"
                />
              </div>
              
              {/* Dark overlay */}
              <div className="absolute inset-0 bg-black/60" />
            </div>

            {/* Content overlay */}
            <div className="relative z-10 h-full flex items-center justify-center">
              <div className="container max-w-7xl px-6 md:px-12">
                {/* Top centered title */}
                <div className="text-center mb-16 md:mb-20">
                  <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4">
                    Enterprise Solutions
                  </h2>
                  <p className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto">
                    Comprehensive software solutions built to streamline your business operations.
                  </p>
                </div>

                {/* Grid layout for products */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12 items-center">
                  {/* Left product */}
                  <div className="text-left md:text-right lg:text-left space-y-4">
                    <h3 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                      Technology & Infrastructure
                    </h3>
                    <p className="text-gray-300 text-sm md:text-base">
                      Cloud platforms, IT systems, and productivity tools for modern operations.
                    </p>
                    <a
                      href="/products"
                      className="inline-flex items-center justify-center px-6 py-2.5 border-2 border-white/80 bg-transparent text-white font-semibold text-sm hover:bg-white/10 transition-all duration-200"
                    >
                      Learn More →
                    </a>
                  </div>

                  {/* Center - enterprise tech illustration */}
                  <div className="hidden lg:flex items-center justify-center">
                    <div className="relative group">
                      <img 
                        src={enterpriseTechCenter} 
                        alt="Enterprise Technology Infrastructure" 
                        className="w-64 h-64 object-contain transition-all duration-700 group-hover:scale-110 group-hover:rotate-3 animate-[float-slow_20s_ease-in-out_infinite]"
                      />
                      {/* Animated glow effect on hover */}
                      <div className="absolute inset-0 bg-gradient-to-r from-purple-600/20 to-pink-600/20 opacity-0 group-hover:opacity-100 blur-2xl transition-opacity duration-500 -z-10" />
                    </div>
                  </div>

                  {/* Right top product */}
                  <div className="space-y-4">
                    <h3 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                      Security & Compliance
                    </h3>
                    <p className="text-gray-300 text-sm md:text-base">
                      Enterprise-grade security solutions to protect your business from evolving threats.
                    </p>
                    <a
                      href="/products?category=security"
                      className="inline-flex items-center justify-center px-6 py-2.5 border-2 border-white/80 bg-transparent text-white font-semibold text-sm hover:bg-white/10 transition-all duration-200"
                    >
                      Learn More →
                    </a>
                  </div>

                  {/* Bottom left - animated border box */}
                  <div className="hidden lg:block relative h-48">
                    <div className="absolute inset-0 overflow-hidden">
                      <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-purple-500 to-transparent bg-[length:200%_100%] animate-border-pulse" />
                      <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-pink-500 to-transparent bg-[length:200%_100%] animate-border-pulse" style={{ animationDelay: '1s' }} />
                      <div className="absolute top-0 bottom-0 left-0 w-[2px] bg-gradient-to-b from-transparent via-purple-500 to-transparent bg-[length:100%_200%] animate-border-pulse" style={{ animationDelay: '0.5s' }} />
                      <div className="absolute top-0 bottom-0 right-0 w-[2px] bg-gradient-to-b from-transparent via-pink-500 to-transparent bg-[length:100%_200%] animate-border-pulse" style={{ animationDelay: '1.5s' }} />
                    </div>
                  </div>

                  {/* Bottom center - animated border box */}
                  <div className="hidden lg:block relative h-48">
                    <div className="absolute inset-0 overflow-hidden">
                      <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-teal-400 to-transparent bg-[length:200%_100%] animate-border-pulse" />
                      <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-cyan-400 to-transparent bg-[length:200%_100%] animate-border-pulse" style={{ animationDelay: '1s' }} />
                      <div className="absolute top-0 bottom-0 left-0 w-[2px] bg-gradient-to-b from-transparent via-teal-400 to-transparent bg-[length:100%_200%] animate-border-pulse" style={{ animationDelay: '0.5s' }} />
                      <div className="absolute top-0 bottom-0 right-0 w-[2px] bg-gradient-to-b from-transparent via-cyan-400 to-transparent bg-[length:100%_200%] animate-border-pulse" style={{ animationDelay: '1.5s' }} />
                    </div>
                  </div>

                  {/* Right bottom product */}
                  <div className="space-y-4">
                    <h3 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                      Sales & Marketing
                    </h3>
                    <p className="text-gray-300 text-sm md:text-base">
                      CRM systems, marketing automation, and e-commerce platforms to drive growth.
                    </p>
                    <a
                      href="/products?category=crm"
                      className="inline-flex items-center justify-center px-6 py-2.5 border-2 border-white/80 bg-transparent text-white font-semibold text-sm hover:bg-white/10 transition-all duration-200"
                    >
                      Learn More →
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Category Grid */}
        <CategoryGrid />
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
