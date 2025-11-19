import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';

export interface HeroCTAContent {
  button_text: string;
}

export function useHeroCTA(slug: string, siteId?: string) {
  const [heroCta, setHeroCta] = useState<HeroCTAContent | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchHeroCTA() {
      try {
        setLoading(true);
        let query = supabase
          .from('entries' as any)
          .select('data')
          .eq('kind', 'hero_cta')
          .eq('slug', slug);

        if (siteId) {
          query = query.eq('site_id', siteId);
        }

        const { data, error: fetchError } = await query.maybeSingle();

        if (fetchError) throw fetchError;

        if (data && 'data' in data && data.data) {
          setHeroCta(data.data as HeroCTAContent);
        } else {
          setHeroCta(null);
        }
      } catch (err) {
        console.error('Error fetching Hero CTA:', err);
        setHeroCta(null);
      } finally {
        setLoading(false);
      }
    }

    if (!slug) {
      setLoading(false);
      return;
    }

    fetchHeroCTA();
  }, [slug, siteId]);

  return { heroCta, loading };
}
