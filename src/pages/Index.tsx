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

  // Lokala fallback-data: undvik 404 mot icke-existerande tabeller (services/testimonials)
  useEffect(() => {
    setServices([]);
    setTestimonials([]);
    setIsLoading(false);
  }, []);

  // Show site not found if no site is configured
  if (!siteData?.loading && !siteData?.site) {
    const activeDomain = getActiveDomain();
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
          />
        )}

        {/* Direct transition - no gradient, pure black */}

        {/* Full-width Image Section - AI Security Agents Style */}
        {/* DISABLED: Enterprise Solutions section
        <section className="w-full relative overflow-hidden bg-background">
...
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        */}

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
