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

        // Fetch header, hero, and settings entries
        const [headerEntry, heroEntry, settingsEntry] = await Promise.all([
          getEntry(site.id, 'header', 'default'),
          getEntry(site.id, 'hero', 'home'),
          getEntry(site.id, 'settings', 'default'),
        ]);

        console.log('📦 Loaded entries:', { 
          header: !!headerEntry, 
          hero: !!heroEntry, 
          settings: !!settingsEntry 
        });

        setData({
          site,
          content: {
            site: {
              brand_name: settingsEntry?.data && typeof settingsEntry.data === 'object' && 'brandName' in settingsEntry.data
                ? String(settingsEntry.data.brandName)
                : undefined,
              logo_url: settingsEntry?.data && typeof settingsEntry.data === 'object' && 'logoUrl' in settingsEntry.data
                ? String(settingsEntry.data.logoUrl)
                : undefined,
            },
            header: headerEntry?.data,
            hero: heroEntry?.data,
            settings: settingsEntry?.data,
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
  if (!context) {
    throw new Error('useSiteContent must be used within SiteContentProvider');
  }
  return { data: context };
}
