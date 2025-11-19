// src/hooks/useServices.ts
import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';

export interface Service {
  id: string;
  site_id: string;
  slug: string;
  name: string;
  brand?: string;
  category: string;
  description: string;
  features: any; // jsonb
  is_featured: boolean;
  sort_order: number;
  
  // Extended fields from CSV structure
  product_h1?: string;
  product_subheading?: string;
  product_subheading_2?: string;
  product_setup?: string;
  product_logo?: string;
  product_icons?: string;
  product_alt_texts?: string;
  product_video?: string;
  product_highlights?: string[];
  product_specs?: string;
  product_long_description?: string;
  product_faq?: string[];
  product_reviews_1?: string;
  product_reviews_2?: string;
  product_reviews_3?: string;
  product_related?: string;
  product_geo_delivery?: string;
  product_policy_trust?: string;
  meta_title?: string;
  meta_description?: string;
  og_title?: string;
  og_description?: string;
  company_url?: string;
}

export interface UseServicesOptions {
  siteId?: string;
  category?: string;
  featured?: boolean;
}

export function useServices(options: UseServicesOptions = {}) {
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchServices() {
      try {
        setLoading(true);
        let query = supabase
          .from('products' as any)
          .select('*')
          .order('sort_order', { ascending: true, nullsFirst: false })
          .order('name', { ascending: true });

        if (options.siteId) {
          query = query.eq('site_id', options.siteId);
        }

        if (options.category) {
          query = query.eq('category', options.category);
        }

        if (options.featured !== undefined) {
          query = query.eq('is_featured', options.featured);
        }

        const { data, error: fetchError } = await query;

        if (fetchError) throw fetchError;

        setServices((data as any) || []);
        setError(null);
      } catch (err) {
        console.error('Error fetching services:', err);
        setError(err instanceof Error ? err.message : 'Failed to fetch services');
      } finally {
        setLoading(false);
      }
    }

    fetchServices();
  }, [options.siteId, options.category, options.featured]);

  return { services, loading, error };
}

export function useService(slug: string, siteId?: string) {
  const [service, setService] = useState<Service | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchService() {
      try {
        setLoading(true);
        let query = supabase
          .from('products' as any)
          .select('*')
          .eq('slug', slug);

        if (siteId) {
          query = query.eq('site_id', siteId);
        }

        const { data, error: fetchError } = await query.maybeSingle();

        if (fetchError) throw fetchError;

        setService(data as any);
        setError(null);
      } catch (err) {
        console.error('Error fetching service:', err);
        setError(err instanceof Error ? err.message : 'Failed to fetch service');
      } finally {
        setLoading(false);
      }
    }

    if (!slug) {
      setLoading(false);
      return;
    }

    fetchService();
  }, [slug, siteId]);

  return { service, loading, error };
}
