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

        // Fetch header, hero, settings, and theme entries
        const [headerEntry, heroEntry, settingsEntry, themeEntry] = await Promise.all([
          getEntry(site.id, 'header', 'default'),
          getEntry(site.id, 'hero', 'home'),
          getEntry(site.id, 'settings', 'default'),
          getEntry(site.id, 'theme', 'default'),
        ]);

        console.log('📦 Loaded entries:', { 
          header: !!headerEntry, 
          hero: !!heroEntry, 
          settings: !!settingsEntry,
          theme: !!themeEntry
        });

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
              brand_name: settingsEntry?.data && typeof settingsEntry.data === 'object' && 'brandName' in settingsEntry.data
                ? String(settingsEntry.data.brandName)
                : undefined,
              logo_url: settingsEntry?.data && typeof settingsEntry.data === 'object' && 'logoUrl' in settingsEntry.data
                ? String(settingsEntry.data.logoUrl)
                : (headerEntry?.data && typeof headerEntry.data === 'object' && 'logoUrl' in headerEntry.data
                  ? String(headerEntry.data.logoUrl)
                  : undefined),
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
