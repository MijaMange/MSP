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
        let query = supabase
          .from('entries')
          .select('*')
          .eq('kind', 'product');

        if (options.siteId) {
          query = query.eq('site_id', options.siteId);
        }

        const { data, error: fetchError } = await query;

        if (fetchError) throw fetchError;

        // Parse data from JSON entries
        const parsedProducts = (data || []).map((entry: any) => {
          const productData = typeof entry.data === 'string' 
            ? JSON.parse(entry.data) 
            : entry.data || {};
          
          return {
            id: entry.id,
            site_id: entry.site_id,
            slug: entry.slug,
            category: productData.category || '',
            name: productData.name || productData.title || '',
            description: productData.description || '',
            long_description: productData.long_description || productData.product_long_description,
            features: productData.features || [],
            bullet_points: productData.bullet_points || productData.product_highlights || [],
            faq: productData.faq || productData.product_faq || [],
            is_featured: productData.is_featured || false,
            sort_order: productData.sort_order || 0,
            meta_title: productData.meta_title || productData.product_meta_title,
            meta_description: productData.meta_description || productData.product_meta_description,
            og_title: productData.og_title || productData.product_og_title,
            og_description: productData.og_description || productData.product_og_description,
            cta_text: productData.cta_text,
            cta_url: productData.cta_url,
          } as Product;
        });

        // Apply filters
        let filtered = parsedProducts;
        if (options.category) {
          filtered = filtered.filter(p => p.category === options.category);
        }
        if (options.featured !== undefined) {
          filtered = filtered.filter(p => p.is_featured === options.featured);
        }

        // Sort by sort_order
        filtered.sort((a, b) => a.sort_order - b.sort_order);

        setProducts(filtered);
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
          .from('entries')
          .select('*')
          .eq('kind', 'product')
          .eq('slug', slug);

        if (siteId) {
          query = query.eq('site_id', siteId);
        }

        const { data, error: fetchError } = await query.maybeSingle();

        if (fetchError) throw fetchError;

        if (data) {
          const productData = typeof data.data === 'string' 
            ? JSON.parse(data.data) 
            : data.data || {};

          setProduct({
            id: data.id,
            site_id: data.site_id,
            slug: data.slug,
            category: productData.category || '',
            name: productData.name || productData.title || '',
            description: productData.description || '',
            long_description: productData.long_description || productData.product_long_description,
            features: productData.features || [],
            bullet_points: productData.bullet_points || productData.product_highlights || [],
            faq: productData.faq || productData.product_faq || [],
            is_featured: productData.is_featured || false,
            sort_order: productData.sort_order || 0,
            meta_title: productData.meta_title || productData.product_meta_title,
            meta_description: productData.meta_description || productData.product_meta_description,
            og_title: productData.og_title || productData.product_og_title,
            og_description: productData.og_description || productData.product_og_description,
            cta_text: productData.cta_text,
            cta_url: productData.cta_url,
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
