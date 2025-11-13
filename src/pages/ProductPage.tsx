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
              <div className="inline-flex items-center gap-3 mb-6">
                <span className="text-xs font-bold text-white uppercase tracking-wider bg-gradient-to-r from-teal-400 to-cyan-400 px-4 py-2 rounded-full shadow-lg">
                  {product.name}
                </span>
                <span className="text-xs font-bold text-white uppercase tracking-wider bg-gradient-to-r from-purple-500 to-pink-500 px-4 py-2 rounded-full shadow-lg">
                  {product.category}
                </span>
              </div>
              <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-teal-400 via-cyan-400 to-teal-400 bg-clip-text text-transparent">
                {product.product_h1 || product.name}
              </h1>
              <p className="text-xl text-muted-foreground mb-4">
                {product.product_subheading || product.description}
              </p>
              
              {/* Setup/Availability */}
              {product.product_setup && (
                <p className="text-sm text-primary font-medium">
                  {product.product_setup}
                </p>
              )}
            </div>
          </div>
        </section>

        {/* Trust Icons Row */}
        {product.product_icons && (
          <section className="py-8 border-y bg-muted/30">
            <div className="container mx-auto px-4">
              <div className="max-w-5xl mx-auto">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {JSON.parse(product.product_icons).map((icon: string, index: number) => (
                    <div key={index} className="text-center">
                      <p className="text-sm font-semibold text-foreground">{icon}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>
        )}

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
                <div className="grid md:grid-cols-2 gap-8">
                
                {/* Product Highlights Card */}
                {Array.isArray(product.product_highlights) && product.product_highlights.length > 0 && (
                  <Card className="relative overflow-hidden border-2 border-teal-400/30 bg-gradient-to-br from-teal-400/5 via-background to-cyan-400/5 hover:shadow-xl hover:shadow-teal-400/10 transition-all duration-300 hover:-translate-y-1">
                    <CardHeader className="border-b border-teal-400/20 bg-gradient-to-r from-teal-400/10 to-cyan-400/10">
                      <div className="flex items-center gap-3 mb-2">
                        <div className="p-2 rounded-full bg-gradient-to-r from-teal-400 to-cyan-400">
                          <CheckCircle2 className="h-5 w-5 text-white" />
                        </div>
                        <CardTitle className="text-2xl bg-gradient-to-r from-teal-400 to-cyan-400 bg-clip-text text-transparent font-bold">Product Highlights</CardTitle>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {product.product_highlights.map((highlight: any, index: number) => {
                          const title = typeof highlight === 'object' ? highlight.title : highlight;
                          const description = typeof highlight === 'object' ? highlight.description : '';
                          return (
                            <div key={index} className="flex gap-4 p-3 rounded-lg bg-card/50 border border-teal-400/20 hover:border-teal-400/40 transition-colors">
                              <span className="text-teal-400 text-2xl flex-shrink-0 font-bold">✓</span>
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
                  <Card className="relative overflow-hidden border-2 border-purple-500/30 bg-gradient-to-br from-purple-500/5 via-background to-pink-500/5 hover:shadow-xl hover:shadow-purple-500/10 transition-all duration-300 hover:-translate-y-1">
                    <CardHeader className="border-b border-purple-500/20 bg-gradient-to-r from-purple-500/10 to-pink-500/10">
                      <div className="flex items-center gap-3 mb-2">
                        <div className="p-2 rounded-full bg-gradient-to-r from-purple-500 to-pink-500">
                          <Settings className="h-5 w-5 text-white" />
                        </div>
                        <CardTitle className="text-2xl bg-gradient-to-r from-purple-500 to-pink-500 bg-clip-text text-transparent font-bold">Specifications</CardTitle>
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
                            <div key={index} className="flex items-start gap-4 p-3 rounded-lg bg-card/50 border border-purple-500/20 hover:border-purple-500/40 transition-colors">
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
                  <Card className="relative overflow-hidden border-2 border-cyan-400/30 bg-gradient-to-br from-cyan-400/5 via-background to-blue-500/5 hover:shadow-xl hover:shadow-cyan-400/10 transition-all duration-300 hover:-translate-y-1">
                    <CardHeader className="border-b border-cyan-400/20 bg-gradient-to-r from-cyan-400/10 to-blue-500/10">
                      <div className="flex items-center gap-3 mb-2">
                        <div className="p-2 rounded-full bg-gradient-to-r from-cyan-400 to-blue-500">
                          <MessageCircle className="h-5 w-5 text-white" />
                        </div>
                        <CardTitle className="text-2xl bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent font-bold">Frequently Asked Questions</CardTitle>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-6">
                        {product.product_faq.map((faq: any, index: number) => {
                          const question = typeof faq === 'object' ? faq.question : faq.split(' A: ')[0]?.replace('Q: ', '');
                          const answer = typeof faq === 'object' ? faq.answer : faq.split(' A: ')[1];
                          return (
                            <div key={index} className="p-4 rounded-lg bg-card/50 border border-cyan-400/20 hover:border-cyan-400/40 transition-colors">
                              <h3 className="font-bold text-lg text-foreground mb-3 flex items-start gap-2">
                                <span className="text-cyan-400 text-xl">Q:</span>
                                {question}
                              </h3>
                              <p className="text-muted-foreground pl-7">{answer}</p>
                            </div>
                          );
                        })}
                      </div>
                    </CardContent>
                  </Card>
                )}

                {/* Customer Reviews Card */}
                {(product.product_reviews_1 || product.product_reviews_2 || product.product_reviews_3) && (
                  <Card className="relative overflow-hidden border-2 border-amber-400/30 bg-gradient-to-br from-amber-400/5 via-background to-orange-500/5 hover:shadow-xl hover:shadow-amber-400/10 transition-all duration-300 hover:-translate-y-1">
                    <CardHeader className="border-b border-amber-400/20 bg-gradient-to-r from-amber-400/10 to-orange-500/10">
                      <div className="flex items-center gap-3 mb-2">
                        <div className="p-2 rounded-full bg-gradient-to-r from-amber-400 to-orange-500">
                          <Star className="h-5 w-5 text-white fill-white" />
                        </div>
                        <CardTitle className="text-2xl bg-gradient-to-r from-amber-400 to-orange-500 bg-clip-text text-transparent font-bold">Customer Reviews</CardTitle>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {product.product_reviews_1 && (
                          <div className="p-4 rounded-lg bg-card/50 border-l-4 border-amber-400 shadow-sm">
                            <div className="flex gap-1 mb-2">
                              {[...Array(5)].map((_, i) => (
                                <Star key={i} className="h-4 w-4 text-amber-400 fill-amber-400" />
                              ))}
                            </div>
                            <p className="text-foreground italic leading-relaxed">"{product.product_reviews_1}"</p>
                          </div>
                        )}
                        {product.product_reviews_2 && (
                          <div className="p-4 rounded-lg bg-card/50 border-l-4 border-amber-400 shadow-sm">
                            <div className="flex gap-1 mb-2">
                              {[...Array(5)].map((_, i) => (
                                <Star key={i} className="h-4 w-4 text-amber-400 fill-amber-400" />
                              ))}
                            </div>
                            <p className="text-foreground italic leading-relaxed">"{product.product_reviews_2}"</p>
                          </div>
                        )}
                        {product.product_reviews_3 && (
                          <div className="p-4 rounded-lg bg-card/50 border-l-4 border-amber-400 shadow-sm">
                            <div className="flex gap-1 mb-2">
                              {[...Array(5)].map((_, i) => (
                                <Star key={i} className="h-4 w-4 text-amber-400 fill-amber-400" />
                              ))}
                            </div>
                            <p className="text-foreground italic leading-relaxed">"{product.product_reviews_3}"</p>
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
