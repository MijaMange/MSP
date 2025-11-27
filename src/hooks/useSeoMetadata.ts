import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';

export interface SeoMetadata {
  route: string;
  title: string | null;
  description: string | null;
  og_title: string | null;
  og_description: string | null;
  og_image_url: string | null;
  twitter_title: string | null;
  twitter_description: string | null;
  twitter_image: string | null;
  canonical_url: string | null;
  structured_data: any | null;
}

export function useSeoMetadata(route: string) {
  const { data: seo, isLoading: loading, error } = useQuery({
    queryKey: ['seo-metadata', route],
    queryFn: async () => {
      if (!route) return null;
      
      const { data, error } = await (supabase as any)
        .from('seo_metadata_denverinfra')
        .select('*')
        .eq('route', route)
        .maybeSingle();

      if (error) {
        console.error('Error fetching SEO metadata:', error);
        return null;
      }

      return data as SeoMetadata | null;
    },
    enabled: !!route,
  });

  return { seo, loading, error };
}
