// src/pages/Index.tsx
import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import heroTechAnimated from "@/assets/hero-tech-animated.jpg";
import { Particles3D } from "@/components/Particles3D";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Footer } from "@/components/Footer";
import { ServiceCard } from "@/components/ServiceCard";
import { Testimonial } from "@/components/Testimonial";
import { BannerCarousel } from "@/components/BannerCarousel";
import { SiteNotFound } from "@/components/SiteNotFound";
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

  // Always use the resolved domain for promos (do not force preview domain)
  const PROMO_DOMAIN = DOMAIN;

  useEffect(() => {
    if (queryDomain) {
      try {
        localStorage.setItem("selectedDomain", queryDomain);
      } catch {}
    }
  }, [queryDomain]);

  // Removed unused services/testimonials state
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

  // Hämta innehåll från API (för fallback/debug). Primärt använder vi siteData från DB.
  const {
    data,
    loading: contentLoading,
    error: contentError,
    url: requestUrl, // från hooken, för debuglänken
  } = useContent(API, DOMAIN);

  // ── Plocka sektioner & tema från siteData först, fall tillbaka till API ──
  const dataContent: any = siteData?.content ?? data?.content ?? null;
  const settingsFromDb = dataContent?.settings ?? null;
  const themeSlug: string = settingsFromDb?.themeSlug ?? "graphite";

  // 🎨 Extrahera tema (prioritera light mode). Fungerar både för siteData och API.
  const themeFromDb = (() => {
    const apiTheme = dataContent?.theme;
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
      const allThemes = Object.entries(apiTheme);
      const lightTheme = allThemes.find(([key, theme]: [string, any]) => 
        (theme as any)?.mode === 'light' || (theme as any)?.colors?.mode === 'light'
      );
      if (lightTheme) {
        console.log("✅ Found light theme:", lightTheme[0]);
        rawTheme = lightTheme[1];
      } else {
        console.log("⚠️ No light theme found, will use fallback Microsoft theme");
        return null; // Trigger fallback
      }
    }

    // 🔑 Om temat har en .colors property, använd den
    if (rawTheme?.colors && typeof rawTheme.colors === "object") {
      console.log("✅ Using theme.colors from API/siteData for domain:", DOMAIN);
      return rawTheme.colors;
    }

    // 4️⃣ Om rawTheme själv är ett färgobjekt
    if (rawTheme?.background || rawTheme?.primary) {
      console.log("✅ Using theme object directly for domain:", DOMAIN);
      return rawTheme;
    }

    return null;
  })();

  const headerFromDb = dataContent?.header ?? null;
  const heroFromDb = siteData?.content?.hero ??
    dataContent?.pages?.home?.find?.((b: any) => b?.kind === "hero")?.data ??
    dataContent?.hero?.home ??
    dataContent?.page?.home ??
    null;

  const ctaFromDb = dataContent?.cta?.default ?? null;
  const footerFromDb = siteData?.content?.footer ?? dataContent?.footer?.default ?? null;

  // Apply theme: respect local override if present; else use API/siteData or fallback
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
      console.log("🎨 Applying theme from data:", themeFromDb);
      applyTheme({ ...themeFromDb, radius: "16px" });
    } else {
      console.log("🎨 Applying fallback Microsoft theme");
      applyTheme(MICROSOFT_PRESET);
    }
  }, [themeFromDb]);

  // Show site not found if no site is configured
  if (!siteData?.loading && !siteData?.site) {
    const activeDomain = getActiveDomain();
    return <SiteNotFound domain={activeDomain} />;
  }

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground transition-colors duration-500">
      <Header
        nav={headerFromDb?.nav?.map?.((n: any) => ({ to: n.href, label: n.label }))}
        cta={
          headerFromDb?.cta
            ? { href: headerFromDb.cta.href, label: headerFromDb.cta.label }
            : undefined
        }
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
        {/* Hero Title Above Image - Only for Denver Infra */}
        {siteData?.site?.domain === 'denverinfra.com' && (
          <section className="bg-background pt-8 pb-8">
            <div className="container">
              <div className="group cursor-default">
                <h1 
                  className="text-5xl md:text-7xl lg:text-8xl text-foreground leading-[0.95] font-heading tracking-tight transition-transform duration-500"
                  style={{
                    animation: 'slideInLeft 1.2s cubic-bezier(0.16, 1, 0.3, 1)'
                  }}
                >
                  {siteData?.content?.site?.hero_title ? (
                    <>
                      <span className="block font-normal text-foreground/90">
                        {siteData.content.site.hero_title.split(' ').slice(0, -1).join(' ')}
                      </span>
                      <span className="block font-bold text-foreground">
                        {siteData.content.site.hero_title.split(' ').slice(-1)[0]}
                      </span>
                    </>
                  ) : (
                    <>
                      <span className="block font-normal text-foreground/90">Technology Made</span>
                      <span className="block font-bold text-foreground">Simple</span>
                    </>
                  )}
                </h1>
              </div>
            </div>
          </section>
        )}

        {/* Animated Hero Banner - Only for Denver Infra */}
        {siteData?.site?.domain === 'denverinfra.com' && (
          <section className="relative w-full overflow-hidden bg-white py-5">
            <div className="container">
              <div className="relative h-[60vh] md:h-[65vh] overflow-hidden animate-fade-in">
                <img 
                  src={heroTechAnimated} 
                  alt="Enterprise Technology Infrastructure"
                  className="w-full h-full object-cover animate-pulse"
                  style={{ 
                    animationDuration: '8s',
                    animationTimingFunction: 'ease-in-out'
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background/80" />
                
                {/* CTA at bottom */}
                <div className="absolute inset-x-0 bottom-0 pb-12 px-6 md:px-12 lg:px-16" style={{ transform: 'translateY(-80px)' }}>
                  <a 
                    href="/products"
                    className="inline-flex items-center gap-2 bg-black text-white px-8 py-4 rounded-lg font-medium hover:bg-black/90 transition-all hover:gap-3 group"
                    style={{
                      animation: 'slideInRight 1.2s cubic-bezier(0.16, 1, 0.3, 1) 0.5s backwards'
                    }}
                  >
                    Go Explore
                    <svg className="w-5 h-5 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Banner Carousel - shows if we have slides from Supabase */}
        {siteData?.site && (
          <BannerCarousel 
            siteId={siteData.site.id}
          />
        )}

        {/* Denver Infra Information Section */}
        {siteData?.site?.domain !== 'denverinfra.com' && siteData?.content?.info_section && (() => {
          const info = siteData.content.info_section;
          const getIconSvg = (iconType: string) => {
            switch(iconType) {
              case 'cloud':
                return <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />;
              case 'security':
                return <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />;
              case 'software':
                return <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />;
              default:
                return <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />;
            }
          };

          return (
            <section className="relative py-20 overflow-hidden">
              {/* Gradient background */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-accent/5 to-background" />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
              
              <div className="container mx-auto px-4 relative z-10">
                <div className="max-w-4xl mx-auto text-center mb-16 animate-fade-in">
                  <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text">
                    {info.title}
                  </h2>
                  <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
                    {info.description}
                  </p>
                </div>
                {/* ... keep existing code (rest of info section) */}
              </div>
            </section>
          );
        })()}
      </main>

      <Footer />
      <CornerDock />
    </div>
  );
};

export default Index;

import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import heroTechAnimated from "@/assets/hero-tech-animated.jpg";
import { Particles3D } from "@/components/Particles3D";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Footer } from "@/components/Footer";
import { ServiceCard } from "@/components/ServiceCard";
import { Testimonial } from "@/components/Testimonial";
import { BannerCarousel } from "@/components/BannerCarousel";
import { SiteNotFound } from "@/components/SiteNotFound";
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

  // Removed unused services/testimonials state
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

  // Removed unused services/testimonials initialization

  // Show site not found if no site is configured
  if (!siteData?.loading && !siteData?.site) {
    const activeDomain = getActiveDomain();
    return <SiteNotFound domain={activeDomain} />;
  }

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground transition-colors duration-500">
      <Header
        nav={headerFromDb?.nav?.map?.((n: any) => ({ to: n.href, label: n.label }))}
        cta={
          headerFromDb?.cta
            ? { href: headerFromDb.cta.href, label: headerFromDb.cta.label }
            : undefined
        }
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
        {/* Hero Title Above Image - Only for Denver Infra */}
        {siteData?.site?.domain === 'denverinfra.com' && (
          <section className="bg-background pt-8 pb-8">
            <div className="container">
              <div className="group cursor-default">
                <h1 
                  className="text-5xl md:text-7xl lg:text-8xl text-foreground leading-[0.95] font-heading tracking-tight transition-transform duration-500"
                  style={{
                    animation: 'slideInLeft 1.2s cubic-bezier(0.16, 1, 0.3, 1)'
                  }}
                >
                  {siteData?.content?.site?.hero_title ? (
                    <>
                      <span className="block font-normal text-foreground/90">
                        {siteData.content.site.hero_title.split(' ').slice(0, -1).join(' ')}
                      </span>
                      <span className="block font-bold text-foreground">
                        {siteData.content.site.hero_title.split(' ').slice(-1)[0]}
                      </span>
                    </>
                  ) : (
                    <>
                      <span className="block font-normal text-foreground/90">Technology Made</span>
                      <span className="block font-bold text-foreground">Simple</span>
                    </>
                  )}
                </h1>
              </div>
            </div>
          </section>
        )}

        {/* Animated Hero Banner - Only for Denver Infra */}
        {siteData?.site?.domain === 'denverinfra.com' && (
          <section className="relative w-full overflow-hidden bg-white py-5">
            <div className="container">
              <div className="relative h-[60vh] md:h-[65vh] overflow-hidden animate-fade-in">
                <img 
                  src={heroTechAnimated} 
                  alt="Enterprise Technology Infrastructure"
                  className="w-full h-full object-cover animate-pulse"
                  style={{ 
                    animationDuration: '8s',
                    animationTimingFunction: 'ease-in-out'
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background/80" />
                
                {/* CTA at bottom */}
                <div className="absolute inset-x-0 bottom-0 pb-12 px-6 md:px-12 lg:px-16" style={{ transform: 'translateY(-80px)' }}>
                  <a 
                    href="/products"
                    className="inline-flex items-center gap-2 bg-black text-white px-8 py-4 rounded-lg font-medium hover:bg-black/90 transition-all hover:gap-3 group"
                    style={{
                      animation: 'slideInRight 1.2s cubic-bezier(0.16, 1, 0.3, 1) 0.5s backwards'
                    }}
                  >
                    Go Explore
                    <svg className="w-5 h-5 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Banner Carousel - shows if we have slides from Supabase */}
        {siteData?.site && (
          <BannerCarousel 
            siteId={siteData.site.id}
          />
        )}

        {/* Denver Infra Information Section */}
        {siteData?.site?.domain !== 'denverinfra.com' && siteData?.content?.info_section && (() => {
          const info = siteData.content.info_section;
          const getIconSvg = (iconType: string) => {
            switch(iconType) {
              case 'cloud':
                return <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />;
              case 'security':
                return <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />;
              case 'software':
                return <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />;
              default:
                return <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />;
            }
          };

          return (
            <section className="relative py-20 overflow-hidden">
              {/* Gradient background */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-accent/5 to-background" />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
              
              <div className="container mx-auto px-4 relative z-10">
                <div className="max-w-4xl mx-auto text-center mb-16 animate-fade-in">
                  <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text">
                    {info.title}
                  </h2>
                  <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
                    {info.description}
                  </p>
                </div>

                <div className="grid md:grid-cols-3 gap-6 lg:gap-8 max-w-6xl mx-auto">
                  {info.cards?.map((card: any, idx: number) => (
                    <div 
                      key={idx} 
                      className="group relative text-center p-8 rounded-2xl bg-card border border-border/50 hover:border-primary/30 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-primary/10 animate-fade-in cursor-pointer"
                      style={{ animationDelay: `${idx * 100}ms` }}
                    >
                      {/* Glow effect on hover */}
                      <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary/0 via-accent/0 to-primary/0 group-hover:from-primary/5 group-hover:via-accent/5 group-hover:to-primary/5 transition-all duration-300" />
                      
                      <div className="relative z-10">
                        <div className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center group-hover:scale-110 group-hover:rotate-3 transition-all duration-300 shadow-lg group-hover:shadow-primary/20">
                          <svg className="w-10 h-10 text-primary group-hover:text-accent transition-colors duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            {getIconSvg(card.icon)}
                          </svg>
                        </div>
                        <h3 className="text-xl font-bold mb-3 text-foreground group-hover:text-primary transition-colors duration-300">
                          {card.title}
                        </h3>
                        <p className="text-muted-foreground leading-relaxed">
                          {card.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                {info.stats && (
                  <div className="mt-16 text-center animate-fade-in" style={{ animationDelay: '400ms' }}>
                    <p className="text-muted-foreground mb-8 text-lg">
                      {info.subtitle}
                    </p>
                    <div className="flex flex-wrap justify-center gap-6">
                      {info.stats.map((stat: any, idx: number) => (
                        <div 
                          key={idx} 
                          className="group px-8 py-4 bg-gradient-to-br from-muted/50 to-muted/30 hover:from-primary/10 hover:to-accent/10 rounded-xl border border-border/50 hover:border-primary/30 transition-all duration-300 hover:scale-105 hover:shadow-lg"
                        >
                          <p className="text-3xl font-bold text-foreground group-hover:text-primary transition-colors">{stat.value}</p>
                          <p className="text-sm text-muted-foreground mt-1">{stat.label}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </section>
          );
        })()}

        {/* Category Grid */}
        <CategoryGrid />
      </main>

      <Footer />

      {/* ➜ Allt staplat nere till höger */}
      <CornerDock 
        api={`${import.meta.env.VITE_SUPABASE_URL}/rest/v1/sites`}
        domain={window.location.hostname}
      />
    </div>
  );
};

export default Index;
