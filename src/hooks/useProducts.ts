// src/hooks/useProducts.ts
import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';

export interface Product {
  id: string;
  site_id: string;
  category: string;
  name: string;
  slug: string;
  description: string;
  long_description?: string;
  features: string[];
  bullet_points?: string[];
  faq?: Array<{ question: string; answer: string }>;
  is_featured: boolean;
  sort_order: number;
  meta_title?: string;
  meta_description?: string;
  og_title?: string;
  og_description?: string;
  cta_text?: string;
  cta_url?: string;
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
        let query = (supabase as any)
          .from('products')
          .select('*');

        if (options.siteId) {
          query = query.eq('site_id', options.siteId);
        }

        if (options.category) {
          query = query.eq('category', options.category);
        }

        if (options.featured !== undefined) {
          query = query.eq('is_featured', options.featured);
        }

        const { data, error: fetchError } = await query.order('sort_order', { ascending: true });

        if (fetchError) throw fetchError;

        // Map database columns to Product interface
        const mappedProducts = (data || []).map((row: any) => ({
          id: row.id,
          site_id: row.site_id,
          slug: row.slug,
          category: row.category || '',
          name: row.product_name || '',
          description: row.description || '',
          long_description: row.product_long_description,
          features: row.product_features || [],
          bullet_points: row.product_highlights || [],
          faq: row.product_faq || [],
          is_featured: row.is_featured || false,
          sort_order: row.sort_order || 0,
          meta_title: row.product_meta_title,
          meta_description: row.product_meta_description,
          og_title: row.product_og_title,
          og_description: row.product_og_description,
          cta_text: row.cta_text,
          cta_url: row.cta_url,
        } as Product));

        setProducts(mappedProducts);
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
        let query = (supabase as any)
          .from('products')
          .select('*')
          .eq('slug', slug);

        if (siteId) {
          query = query.eq('site_id', siteId);
        }

        const { data, error: fetchError } = await query.maybeSingle();

        if (fetchError) throw fetchError;

        if (data) {
          setProduct({
            id: data.id,
            site_id: data.site_id,
            slug: data.slug,
            category: data.category || '',
            name: data.product_name || '',
            description: data.description || '',
            long_description: data.product_long_description,
            features: data.product_features || [],
            bullet_points: data.product_highlights || [],
            faq: data.product_faq || [],
            is_featured: data.is_featured || false,
            sort_order: data.sort_order || 0,
            meta_title: data.product_meta_title,
            meta_description: data.product_meta_description,
            og_title: data.product_og_title,
            og_description: data.product_og_description,
            cta_text: data.cta_text,
            cta_url: data.cta_url,
          });
        } else {
          setProduct(null);
        }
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
