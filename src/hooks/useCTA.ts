import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';

export interface CTAContent {
  title: string;
  description: string;
  button_text: string;
}

export function useCTA(slug: string, siteId?: string) {
  const [cta, setCTA] = useState<CTAContent | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchCTA() {
      try {
        setLoading(true);
        let query = supabase
          .from('entries' as any)
          .select('content')
          .eq('entry_kind', 'cta')
          .eq('slug', slug);

        if (siteId) {
          query = query.eq('site_id', siteId);
        }

        const { data, error: fetchError } = await query.maybeSingle();

        if (fetchError) throw fetchError;

        if (data && 'content' in data && data.content) {
          setCTA(data.content as CTAContent);
        } else {
          setCTA(null);
        }
      } catch (err) {
        console.error('Error fetching CTA:', err);
        setCTA(null);
      } finally {
        setLoading(false);
      }
    }

    if (!slug) {
      setLoading(false);
      return;
    }

    fetchCTA();
  }, [slug, siteId]);

  return { cta, loading };
}
