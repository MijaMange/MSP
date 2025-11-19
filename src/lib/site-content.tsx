// src/lib/site-content.tsx
import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { getActiveDomain } from './domain';
import { fetchCurrentSite, getEntry, type Site, type Entry } from './site';
import { loadContent } from './content';
import { isStoragePath, toPublicUrl } from './storage';
import { applyTheme } from './applyTheme';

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

        // Load directly from Supabase database
        console.log('📦 Loading content directly from Supabase database');
        
        const site = await fetchCurrentSite(domain);
        if (!site) {
          console.warn('⚠️ No site found for domain:', domain);
          setData({ site: null, content: { site: {} }, loading: false });
          return;
        }

        const [settingsEntry, headerEntry, heroEntry, footerEntry, themeEntry, infoSectionEntry] = await Promise.all([
          getEntry(site.id, 'settings', 'default'),
          getEntry(site.id, 'header', 'default'),
          getEntry(site.id, 'hero', 'home'),
          getEntry(site.id, 'footer', 'default'),
          getEntry(site.id, 'theme', 'default'),
          getEntry(site.id, 'info_section', 'home_about'),
        ]);

        const settingsData = settingsEntry?.data && typeof settingsEntry.data === 'object'
          ? (settingsEntry.data as Record<string, any>)
          : {};

        const headerData = headerEntry?.data && typeof headerEntry.data === 'object' 
          ? (headerEntry.data as Record<string, any>)
          : {};

        const brandName = (settingsData.brandName ?? headerData.brandName) ? String(settingsData.brandName ?? headerData.brandName) : undefined;
        const rawLogoUrl = (settingsData.logoUrl ?? headerData.logoUrl) ? String(settingsData.logoUrl ?? headerData.logoUrl) : undefined;
        const heroTitle = settingsData.hero_title as string | undefined;
        const heroSubtitle = settingsData.hero_subtitle as string | undefined;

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


        // Theme is now handled purely via index.css - no database override
        // if (themeEntry?.data && typeof themeEntry.data === 'object' && 'colors' in themeEntry.data) {
        //   const colors = themeEntry.data.colors as Record<string, string>;
        //   console.log('🎨 Applying theme from Supabase:', colors);
        //   applyTheme(colors);
        // }

        try {
          if (brandName) localStorage.setItem('tenantName', brandName);
          if (logoUrl) localStorage.setItem('logoUrl', logoUrl);
        } catch {}

        setData({
          site,
          content: {
            site: {
              brand_name: brandName,
              logo_url: logoUrl,
              hero_title: heroTitle,
              hero_subtitle: heroSubtitle,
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
