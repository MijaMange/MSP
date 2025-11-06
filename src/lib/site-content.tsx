// src/lib/site-content.tsx
import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { loadContent, LoadedSite } from './content';

type Ctx = {
  data: LoadedSite | null;
  loading: boolean;
  error: string | null;
};

const SiteContentContext = createContext<Ctx>({ data: null, loading: true, error: null });

export function SiteContentProvider({ children }: { children: React.ReactNode }) {
  const [data, setData] = useState<LoadedSite | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const domain =
      typeof window !== 'undefined'
        ? window.location.hostname
        : 'secure-default.local'; // fallback för SSR/preview

    loadContent(domain)
      .then((d) => {
        setData(d);
        setLoading(false);
        // Don't override theme variables here - let ThemeSwitcher handle it
        // Only apply if there's NO theme override in localStorage
        const hasThemeOverride = localStorage.getItem('themeOverride');
        if (!hasThemeOverride) {
          const theme = d.content?.theme?.default;
          if (theme?.colors) {
            const r = document.documentElement.style;
            const c = theme.colors;
            if (c.primary) r.setProperty('--color-primary', c.primary);
            if (c.accent) r.setProperty('--color-accent', c.accent);
            if (c.text) r.setProperty('--color-text', c.text);
            if (c.bg) r.setProperty('--color-bg', c.bg);
          }
        }
      })
      .catch((e) => {
        setError(e.message ?? 'failed to load');
        setLoading(false);
      });
  }, []);

  const value = useMemo(() => ({ data, loading, error }), [data, loading, error]);
  return <SiteContentContext.Provider value={value}>{children}</SiteContentContext.Provider>;
}

export function useSiteContent() {
  return useContext(SiteContentContext);
}
