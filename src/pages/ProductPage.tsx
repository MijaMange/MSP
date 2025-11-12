import { useParams } from "react-router-dom";
import { Helmet } from "react-helmet";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { CTASection } from "@/components/CTASection";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle2, Settings, MessageCircle, Star } from "lucide-react";
import { useSiteContent } from "@/lib/site-content";
import { useProduct } from "@/hooks/useProducts";

function generateProductSchema(product: { name: string; description: string; category: string }, brandName: string) {
  return {
    "@context": "https://schema.org/",
    "@type": "Product",
    name: product.name,
    description: product.description,
    brand: {
      "@type": "Brand",
      name: brandName,
    },
    category: product.category,
  };
}

const ProductPage = () => {
  const { slug } = useParams();
  const { data } = useSiteContent();
  const { product, loading, error } = useProduct(slug || '', data.site?.id);

  const brandName = data.content?.site?.brand_name || 'Denver Infra';
  
  // Meta tags from product data
  const metaTitle = product?.meta_title || (product ? `${product.name} | ${brandName}` : brandName);
  const metaDescription = product?.meta_description || product?.description?.slice(0, 160) || '';
  const ogTitle = product?.og_title || metaTitle;
  const ogDescription = product?.og_description || metaDescription;
  
  const productSchema = product ? generateProductSchema(product, brandName) : null;
  const canonicalUrl = `${window.location.origin}/product/${slug}`;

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
        <Helmet>
          <title>Product Not Found | {brandName}</title>
          <meta name="robots" content="noindex" />
        </Helmet>
        <Header />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-bold mb-2">Product Not Found</h1>
            <p className="text-muted-foreground">{error || 'The requested product could not be found.'}</p>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Helmet>
        <title>{metaTitle}</title>
        <meta name="description" content={metaDescription} />
        <link rel="canonical" href={canonicalUrl} />
        <meta property="og:title" content={ogTitle} />
        <meta property="og:description" content={ogDescription} />
        <meta property="og:type" content="product" />
        <meta property="og:url" content={canonicalUrl} />
        <meta name="twitter:card" content="summary" />
        <meta name="twitter:title" content={ogTitle} />
        <meta name="twitter:description" content={ogDescription} />
        {productSchema && (
          <script type="application/ld+json">
            {JSON.stringify(productSchema)}
          </script>
        )}
      </Helmet>
      <Header />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-primary/10 via-background to-background py-12">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <div className="inline-flex items-center gap-3 mb-4">
                <span className="text-xs font-semibold text-gray-900 dark:text-gray-900 uppercase tracking-wider bg-gradient-to-r from-yellow to-turquoise px-4 py-1.5 rounded-full shadow-md">
                  {product.name}
                </span>
                <span className="text-xs font-semibold text-gray-900 dark:text-gray-900 uppercase tracking-wider bg-gradient-to-r from-cyan-400 to-teal-400 px-4 py-1.5 rounded-full shadow-md">
                  {product.category}
                </span>
              </div>
              <h1 className="text-4xl md:text-5xl font-bold mb-4">
                {product.product_h1 || product.name}
              </h1>
              <p className="text-xl text-muted-foreground mb-2">
                {product.product_subheading || product.description}
              </p>
              {product.product_setup && (
                <div className="mt-6 p-6 bg-gradient-to-r from-primary/10 via-accent/10 to-primary/10 rounded-xl border border-primary/20 shadow-lg">
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 justify-items-center">
                    {product.product_setup.split(/\d+\./).filter(Boolean).map((item: string, idx: number) => (
                      <div key={idx} className="flex flex-col items-center text-center gap-2 p-3">
                        <span className="bg-gradient-to-r from-yellow to-turquoise text-transparent bg-clip-text font-bold text-2xl">
                          {idx + 1}
                        </span>
                        <span className="text-sm text-foreground font-medium">{item.trim()}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Long Description */}
        {product.product_long_description && (
          <section className="py-8">
            <div className="container mx-auto px-4">
              <div className="max-w-4xl mx-auto">
                <p className="text-lg text-foreground leading-relaxed">
                  {product.product_long_description}
                </p>
              </div>
            </div>
          </section>
        )}

        {/* Content Grid - All Information Cards */}
        <section className="py-12">
          <div className="container mx-auto px-4">
            <div className="max-w-7xl mx-auto">
              <div className="grid lg:grid-cols-2 gap-8">
                
                {/* Product Highlights Card */}
                {Array.isArray(product.product_highlights) && product.product_highlights.length > 0 && (
                  <Card className="bg-gradient-to-br from-primary/5 to-background hover:shadow-lg transition-shadow">
                    <CardHeader>
                      <div className="flex items-center gap-2 mb-2">
                        <CheckCircle2 className="h-6 w-6 text-primary" />
                        <CardTitle className="text-2xl">Product Highlights</CardTitle>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {product.product_highlights.map((highlight: any, index: number) => {
                          const title = typeof highlight === 'object' ? highlight.title : highlight;
                          const description = typeof highlight === 'object' ? highlight.description : '';
                          return (
                            <div key={index} className="flex gap-3">
                              <span className="text-primary text-xl flex-shrink-0">✓</span>
                              <div>
                                <h3 className="font-semibold text-foreground">{title}</h3>
                                {description && <p className="text-sm text-muted-foreground mt-1">{description}</p>}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </CardContent>
                  </Card>
                )}

                {/* Specifications Card */}
                {product.product_specs && (
                  <Card className="bg-gradient-to-br from-secondary/20 to-background hover:shadow-lg transition-shadow">
                    <CardHeader>
                      <div className="flex items-center gap-2 mb-2">
                        <Settings className="h-6 w-6 text-primary" />
                        <CardTitle className="text-2xl">Specifications</CardTitle>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {product.product_specs.split('\n').filter(Boolean).map((spec: string, index: number) => {
                          const gradients = [
                            'bg-gradient-to-r from-primary via-accent to-primary',
                            'bg-gradient-to-r from-accent via-primary to-accent',
                            'bg-gradient-to-br from-primary to-accent',
                            'bg-gradient-to-bl from-accent to-primary',
                          ];
                          const gradientClass = gradients[index % gradients.length];
                          return (
                            <div key={index} className="flex items-start gap-4 p-3 rounded-lg hover:bg-primary/5 transition-colors">
                              <span className={`text-2xl font-bold ${gradientClass} text-transparent bg-clip-text flex-shrink-0`}>
                                {index + 1}
                              </span>
                              <p className="text-lg text-foreground font-medium flex-1 leading-relaxed">{spec.trim()}</p>
                            </div>
                          );
                        })}
                      </div>
                    </CardContent>
                  </Card>
                )}

                {/* FAQ Card */}
                {Array.isArray(product.product_faq) && product.product_faq.length > 0 && (
                  <Card className="bg-gradient-to-br from-accent/10 to-background hover:shadow-lg transition-shadow">
                    <CardHeader>
                      <div className="flex items-center gap-2 mb-2">
                        <MessageCircle className="h-6 w-6 text-primary" />
                        <CardTitle className="text-2xl">Frequently Asked Questions</CardTitle>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-6">
                        {product.product_faq.map((faq: any, index: number) => {
                          const question = typeof faq === 'object' ? faq.question : faq.split(' A: ')[0]?.replace('Q: ', '');
                          const answer = typeof faq === 'object' ? faq.answer : faq.split(' A: ')[1];
                          return (
                            <div key={index}>
                              <h3 className="font-semibold text-foreground mb-2">{question}</h3>
                              <p className="text-muted-foreground text-sm">{answer}</p>
                            </div>
                          );
                        })}
                      </div>
                    </CardContent>
                  </Card>
                )}

                {/* Customer Reviews Card */}
                {(product.product_reviews_1 || product.product_reviews_2 || product.product_reviews_3) && (
                  <Card className="bg-gradient-to-br from-muted/50 to-background hover:shadow-lg transition-shadow">
                    <CardHeader>
                      <div className="flex items-center gap-2 mb-2">
                        <Star className="h-6 w-6 text-primary fill-primary" />
                        <CardTitle className="text-2xl">Customer Reviews</CardTitle>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {product.product_reviews_1 && (
                          <div className="border-l-2 border-primary pl-4">
                            <p className="text-foreground italic">"{product.product_reviews_1}"</p>
                          </div>
                        )}
                        {product.product_reviews_2 && (
                          <div className="border-l-2 border-primary pl-4">
                            <p className="text-foreground italic">"{product.product_reviews_2}"</p>
                          </div>
                        )}
                        {product.product_reviews_3 && (
                          <div className="border-l-2 border-primary pl-4">
                            <p className="text-foreground italic">"{product.product_reviews_3}"</p>
                          </div>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                )}

              </div>
            </div>
          </div>
        </section>

        {/* Trust Section */}
        {(product.product_geo_delivery || product.product_policy_trust) && (
          <section className="py-8 bg-muted/30">
            <div className="container mx-auto px-4">
              <div className="max-w-4xl mx-auto text-center">
                {product.product_geo_delivery && (
                  <p className="text-muted-foreground mb-2">{product.product_geo_delivery}</p>
                )}
                {product.product_policy_trust && (
                  <p className="text-sm text-muted-foreground">{product.product_policy_trust}</p>
                )}
              </div>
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
};

export default ProductPage;
