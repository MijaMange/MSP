// src/lib/site-content.tsx
import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { getActiveDomain } from './domain';
import { fetchCurrentSite, getEntry, type Site, type Entry } from './site';

interface SiteContentData {
  site: Site | null;
  content: {
    site: {
      brand_name?: string;
      logo_url?: string;
    };
    header?: any;
    hero?: any;
    settings?: any;
    theme?: any;
  };
  loading: boolean;
}

const SiteContentContext = createContext<SiteContentData | null>(null);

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
        
        const site = await fetchCurrentSite(domain);
        
        if (!site) {
          console.warn('⚠️ No site found for domain:', domain);
          setData({ site: null, content: { site: {} }, loading: false });
          return;
        }

        console.log('✅ Site found:', site);

        // Fetch entries using actual schema: kind + slug
        const [settingsEntry, headerEntry, heroEntry, themeEntry] = await Promise.all([
          getEntry(site.id, 'settings', 'default'),
          getEntry(site.id, 'header', 'default'),
          getEntry(site.id, 'hero', 'home'),
          getEntry(site.id, 'theme', 'default'),
        ]);

        console.log('📦 Loaded entries:', { 
          settings: !!settingsEntry, 
          header: !!headerEntry, 
          hero: !!heroEntry,
          theme: !!themeEntry
        });

        // Extract settings data (brandName, logoUrl)
        const settingsData = settingsEntry?.data && typeof settingsEntry.data === 'object' 
          ? settingsEntry.data as Record<string, any>
          : {};
        
        const brandName = settingsData.brandName ? String(settingsData.brandName) : undefined;
        const logoUrl = settingsData.logoUrl ? String(settingsData.logoUrl) : undefined;

        // Apply theme CSS variables if present
        if (themeEntry?.data && typeof themeEntry.data === 'object' && 'colors' in themeEntry.data) {
          const colors = themeEntry.data.colors as Record<string, string>;
          Object.entries(colors).forEach(([key, value]) => {
            document.documentElement.style.setProperty(`--${key}`, value);
          });
        }

        setData({
          site,
          content: {
            site: {
              brand_name: brandName,
              logo_url: logoUrl,
            },
            header: headerEntry?.data,
            hero: heroEntry?.data,
            settings: settingsEntry?.data,
            theme: themeEntry?.data,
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
  if (context === null) {
    throw new Error('useSiteContent must be used within SiteContentProvider');
  }
  return { data: context };
}
