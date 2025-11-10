// src/pages/ProductPage.tsx
import { useParams } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Check, Star } from 'lucide-react';
import { useProduct } from '@/hooks/useProducts';
import { useProductBanners } from '@/hooks/useProductBanners';
import { useSiteContent } from '@/lib/site-content';
import { generateProductSchema, generateUniqueCopy } from '@/lib/contentGenerator';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';

const ProductPage = () => {
  const { slug } = useParams<{ slug: string }>();
  const { data: siteData } = useSiteContent();
  const { product, loading, error } = useProduct(slug || '', siteData?.site?.id);
  const banners = useProductBanners(product, siteData?.site?.domain);

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 flex items-center justify-center">
          <p className="text-muted-foreground">Loading product...</p>
        </main>
        <Footer />
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-4xl font-bold mb-4">Product Not Found</h1>
            <p className="text-muted-foreground mb-8">The product you're looking for doesn't exist.</p>
            <Button asChild>
              <a href="/products">Browse All Products</a>
            </Button>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  // Generate unique copy and SEO data
  const site = siteData?.site ? { domain: siteData.site.domain } : null;
  const uniqueCopy = generateUniqueCopy(product, site || { domain: '' });
  const schema = generateProductSchema(product, site || { domain: '' });

  // SEO data with fallbacks
  const metaTitle = product.meta_title || uniqueCopy.headline || product.name;
  const metaDescription = product.meta_description || uniqueCopy.metaDescription || product.description;
  const ogTitle = product.og_title || metaTitle;
  const ogDescription = product.og_description || metaDescription;
  const canonicalUrl = `https://${siteData?.site?.domain || ''}/products/${product.slug}`;

  return (
    <div className="min-h-screen flex flex-col">
      <Helmet>
        <title>{metaTitle}</title>
        <meta name="description" content={metaDescription} />
        <link rel="canonical" href={canonicalUrl} />
        
        {/* Open Graph */}
        <meta property="og:title" content={ogTitle} />
        <meta property="og:description" content={ogDescription} />
        <meta property="og:type" content="product" />
        <meta property="og:url" content={canonicalUrl} />
        
        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={ogTitle} />
        <meta name="twitter:description" content={ogDescription} />
        
        {/* JSON-LD Schema */}
        <script type="application/ld+json">
          {JSON.stringify(schema)}
        </script>
      </Helmet>

      <Header />
      
      <main className="flex-1">
        {/* Hero Section with Banner */}
        <section className="relative bg-gradient-to-br from-primary/10 via-background to-secondary/10 py-20">
          <div className="container mx-auto px-6 md:px-12 lg:px-16">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              {/* Left: Product Info */}
              <div>
                <Badge variant="secondary" className="mb-4">{product.category}</Badge>
                <h1 className="text-4xl md:text-5xl font-bold mb-4">{product.name}</h1>
                <p className="text-lg text-muted-foreground mb-6">{product.description}</p>
                
                {/* Features */}
                {product.features && product.features.length > 0 && (
                  <ul className="space-y-3 mb-8">
                    {product.features.slice(0, 4).map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <Check className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                )}

                <Button size="lg" asChild>
                  <a href={product.cta_url || '/contact'}>
                    {product.cta_text || 'Get Started'}
                  </a>
                </Button>
              </div>

              {/* Right: Banner Carousel */}
              <div className="relative">
                {banners.length > 1 ? (
                  <Carousel
                    opts={{
                      align: 'start',
                      loop: true,
                    }}
                  >
                    <CarouselContent>
                      {banners.map((banner, index) => (
                        <CarouselItem key={index}>
                          <div className="aspect-[16/9] bg-white rounded-lg overflow-hidden shadow-lg">
                            <img
                              src={banner}
                              alt={`${product.name} banner ${index + 1}`}
                              className="w-full h-full object-cover"
                            />
                          </div>
                        </CarouselItem>
                      ))}
                    </CarouselContent>
                    <CarouselPrevious />
                    <CarouselNext />
                  </Carousel>
                ) : (
                  <div className="aspect-[16/9] bg-white rounded-lg overflow-hidden shadow-lg">
                    <img
                      src={banners[0]}
                      alt={`${product.name} banner`}
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Long Description */}
        {product.long_description && (
          <section className="py-16 bg-background">
            <div className="container mx-auto px-6 md:px-12 lg:px-16 max-w-4xl">
              <div 
                className="prose prose-slate dark:prose-invert max-w-none"
                dangerouslySetInnerHTML={{ __html: product.long_description }}
              />
            </div>
          </section>
        )}

        {/* FAQ Section */}
        {product.faq && product.faq.length > 0 && (
          <section className="py-16 bg-muted/30">
            <div className="container mx-auto px-6 md:px-12 lg:px-16 max-w-4xl">
              <h2 className="text-3xl font-bold mb-8 text-center">Frequently Asked Questions</h2>
              <div className="space-y-6">
                {product.faq.map((item, idx) => (
                  <Card key={idx}>
                    <CardContent className="pt-6">
                      <h3 className="text-lg font-semibold mb-2">{item.question}</h3>
                      <p className="text-muted-foreground">{item.answer}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* CTA Section */}
        <section className="py-16 bg-primary/5">
          <div className="container mx-auto px-6 md:px-12 lg:px-16 text-center">
            <h2 className="text-3xl font-bold mb-4">Ready to get started with {product.name}?</h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              Contact us today to learn how {product.name} can transform your business.
            </p>
            <Button size="lg" asChild>
              <a href="/contact">Contact Us</a>
            </Button>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default ProductPage;
