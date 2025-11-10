import { useParams } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { CTASection } from '@/components/CTASection';
import { useSiteContent } from '@/lib/site-content';
import { getEntry } from '@/lib/site';
import { useState, useEffect } from 'react';
import type { Json } from '@/integrations/supabase/types';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

interface ProductData {
  name: string;
  hero_headline?: string;
  hero_subheadline?: string;
  intro?: string;
  highlights?: string[];
  specs?: Record<string, string>;
  long_html?: string;
  faq?: Array<{ q: string; a: string }>;
  meta_title?: string;
  meta_description?: string;
  og_title?: string;
  og_description?: string;
  canonical?: string;
}

function parseProductData(data: Json): ProductData | null {
  if (typeof data === 'object' && data !== null && !Array.isArray(data)) {
    const obj = data as any;
    return {
      name: obj.name || 'Product',
      hero_headline: obj.hero_headline,
      hero_subheadline: obj.hero_subheadline,
      intro: obj.intro,
      highlights: Array.isArray(obj.highlights) ? obj.highlights : undefined,
      specs: typeof obj.specs === 'object' ? obj.specs : undefined,
      long_html: obj.long_html,
      faq: Array.isArray(obj.faq) ? obj.faq : undefined,
      meta_title: obj.meta_title,
      meta_description: obj.meta_description,
      og_title: obj.og_title,
      og_description: obj.og_description,
      canonical: obj.canonical,
    };
  }
  return null;
}

// Generate JSON-LD structured data
const generateProductSchema = (product: ProductData, siteName: string) => {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.meta_description || product.hero_subheadline || product.intro,
    brand: {
      "@type": "Brand",
      name: siteName
    },
    offers: {
      "@type": "Offer",
      availability: "https://schema.org/InStock",
      url: typeof window !== 'undefined' ? window.location.href : ''
    }
  };
};

export default function ProductPage() {
  const { slug } = useParams<{ slug: string }>();
  const { data: siteData } = useSiteContent();
  const [product, setProduct] = useState<ProductData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchProduct() {
      if (!siteData?.site?.id || !slug) {
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        const entry = await getEntry(siteData.site.id, 'product', slug);
        
        if (entry && entry.data) {
          const parsed = parseProductData(entry.data);
          setProduct(parsed);
        } else {
          setError('Product not found');
        }
      } catch (err) {
        console.error('Error fetching product:', err);
        setError(err instanceof Error ? err.message : 'Failed to fetch product');
      } finally {
        setLoading(false);
      }
    }

    fetchProduct();
  }, [siteData?.site?.id, slug]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-muted-foreground">Loading product...</p>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-4xl font-bold mb-4">Product Not Found</h1>
            <p className="text-muted-foreground">
              {error || 'The product you are looking for does not exist.'}
            </p>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  const siteName = siteData?.content?.site?.brand_name || 'Our Company';
  const pageTitle = product.meta_title || product.hero_headline || product.name;
  const pageDescription = product.meta_description || product.hero_subheadline || product.intro;
  const ogTitle = product.og_title || pageTitle;
  const ogDescription = product.og_description || pageDescription;
  const canonicalUrl = product.canonical || (typeof window !== 'undefined' ? `https://${window.location.hostname}/products/${slug}` : '');
  const productSchema = generateProductSchema(product, siteName);

  return (
    <div className="min-h-screen flex flex-col">
      <Helmet>
        <title>{pageTitle} | {siteName}</title>
        <meta name="description" content={pageDescription || ''} />
        <link rel="canonical" href={canonicalUrl} />
        
        {/* Open Graph */}
        <meta property="og:title" content={ogTitle} />
        <meta property="og:description" content={ogDescription || ''} />
        <meta property="og:type" content="product" />
        <meta property="og:url" content={canonicalUrl} />
        
        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={ogTitle} />
        <meta name="twitter:description" content={ogDescription || ''} />
        
        {/* JSON-LD Structured Data */}
        <script type="application/ld+json">
          {JSON.stringify(productSchema)}
        </script>
      </Helmet>

      <Header />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative py-20 bg-gradient-to-br from-primary/5 via-background to-secondary/5">
          <div className="container">
            <div className="max-w-3xl mx-auto text-center space-y-6">
              <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
                {product.hero_headline || product.name}
              </h1>
              {product.hero_subheadline && (
                <p className="text-xl text-muted-foreground">
                  {product.hero_subheadline}
                </p>
              )}
            </div>
          </div>
        </section>

        {/* Product Intro */}
        {product.intro && (
          <section className="py-12 bg-background">
            <div className="container max-w-3xl">
              <p className="text-lg leading-relaxed">{product.intro}</p>
            </div>
          </section>
        )}

        {/* Product Highlights */}
        {product.highlights && product.highlights.length > 0 && (
          <section className="py-12 bg-muted/30">
            <div className="container max-w-3xl">
              <h2 className="text-2xl font-bold mb-6">Key Features</h2>
              <ul className="space-y-3">
                {product.highlights.map((highlight, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <span className="text-primary mt-1">✓</span>
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}

        {/* Product Specs */}
        {product.specs && Object.keys(product.specs).length > 0 && (
          <section className="py-12 bg-background">
            <div className="container max-w-3xl">
              <h2 className="text-2xl font-bold mb-6">Specifications</h2>
              <dl className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {Object.entries(product.specs).map(([key, value]) => (
                  <div key={key} className="border-b pb-2">
                    <dt className="font-semibold text-sm text-muted-foreground uppercase">{key}</dt>
                    <dd className="mt-1">{value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </section>
        )}

        {/* Long Description */}
        {product.long_html && (
          <section className="py-16 bg-muted/30">
            <div className="container max-w-3xl">
              <div 
                className="prose prose-lg dark:prose-invert max-w-none"
                dangerouslySetInnerHTML={{ __html: product.long_html }}
              />
            </div>
          </section>
        )}

        {/* FAQ Section */}
        {product.faq && product.faq.length > 0 && (
          <section className="py-16 bg-background">
            <div className="container max-w-3xl">
              <h2 className="text-3xl font-bold mb-8 text-center">Frequently Asked Questions</h2>
              <Accordion type="single" collapsible className="w-full">
                {product.faq.map((item, index) => (
                  <AccordionItem key={index} value={`item-${index}`}>
                    <AccordionTrigger className="text-left">
                      {item.q}
                    </AccordionTrigger>
                    <AccordionContent>
                      {item.a}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </section>
        )}

        {/* CTA Section */}
        <CTASection 
          title={`Ready to get started with ${product.name}?`}
          text="Contact us today to learn more about how this solution can benefit your business."
          buttonText="Contact Us"
          buttonHref="/contact"
        />
      </main>

      <Footer />
    </div>
  );
}
