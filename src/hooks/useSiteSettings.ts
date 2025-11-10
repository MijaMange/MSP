// src/hooks/useSiteSettings.ts
import { useState, useEffect } from 'react';
import { getEntry } from '@/lib/site';
import type { Json } from '@/integrations/supabase/types';

export interface SiteSettings {
  brandName?: string;
  logoUrl?: string;
  shuffle?: boolean;
  carousel?: {
    limit?: number;
    shuffle?: boolean;
  };
  [key: string]: any;
}

const DEFAULT_SETTINGS: SiteSettings = {
  shuffle: false,
};

function parseSettings(data: Json): SiteSettings {
  if (typeof data === 'object' && data !== null && !Array.isArray(data)) {
    return { ...DEFAULT_SETTINGS, ...(data as object) };
  }
  return DEFAULT_SETTINGS;
}

/**
 * Hook to fetch site settings from entries(kind='settings', slug='default')
 */
export function useSiteSettings(siteId?: string) {
  const [settings, setSettings] = useState<SiteSettings>(DEFAULT_SETTINGS);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchSettings() {
      if (!siteId) {
        setSettings(DEFAULT_SETTINGS);
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        const entry = await getEntry(siteId, 'settings', 'default');

        if (entry && entry.data) {
          setSettings(parseSettings(entry.data));
        } else {
          setSettings(DEFAULT_SETTINGS);
        }
        setError(null);
      } catch (err) {
        console.error('Error fetching site settings:', err);
        setError(err instanceof Error ? err.message : 'Failed to fetch settings');
        setSettings(DEFAULT_SETTINGS);
      } finally {
        setLoading(false);
      }
    }

    fetchSettings();
  }, [siteId]);

  return { settings, loading, error };
}
