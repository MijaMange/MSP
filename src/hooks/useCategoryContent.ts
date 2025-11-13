// src/hooks/useCategoryContent.ts
import { useState, useEffect } from 'react';
import { getEntries } from '@/lib/site';

export interface CategoryFAQ {
  question: string;
  answer: string;
}

export interface CategoryBreadcrumb {
  label: string;
  href: string;
}

export interface CategoryContent {
  slug: string;
  title: string;
  intro: string;
  longDescription: string;
  faq: CategoryFAQ[];
  breadcrumbs: CategoryBreadcrumb[];
  ogTitle?: string;
  ogDescription?: string;
  metaTitle?: string;
  metaDescription?: string;
  ctaLabel?: string;
  ctaHref?: string;
}

export function useCategoryContent(siteId: string, categorySlug: string) {
  const [content, setContent] = useState<CategoryContent | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchCategoryContent() {
      if (!siteId || !categorySlug) {
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        const entries = await getEntries(siteId, 'category');
        
        const categoryEntry = entries.find(
          (entry) => entry.slug === categorySlug
        );

        if (categoryEntry && categoryEntry.data) {
          const data = typeof categoryEntry.data === 'object' && categoryEntry.data !== null 
            ? categoryEntry.data as any 
            : {};
          
          setContent({
            slug: categoryEntry.slug,
            title: data.title || '',
            intro: data.body || '',
            longDescription: data.long_description || '',
            faq: data.faq || [],
            breadcrumbs: data.breadcrumbs || [],
            ogTitle: data.og_title,
            ogDescription: data.og_description,
            metaTitle: data.meta_title,
            metaDescription: data.meta_description,
            ctaLabel: data.cta_label,
            ctaHref: data.cta_href,
          });
        } else {
          setContent(null);
        }
        
        setError(null);
      } catch (err) {
        console.error('Error fetching category content:', err);
        setError(err instanceof Error ? err.message : 'Failed to fetch category content');
        setContent(null);
      } finally {
        setLoading(false);
      }
    }

    fetchCategoryContent();
  }, [siteId, categorySlug]);

  return { content, loading, error };
}
