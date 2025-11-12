// src/hooks/useProducts.ts
import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';

export interface Product {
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
  product_setup?: string;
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
}

export interface UseProductsOptions {
  siteId?: string;
  category?: string;
  featured?: boolean;
}

export function useProducts(options: UseProductsOptions = {}) {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchProducts() {
      try {
        setLoading(true);
        let query = supabase
          .from('products' as any)
          .select('*')
          .order('sort_order', { ascending: true });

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

        setProducts((data as any) || []);
        setError(null);
      } catch (err) {
        console.error('Error fetching products:', err);
        setError(err instanceof Error ? err.message : 'Failed to fetch products');
      } finally {
        setLoading(false);
      }
    }

    fetchProducts();
  }, [options.siteId, options.category, options.featured]);

  return { products, loading, error };
}

export function useProduct(slug: string, siteId?: string) {
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchProduct() {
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

        setProduct(data as any);
        setError(null);
      } catch (err) {
        console.error('Error fetching product:', err);
        setError(err instanceof Error ? err.message : 'Failed to fetch product');
      } finally {
        setLoading(false);
      }
    }

    if (slug) {
      fetchProduct();
    }
  }, [slug, siteId]);

  return { product, loading, error };
}
