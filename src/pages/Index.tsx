// src/pages/Index.tsx
import { useEffect, useMemo, useState } from "react";
import { useSearchParams, Link } from "react-router-dom";
import heroTechAnimated from "@/assets/hero-tech-animated.jpg";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { BannerCarousel } from "@/components/BannerCarousel";
import { SiteNotFound } from "@/components/SiteNotFound";
import { applyTheme } from "@/lib/applyTheme";
import { loadPromos, type PromoRow } from "@/integrations/supabase/promos";
import CornerDock from "@/components/CornerDock";
import { CategoryGrid } from "@/components/CategoryGrid";
import { useSiteContent } from "@/lib/site-content";
import { useServices } from "@/hooks/useServices";
import { getActiveDomain } from "@/lib/domain";

// NOTE: This page now relies on siteData (Supabase) as the primary source.
// API fallback was removed to avoid mismatched domains in production.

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

export default function Index() {
  const [searchParams] = useSearchParams();
  const hostname = typeof window !== "undefined" ? window.location.hostname : "";
  const queryDomain = (searchParams.get("domain") || "").trim().toLowerCase();
  const isPreviewHost = /(?:lovable|tenantflow|launchpad)/i.test(hostname);
  const [showDebug, setShowDebug] = useState(false);

  const { data: siteData } = useSiteContent();
  const { services: featuredServices } = useServices({ siteId: siteData?.site?.id, featured: true });

  const DOMAIN = useMemo(() => {
    if (siteData?.site?.domain) return siteData.site.domain;
    try {
      const persisted = (localStorage.getItem("selectedDomain") || "").trim().toLowerCase();
      if (queryDomain) return queryDomain;
      if (isPreviewHost && persisted) return persisted;
      if (isPreviewHost) return "denverinfra.com";
    } catch {}
    return hostname || "denverinfra.com";
  }, [siteData?.site?.domain, queryDomain, isPreviewHost, hostname]);

  const PROMO_DOMAIN = DOMAIN;

  useEffect(() => {
    if (queryDomain) {
      try {
        localStorage.setItem("selectedDomain", queryDomain);
      } catch {}
    }
  }, [queryDomain]);

  const [promos, setPromos] = useState<PromoRow[]>([]);
  const [promosLoading, setPromosLoading] = useState(true);
  const [promosError, setPromosError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    setPromosLoading(true);
    (async () => {
      try {
        const res = await loadPromos(PROMO_DOMAIN, "home");
        if (!active) return;
        setPromos(res);
        setPromosError(null);
      } catch (e: any) {
        if (!active) return;
        setPromos([]);
        setPromosError(e?.message ?? "error");
      } finally {
        if (active) setPromosLoading(false);
      }
    })();
    return () => {
      active = false;
    };
  }, [PROMO_DOMAIN]);

  // Theme from siteData
  const themeFromDb = (() => {
    const theme = siteData?.content?.theme;
    if (!theme || typeof theme !== "object") return null;
    if ((theme as any).colors && typeof (theme as any).colors === "object") return (theme as any).colors;
    if ((theme as any).background || (theme as any).primary) return theme as any;
    return null;
  })();

  // Theme is now purely CSS-based - no dynamic theme loading
  // useEffect(() => {
  //   try {
  //     const raw = localStorage.getItem("themeOverride");
  //     if (raw) { applyTheme({ ...JSON.parse(raw), radius: "16px" }); return; }
  //   } catch {}
  //   if (themeFromDb) applyTheme({ ...themeFromDb, radius: "16px" });
  //   else applyTheme(MICROSOFT_PRESET);
  // }, [themeFromDb]);

  if (!siteData?.loading && !siteData?.site) {
    const activeDomain = getActiveDomain();
    return <SiteNotFound domain={activeDomain} />;
  }

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground transition-colors duration-500">
      <Header
        nav={siteData?.content?.header?.nav?.map?.((n: any) => ({ to: n.href, label: n.label }))}
        cta={
          siteData?.content?.header?.cta
            ? { href: siteData.content.header.cta.href, label: siteData.content.header.cta.label }
            : undefined
        }
      />

      {/* Debug */}
      <div className="relative">
        <button
          onClick={() => setShowDebug(!showDebug)}
          className="absolute top-0 right-4 z-10 px-2 py-0.5 text-[10px] bg-muted/30 hover:bg-muted/50 text-muted-foreground/50 hover:text-muted-foreground rounded-b transition-all opacity-30 hover:opacity-100"
        >
          {showDebug ? "Hide" : "Debug"}
        </button>
        {showDebug && (
          <div className="border-b py-2 bg-emerald-50 text-emerald-900 border-emerald-200 animate-fade-in">
            <div className="container text-sm flex flex-wrap gap-4 items-center">
              <span>
                <strong>Domain:</strong> {DOMAIN}
              </span>
              <span>
                <strong>Site ID:</strong> {siteData?.site?.id || "N/A"}
              </span>
              <span>
                <strong>Promos:</strong> {promos.length}
              </span>
              <span>
                <strong>Services:</strong> {featuredServices.length}
              </span>
              {promosError && <span className="text-red-700">Promos error: {promosError}</span>}
            </div>
          </div>
        )}
      </div>

      <main className="flex-1">
        {/* Hero Title Section - Show for all domains */}
        <section className="bg-background pt-8 pb-8">
            <div className="container">
              <div className="group cursor-default">
                <h1
                  className="text-4xl md:text-6xl lg:text-7xl text-foreground leading-[0.95] font-heading tracking-tight transition-transform duration-500"
                  style={{ animation: "slideInLeft 1.2s cubic-bezier(0.16, 1, 0.3, 1)" }}
                >
                  {siteData?.content?.site?.hero_title ? (
                    <>
                      <span className="block font-normal text-foreground/90">
                        {siteData.content.site.hero_title.split(" ").slice(0, -1).join(" ")}
                      </span>
                      <span className="block font-bold text-foreground">
                        {siteData.content.site.hero_title.split(" ").slice(-1)[0]}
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

        {/* Hero Image Section - Show for all domains */}
        <section className="relative w-full overflow-hidden bg-white py-5">
            <div className="container">
              <div className="relative h-[60vh] md:h-[65vh] overflow-hidden animate-fade-in">
                <img
                  src={siteData?.content?.hero?.image || heroTechAnimated}
                  alt="Enterprise Technology Infrastructure"
                  className="w-full h-full object-cover animate-pulse"
                  style={{ animationDuration: "8s", animationTimingFunction: "ease-in-out" }}
                />
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background/80" />
                <div
                  className="absolute inset-x-0 bottom-0 pb-12 px-6 md:px-12 lg:px-16"
                  style={{ transform: "translateY(-80px)" }}
                >
                  <Link
                    to="/services"
                    className="inline-flex items-center gap-2 bg-black text-white px-8 py-4 rounded-lg font-medium hover:bg-black/90 transition-all hover:gap-3 group"
                  >
                    Go Explore
                    <svg
                      className="w-5 h-5 transition-transform group-hover:translate-x-1"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </Link>
                </div>
              </div>
            </div>
          </section>

        {siteData?.site && <BannerCarousel siteId={siteData.site.id} />}

        {/* Category Grid Section */}
        {siteData?.site && (
          <section className="py-16 bg-muted/30">
            <CategoryGrid siteId={siteData.site.id} />
          </section>
        )}
      </main>

      <Footer />
      <CornerDock api="https://express-js-on-vercel-lovat-nine.vercel.app/api/content" domain={DOMAIN} />
    </div>
  );
}
