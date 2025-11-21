// src/lib/site.ts
import { supabase } from '@/integrations/supabase/client';
import type { Json } from '@/integrations/supabase/types';

export interface Site {
  id: string;
  domain: string;
  product?: string;
  locale?: string;
}

export interface Entry {
  slug: string;
  data: Json;
  weight?: number | null;
  active?: boolean | null;
}

/**
 * Fetch site by domain from actual schema: public.sites(id, domain, product, locale)
 * Fallback to Denver Infra in preview if no site found
 */
export async function fetchCurrentSite(domain: string): Promise<Site | null> {
  if (!supabase) {
    console.warn('Supabase not connected');
    return null;
  }

  // Strip www. prefix to normalize domain lookup
  const normalizedDomain = domain.trim().toLowerCase().replace(/^www\./, '');

  try {
    const { data, error } = await supabase
      .from('sites')
      .select('id, domain, product, locale')
      .eq('domain', normalizedDomain)
      .maybeSingle();

    if (error) {
      console.error('Error fetching site:', error.message);
      return null;
    }

    if (!data) {
      console.warn(`No site found for domain: ${normalizedDomain}`);
      return null;
    }

    console.log('✅ Site loaded:', data);
    return {
      id: data.id,
      domain: data.domain,
      product: data.product || undefined,
      locale: data.locale || undefined,
    };
  } catch (err) {
    console.error('Unexpected error fetching site:', err);
    return null;
  }
}

/**
 * Fetch entries for a site by kind
 */
export async function getEntries(siteId: string, kind: string): Promise<Entry[]> {
  try {
    const { data, error } = await supabase
      .from('entries')
      .select('slug, data')
      .eq('site_id', siteId)
      .eq('kind', kind as any); // Type cast to avoid enum issues

    if (error) {
      console.error(`Error fetching entries (kind=${kind}):`, error);
      return [];
    }

    return data || [];
  } catch (err) {
    console.error(`Unexpected error fetching entries (kind=${kind}):`, err);
    return [];
  }
}

/**
 * Fetch a single entry by kind and slug
 */
export async function getEntry(
  siteId: string,
  kind: string,
  slug: string
): Promise<Entry | null> {
  try {
    const { data, error } = await supabase
      .from('entries')
      .select('slug, data')
      .eq('site_id', siteId)
      .eq('kind', kind as any) // Type cast to avoid enum issues
      .eq('slug', slug)
      .maybeSingle();

    if (error) {
      console.error(`Error fetching entry (kind=${kind}, slug=${slug}):`, error);
      return null;
    }

    return data;
  } catch (err) {
    console.error(`Unexpected error fetching entry (kind=${kind}, slug=${slug}):`, err);
    return null;
  }
}
