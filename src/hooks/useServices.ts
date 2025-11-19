import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';

// Service interface (matches products table schema)
export interface Service {
  id: string;
  site_id: string;
  name: string;
  slug: string;
  brand?: string;
  category?: string;
  description?: string;
  features?: string[];
  is_featured?: boolean;
  sort_order?: number;
  company_url?: string;
  banner_image_url?: string;
  
  // Extended fields from CSV structure
  product_h1?: string;
  product_subheading?: string;
  product_setup?: string;
  product_icons?: string;
  product_alt_texts?: string;
  product_video?: string;
  product_highlights?: Array<{ title: string; description: string }>;
  product_specs?: string;
  product_long_description?: string;
  product_faq?: Array<{ question: string; answer: string }>;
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
}

export interface UseServicesOptions {
  siteId?: string;
  category?: string;
  featured?: boolean;
}

export function useServices(options: UseServicesOptions = {}): {
  services: Service[];
  loading: boolean;
  error: string | null;
} {
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!options.siteId) {
      setServices([]);
      setLoading(false);
      return;
    }

    async function fetchServices() {
      try {
        setLoading(true);
        let query = supabase
          .from('products')
          .select('*')
          .eq('site_id', options.siteId!)
          .order('sort_order', { ascending: true });

        if (options.category) {
          query = query.eq('category', options.category);
        }

        if (options.featured !== undefined) {
          query = query.eq('is_featured', options.featured);
        }

        const { data, error: fetchError } = await query;

        if (fetchError) throw fetchError;

        setServices((data || []) as Service[]);
        setError(null);
      } catch (err) {
        console.error('Error fetching services:', err);
        setError(err instanceof Error ? err.message : 'Failed to fetch services');
        setServices([]);
      } finally {
        setLoading(false);
      }
    }

    fetchServices();
  }, [options.siteId, options.category, options.featured]);

  return { services, loading, error };
}

export function useService(slug: string, siteId?: string): {
  service: Service | null;
  loading: boolean;
  error: string | null;
} {
  const [service, setService] = useState<Service | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!slug || !siteId) {
      setService(null);
      setLoading(false);
      return;
    }

    async function fetchService() {
      try {
        setLoading(true);
        const { data, error: fetchError } = await supabase
          .from('products')
          .select('*')
          .eq('site_id', siteId)
          .eq('slug', slug)
          .single();

        if (fetchError) throw fetchError;

        setService(data as Service);
        setError(null);
      } catch (err) {
        console.error('Error fetching service:', err);
        setError(err instanceof Error ? err.message : 'Failed to fetch service');
        setService(null);
      } finally {
        setLoading(false);
      }
    }

    fetchService();
  }, [slug, siteId]);

  return { service, loading, error };
}
