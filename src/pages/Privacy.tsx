import { useEffect, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { config } from '@/config';
import { useContent } from '@/hooks/useContent';
import { applyTheme } from '@/lib/applyTheme';

const API = "https://express-js-on-vercel-lovat-nine.vercel.app/api/content";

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

const Privacy = () => {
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

  const { data } = useContent(API, DOMAIN);

  const headerFromDb = data?.content?.header ?? null;
  const footerFromDb = data?.content?.footer?.default ?? null;

  const settingsFromDb = data?.content?.settings ?? null;
  const themeSlug: string = settingsFromDb?.themeSlug ?? "graphite";

  const themeFromDb = (() => {
    const apiTheme = data?.content?.theme;
    if (!apiTheme || typeof apiTheme !== "object") return null;

    let rawTheme: any = null;

    if (themeSlug && (apiTheme as any)[themeSlug]) {
      rawTheme = (apiTheme as any)[themeSlug];
    } else if ((apiTheme as any).default) {
      rawTheme = (apiTheme as any).default;
    } else {
      rawTheme = apiTheme;
    }

    if (rawTheme?.mode === 'dark') {
      const allThemes = Object.entries(apiTheme);
      const lightTheme = allThemes.find(([key, theme]: [string, any]) => 
        theme?.mode === 'light' || theme?.colors?.mode === 'light'
      );
      if (lightTheme) {
        rawTheme = lightTheme[1];
      } else {
        return null;
      }
    }

    if (rawTheme?.colors && typeof rawTheme.colors === "object") {
      return rawTheme.colors;
    }

    if (rawTheme?.background || rawTheme?.primary) {
      return rawTheme;
    }

    return null;
  })();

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
      applyTheme({ ...themeFromDb, radius: "16px" });
    } else {
      applyTheme(MICROSOFT_PRESET);
    }
  }, [themeFromDb]);

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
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
      
      <main className="flex-1">
        <div className="container py-16">
          <div className="mx-auto max-w-3xl">
            <h1 className="mb-8 text-4xl font-bold text-gray-900">Privacy Policy</h1>
            
            <div className="prose prose-slate max-w-none space-y-6">
              <p className="text-gray-600">Last updated: {new Date().toLocaleDateString()}</p>
              
              <section>
                <h2 className="mb-4 text-2xl font-semibold text-gray-900">Introduction</h2>
                <p className="text-gray-600">
                  {config.tenantName} ("we", "our", or "us") respects your privacy and is committed to protecting your personal data. 
                  This privacy policy explains how we collect, use, and safeguard your information when you visit our website or use our services.
                </p>
              </section>

              <section>
                <h2 className="mb-4 text-2xl font-semibold text-gray-900">Information We Collect</h2>
                <p className="text-gray-600">We may collect the following types of information:</p>
                <ul className="ml-6 list-disc space-y-2 text-gray-600">
                  <li>Contact information (name, email, phone number)</li>
                  <li>Business information (company name, industry)</li>
                  <li>Technical data (IP address, browser type, device information)</li>
                  <li>Usage data (how you interact with our website)</li>
                </ul>
              </section>

              <section>
                <h2 className="mb-4 text-2xl font-semibold text-gray-900">How We Use Your Information</h2>
                <p className="text-gray-600">We use your information to:</p>
                <ul className="ml-6 list-disc space-y-2 text-gray-600">
                  <li>Provide and improve our services</li>
                  <li>Respond to your inquiries and requests</li>
                  <li>Send marketing communications (with your consent)</li>
                  <li>Ensure security and prevent fraud</li>
                  <li>Comply with legal obligations</li>
                </ul>
              </section>

              <section>
                <h2 className="mb-4 text-2xl font-semibold text-gray-900">Data Security</h2>
                <p className="text-gray-600">
                  We implement appropriate technical and organizational measures to protect your personal data against unauthorized access, 
                  alteration, disclosure, or destruction. However, no method of transmission over the internet is 100% secure.
                </p>
              </section>

              <section>
                <h2 className="mb-4 text-2xl font-semibold text-gray-900">Your Rights</h2>
                <p className="text-gray-600">You have the right to:</p>
                <ul className="ml-6 list-disc space-y-2 text-gray-600">
                  <li>Access your personal data</li>
                  <li>Correct inaccurate data</li>
                  <li>Request deletion of your data</li>
                  <li>Object to processing of your data</li>
                  <li>Withdraw consent at any time</li>
                </ul>
              </section>

              <section>
                <h2 className="mb-4 text-2xl font-semibold text-gray-900">Contact Us</h2>
                <p className="text-gray-600">
                  If you have any questions about this privacy policy, please contact us at:
                </p>
                <p className="text-gray-600">
                  Email: <a href={`mailto:${config.email}`} className="text-gray-900 hover:underline">{config.email}</a><br />
                  Phone: <a href={`tel:${config.phone}`} className="text-gray-900 hover:underline">{config.phone}</a>
                </p>
              </section>
            </div>
          </div>
        </div>
      </main>

      <Footer
        text={footerFromDb?.text}
        quickLinks={footerFromDb?.quickLinks}
        legalLinks={footerFromDb?.legalLinks}
        contact={footerFromDb?.contact}
        social={footerFromDb?.social}
      />
    </div>
  );
};

export default Privacy;
