// src/hooks/useProducts.ts
import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';

export interface Product {
  id: string;
  site_id: string;
  category_id?: string;
  brand?: string;
  name: string;
  slug: string;
  status?: string;
  product_h1?: string;
  product_subheading?: string;
  description: string; // Mapped from product_subheading
  long_description?: string; // Mapped from product_long_description
  features: string[]; // Mapped from product_highlights
  bullet_points?: string[];
  faq?: Array<{ question: string; answer: string }>;
  category: string; // Will need to join or use a default
  is_featured: boolean; // Derived from status or default
  sort_order: number; // Default ordering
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
        const mappedProducts = (data || []).map((row: any, index: number) => ({
          id: row.id,
          site_id: row.site_id,
          category_id: row.category_id,
          brand: row.brand,
          slug: row.slug,
          status: row.status,
          product_h1: row.product_h1,
          product_subheading: row.product_subheading,
          // Map to expected interface fields
          name: row.name || '',
          category: row.brand || 'General', // Use brand as category for now
          description: row.product_subheading || '',
          long_description: row.product_long_description,
          features: Array.isArray(row.product_highlights) ? row.product_highlights : [],
          bullet_points: Array.isArray(row.product_highlights) ? row.product_highlights : [],
          faq: Array.isArray(row.product_faq) ? row.product_faq : [],
          is_featured: row.status === 'active', // Consider active products as featured
          sort_order: index, // Use array index as sort order
          meta_title: row.meta_title,
          meta_description: row.meta_description,
          og_title: row.og_title,
          og_description: row.og_description,
          cta_text: undefined,
          cta_url: undefined,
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
            category_id: data.category_id,
            brand: data.brand,
            slug: data.slug,
            status: data.status,
            product_h1: data.product_h1,
            product_subheading: data.product_subheading,
            // Map to expected interface
            name: data.name || '',
            category: data.brand || 'General',
            description: data.product_subheading || '',
            long_description: data.product_long_description,
            features: Array.isArray(data.product_highlights) ? data.product_highlights : [],
            bullet_points: Array.isArray(data.product_highlights) ? data.product_highlights : [],
            faq: Array.isArray(data.product_faq) ? data.product_faq : [],
            is_featured: data.status === 'active',
            sort_order: 0,
            meta_title: data.meta_title,
            meta_description: data.meta_description,
            og_title: data.og_title,
            og_description: data.og_description,
            cta_text: undefined,
            cta_url: undefined,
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
