// src/lib/site.ts
import { supabase } from '@/integrations/supabase/client';
import type { Json } from '@/integrations/supabase/types';
import { DENVER_INFRA_SITE_ID, isPreviewEnvironment } from './domain';

export interface Site {
  id: string;
  domain: string;
  brand_name?: string;
  logo_url?: string;
  locale?: string;
}

export interface Entry {
  slug: string;
  data: Json;
}

/**
 * Fetch the active site for the current hostname.
 * In preview: auto-returns Denver Infra site
 * In production: looks up by domain
 */
export async function fetchCurrentSite(hostname: string | null): Promise<Site | null> {
  try {
    // In preview environment: always return Denver Infra site
    if (isPreviewEnvironment()) {
      console.log('🔧 Preview environment detected, using Denver Infra site');
      const { data, error } = await supabase
        .from('sites')
        .select('id, domain, locale')
        .eq('id', DENVER_INFRA_SITE_ID)
        .maybeSingle();

      if (error) {
        console.error('Error fetching Denver Infra site:', error);
        return null;
      }

      return data ? {
        id: data.id,
        domain: data.domain,
        locale: data.locale || undefined,
      } : null;
    }

    // Production: lookup by hostname
    if (!hostname) {
      console.warn('⚠️ No hostname provided for site lookup');
      return null;
    }

    const { data, error } = await supabase
      .from('sites')
      .select('id, domain, locale')
      .eq('domain', hostname)
      .maybeSingle();

    if (error) {
      console.error('Error fetching site:', error);
      return null;
    }

    if (!data) {
      console.warn(`⚠️ No site found for domain: ${hostname}`);
      return null;
    }

    return {
      id: data.id,
      domain: data.domain,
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
