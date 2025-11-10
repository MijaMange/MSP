// src/hooks/useBannerSettings.ts
import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';

export interface BannerSettings {
  allow: string[];
  limit: number;
  shuffle: boolean;
}

const DEFAULT_SETTINGS: BannerSettings = {
  allow: [
    'aws', 'hubspot', 'microsoft-365', 'salesforce', 'google-cloud',
    'mailchimp', 'slack', 'dropbox', 'monday', 'zoho', 'workday',
    'shopify', 'expensify', 'microsoft-azure', 'google-workspace', 'bamboohr'
  ],
  limit: 6,
  shuffle: true,
};

/**
 * Hook för att hämta banner-inställningar från Supabase.
 * Hämtar från entries där kind='settings' och slug='banners'.
 */
export function useBannerSettings(siteId?: string) {
  const [settings, setSettings] = useState<BannerSettings>(DEFAULT_SETTINGS);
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
        const { data, error: fetchError } = await supabase
          .from('entries')
          .select('*')
          .eq('kind', 'settings')
          .eq('slug', 'banners')
          .eq('site_id', siteId)
          .maybeSingle();

        if (fetchError) throw fetchError;

        if (data) {
          const settingsData = typeof data.data === 'string' 
            ? JSON.parse(data.data) 
            : data.data || {};

          setSettings({
            allow: settingsData.allow || DEFAULT_SETTINGS.allow,
            limit: settingsData.limit || DEFAULT_SETTINGS.limit,
            shuffle: settingsData.shuffle ?? DEFAULT_SETTINGS.shuffle,
          });
        } else {
          // No settings found, use defaults
          setSettings(DEFAULT_SETTINGS);
        }
        setError(null);
      } catch (err) {
        console.error('Error fetching banner settings:', err);
        setError(err instanceof Error ? err.message : 'Failed to fetch banner settings');
        setSettings(DEFAULT_SETTINGS);
      } finally {
        setLoading(false);
      }
    }

    fetchSettings();
  }, [siteId]);

  return { settings, loading, error };
}
