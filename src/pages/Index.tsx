// src/pages/Index.tsx
import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import heroSoft3 from "@/assets/hero-soft-3.jpg";
import enterpriseTechCenter from "@/assets/enterprise-tech-center.png";
import { Particles3D } from "@/components/Particles3D";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Footer } from "@/components/Footer";
import { ServiceCard } from "@/components/ServiceCard";
import { Testimonial } from "@/components/Testimonial";
import { BannerCarousel } from "@/components/BannerCarousel";
import { SiteNotFound } from "@/components/SiteNotFound";
import {
  getServices,
  getTestimonials,
  type Service,
  type Testimonial as TestimonialType,
} from "@/lib/db";
import { config } from "@/config";
import { applyTheme } from "@/lib/applyTheme";
import { useContent } from "@/hooks/useContent";
import PartnerPromoBanner from "@/components/PartnerPromoBanner";
import { loadPromos, type PromoRow } from "@/integrations/supabase/promos";
import CornerDock from "@/components/CornerDock";
import { CategoryGrid } from "@/components/CategoryGrid";
import { useSiteContent } from "@/lib/site-content";
import { useProducts } from "@/hooks/useProducts";
import { getActiveDomain } from "@/lib/domain";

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

  const { data: siteData } = useSiteContent();
  const { products: featuredProducts } = useProducts({ 
    siteId: siteData?.site?.id,
    featured: true 
  });

  const DOMAIN = useMemo(() => {
    // Use active domain from siteData or fallback to detection
    if (siteData?.site?.domain) return siteData.site.domain;
    try {
      const persisted = (localStorage.getItem("selectedDomain") || "").trim().toLowerCase();
      if (queryDomain) return queryDomain;
      if (isPreviewHost && persisted) return persisted;
      if (isPreviewHost) return "secure-texas.local";
    } catch {}
    return hostname || "secure-default.local";
  }, [siteData?.site?.domain, queryDomain, isPreviewHost, hostname]);

  const PROMO_DOMAIN = isPreviewHost ? "secure-texas.local" : DOMAIN;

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

  // Show site not found page if no site is configured (only in production, not preview)
  if (!siteData?.loading && !siteData?.site) {
    const activeDomain = getActiveDomain();
    // In preview (when activeDomain is null), show loading instead of error
    if (activeDomain === null) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-background">
          <div className="text-center space-y-4">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
            <p className="text-muted-foreground">Loading Denver Infrastructure...</p>
            <p className="text-sm text-muted-foreground">Connecting to database...</p>
          </div>
        </div>
      );
    }
    return <SiteNotFound domain={activeDomain} />;
  }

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
        {/* Banner Carousel - shows if we have slides from Supabase */}
        {siteData?.site && (
          <BannerCarousel 
            siteId={siteData.site.id}
            siteDomain={siteData.site.domain}
            brandName={siteData.content?.site?.brand_name}
          />
        )}

        {/* Hero - fallback if no carousel or as main hero */}
        {(!siteData?.site || !siteData.loading) && (
          <Hero
            title={siteData?.content?.hero && typeof siteData.content.hero === 'object' && 'headline' in siteData.content.hero 
              ? String(siteData.content.hero.headline) 
              : heroFromDb?.title ?? config.tagline}
            subtitle={siteData?.content?.hero && typeof siteData.content.hero === 'object' && 'sub' in siteData.content.hero
              ? String(siteData.content.hero.sub)
              : heroFromDb?.subtitle ?? "Protect your business with comprehensive managed IT services and cybersecurity."}
            image={heroFromDb?.image}
            primaryCta={
              heroFromDb?.ctaPrimary ?? { label: config.ctaText, href: config.ctaUrl }
            }
            secondaryCta={
              heroFromDb?.ctaSecondary ?? { label: "View Our Services", href: "/services" }
            }
            showWatermark={false}
            product={featuredProducts[0] || null}
          />
        )}

        {/* Direct transition - no gradient, pure black */}

        {/* Full-width Image Section - AI Security Agents Style */}
        <section className="w-full relative overflow-hidden bg-background">
          {/* 3D Particles Background - higher z-index */}
          <div className="absolute inset-0 z-10 pointer-events-none">
            <Particles3D />
          </div>
          
          <div className="relative h-[600px] md:h-[700px] lg:h-[800px] w-full overflow-hidden">
            {/* Content overlay */}
            <div className="relative z-20 h-full flex items-center justify-center">
              <div className="container max-w-6xl px-6 md:px-12">
                {/* Top centered title */}
                <div className="text-center mb-16 md:mb-20">
                  <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 bg-gradient-to-r from-teal-400 via-cyan-400 to-teal-400 bg-[length:200%_auto] animate-[shimmer_3s_linear_infinite] bg-clip-text text-transparent">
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
                    <h3 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent transition-all duration-300 hover:scale-105 hover:tracking-wide cursor-pointer">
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

                  {/* Center - enterprise tech illustration with connecting lines */}
                  <div className="hidden lg:flex items-center justify-center relative">
                    {/* Line down from center to Sales & Marketing */}
                    <div className="absolute bottom-0 right-[calc(50%-1.5cm)] w-[2px] h-64 translate-y-full bg-gradient-to-b from-purple-500 via-pink-500 to-transparent animate-pulse" style={{ animationDelay: '0.66s', animationDuration: '3s' }} />
                    
                    <div className="relative group">
                      {/* Border around image */}
                      <div className="absolute inset-0 border-2 border-purple-500/50 animate-border-pulse" style={{ margin: '-1rem' }} />
                      
                      {/* Connecting lines to products */}
                      {/* Line to left product (Technology & Infrastructure) */}
                      <div className="absolute top-1/2 right-full w-32 h-[2px] bg-gradient-to-l from-pink-500 via-purple-500 to-transparent animate-pulse" style={{ animationDuration: '3s' }} />
                      
                      {/* Line to right top product (Security & Compliance) */}
                      <div className="absolute left-full w-32 h-[2px] bg-gradient-to-r from-pink-500 via-purple-500 to-transparent animate-pulse" style={{ top: 'calc(25% - 1cm)', animationDelay: '0.33s', animationDuration: '3s' }} />
                      
                      <img 
                        src={enterpriseTechCenter} 
                        alt="Enterprise Technology Infrastructure" 
                        className="w-64 h-64 object-contain transition-all duration-700 group-hover:scale-105"
                      />
                      
                      {/* Animated glow effect on hover */}
                      <div className="absolute inset-0 bg-gradient-to-r from-purple-600/20 to-pink-600/20 opacity-0 group-hover:opacity-100 blur-2xl transition-opacity duration-500 -z-10" />
                    </div>
                  </div>

                  {/* Right top product */}
                  <div className="space-y-4">
                    <h3 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent transition-all duration-300 hover:scale-105 hover:tracking-wide cursor-pointer">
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

                  {/* Bottom left - empty */}
                  <div className="hidden lg:block" />

                  {/* Bottom center - empty */}
                  <div className="hidden lg:block" />

                  {/* Right bottom product */}
                   <div className="space-y-4 mt-8 lg:mt-12">
                    <h3 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent transition-all duration-300 hover:scale-105 hover:tracking-wide cursor-pointer">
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
      <CornerDock 
        api={`${import.meta.env.VITE_SUPABASE_URL}/rest/v1/sites`}
        domain={window.location.hostname}
      />
    </div>
  );
};

export default Index;
