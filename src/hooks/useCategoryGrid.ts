import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';

export interface CategoryGridItem {
  id: string;
  title: string;
  description: string;
  icon_name?: string;
  href: string;
  sort_order?: number;
}

export const useCategoryGrid = (siteId?: string) => {
  const [categories, setCategories] = useState<CategoryGridItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchCategories = async () => {
      if (!siteId) {
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        const { data, error: fetchError } = await supabase
          .from('entries')
          .select('data')
          .eq('site_id', siteId)
          .eq('kind', 'settings')
          .eq('slug', 'category_grid')
          .maybeSingle();

        if (fetchError) throw fetchError;

        if (data?.data && Array.isArray((data.data as any).categories)) {
          setCategories((data.data as any).categories);
        }
        setError(null);
      } catch (err: any) {
        console.error('Error fetching category grid:', err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchCategories();
  }, [siteId]);

  return { categories, loading, error };
};
