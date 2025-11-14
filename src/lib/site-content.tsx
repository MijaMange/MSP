// src/lib/site-content.tsx
import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { getActiveDomain } from './domain';
import { fetchCurrentSite, getEntry, type Site, type Entry } from './site';
import { loadContent } from './content';
import { isStoragePath, toPublicUrl } from './storage';

interface SiteContentData {
  site: Site | null;
  content: {
    site: {
      brand_name?: string;
      logo_url?: string;
      hero_title?: string;
      hero_subtitle?: string;
    };
    header?: any;
    hero?: any;
    footer?: any;
    settings?: any;
    theme?: any;
    info_section?: any;
  };
  loading: boolean;
}

const defaultValue: SiteContentData = {
  site: null,
  content: { site: {} },
  loading: true,
};

const SiteContentContext = createContext<SiteContentData>(defaultValue);

export function SiteContentProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<SiteContentData>({
    site: null,
    content: { site: {} },
    loading: true,
  });

  useEffect(() => {
    async function loadSiteContent() {
      try {
        const domain = getActiveDomain();
        console.log('🌐 Loading site content for domain:', domain);
        const defaultStoragePath = `brand-assets/${domain}/logo.svg`;

        // Try API first
        try {
          const loaded = await loadContent(domain);
          console.log('✅ Loaded content from API');

          const normalizePath = (p?: string) => {
            if (!p) return p;
            if (p.startsWith('http')) return p;
            return p.startsWith('/') ? p : `/${p}`;
          };

          const brandName = (loaded.content?.settings?.brandName
            || loaded.content?.header?.brandName
            || loaded.content?.site?.brand_name) as string | undefined;

          const rawLogoUrlInput = (loaded.content?.settings?.logoUrl
            || loaded.content?.header?.logoUrl
            || loaded.content?.site?.logo_url) as string | undefined;

          // Ignore invalid logo paths
          const rawLogoUrl = rawLogoUrlInput && (/stronglink-logo\.svg$/i.test(String(rawLogoUrlInput).trim()) || String(rawLogoUrlInput).trim() === '""')
            ? undefined
            : rawLogoUrlInput;

          let logoUrl = isStoragePath(rawLogoUrl)
            ? toPublicUrl(rawLogoUrl)
            : normalizePath(rawLogoUrl);
          if (!logoUrl) {
            logoUrl = toPublicUrl(defaultStoragePath);
          }


          console.log('🧪 Logo resolve (API)', { domain, rawLogoUrlInput, rawLogoUrl, logoUrl, defaultStoragePath });
          // Apply theme if present
          const colors = loaded.content?.theme?.colors as Record<string, string> | undefined;
          if (colors) {
            Object.entries(colors).forEach(([key, value]) => {
              document.documentElement.style.setProperty(`--${key}`, value);
            });
          }

          try {
            if (brandName) localStorage.setItem('tenantName', brandName);
            if (logoUrl) localStorage.setItem('logoUrl', logoUrl);
          } catch {}

          // If API didn't include info_section, fetch it from DB
          let infoSectionData = loaded.content?.info_section as any;
          if (!infoSectionData && (loaded.site as Site | null)?.id) {
            try {
              const infoEntry = await getEntry((loaded.site as Site).id, 'info_section', 'home_about');
              infoSectionData = infoEntry?.data;
            } catch {}
          }

          setData({
            site: loaded.site as Site,
            content: {
              site: {
                brand_name: brandName,
                logo_url: logoUrl,
              },
              header: loaded.content?.header,
              hero: loaded.content?.hero,
              footer: loaded.content?.footer,
              settings: loaded.content?.settings,
              theme: loaded.content?.theme,
              info_section: infoSectionData,
            },
            loading: false,
          });
          return; // done
        } catch (apiErr) {
          console.warn('⚠️ API content load failed, falling back to DB:', apiErr);
        }

        // Fallback: DB (existing behavior)
        const site = await fetchCurrentSite(domain);
        if (!site) {
          console.warn('⚠️ No site found for domain:', domain);
          setData({ site: null, content: { site: {} }, loading: false });
          return;
        }

        const [settingsEntry, headerEntry, heroEntry, footerEntry, themeEntry, infoSectionEntry, siteEntry] = await Promise.all([
          getEntry(site.id, 'settings', 'default'),
          getEntry(site.id, 'header', 'default'),
          getEntry(site.id, 'hero', 'home'),
          getEntry(site.id, 'footer', 'default'),
          getEntry(site.id, 'theme', 'default'),
          getEntry(site.id, 'info_section', 'home_about'),
          getEntry(site.id, 'site', 'default'),
        ]);

        const settingsData = settingsEntry?.data && typeof settingsEntry.data === 'object'
          ? (settingsEntry.data as Record<string, any>)
          : {};

        const headerData = headerEntry?.data && typeof headerEntry.data === 'object' 
          ? (headerEntry.data as Record<string, any>)
          : {};

        const brandName = (settingsData.brandName ?? headerData.brandName) ? String(settingsData.brandName ?? headerData.brandName) : undefined;
        const rawLogoUrl = (settingsData.logoUrl ?? headerData.logoUrl) ? String(settingsData.logoUrl ?? headerData.logoUrl) : undefined;

        const normalizePath = (p?: string) => {
          if (!p) return p;
          if (p.startsWith('http')) return p;
          return p.startsWith('/') ? p : `/${p}`;
        };

        let logoUrl = isStoragePath(rawLogoUrl)
          ? toPublicUrl(rawLogoUrl)
          : normalizePath(rawLogoUrl);
        if (!logoUrl) {
          logoUrl = toPublicUrl(defaultStoragePath);
        }
        console.log('🧪 Logo resolve (DB)', { domain, rawLogoUrl, logoUrl, defaultStoragePath });


        if (themeEntry?.data && typeof themeEntry.data === 'object' && 'colors' in themeEntry.data) {
          const colors = themeEntry.data.colors as Record<string, string>;
          Object.entries(colors).forEach(([key, value]) => {
            document.documentElement.style.setProperty(`--${key}`, value);
          });
        }

        try {
          if (brandName) localStorage.setItem('tenantName', brandName);
          if (logoUrl) localStorage.setItem('logoUrl', logoUrl);
        } catch {}

        const siteData = siteEntry?.data && typeof siteEntry.data === 'object'
          ? (siteEntry.data as Record<string, any>)
          : {};

        setData({
          site,
          content: {
            site: {
              brand_name: brandName,
              logo_url: logoUrl,
              hero_title: siteData.hero_title as string | undefined,
              hero_subtitle: siteData.hero_subtitle as string | undefined,
            },
            header: headerEntry?.data,
            hero: heroEntry?.data,
            footer: footerEntry?.data,
            settings: settingsEntry?.data,
            theme: themeEntry?.data,
            info_section: infoSectionEntry?.data,
          },
          loading: false,
        });
      } catch (err) {
        console.error('❌ Error loading site content:', err);
        setData({ site: null, content: { site: {} }, loading: false });
      }
    }

    loadSiteContent();
  }, []);

  return (
    <SiteContentContext.Provider value={data}>
      {children}
    </SiteContentContext.Provider>
  );
}

export function useSiteContent() {
  const context = useContext(SiteContentContext);
  return { data: context };
}
