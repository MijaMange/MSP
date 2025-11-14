import { useParams, Link } from "react-router-dom";
import { Helmet } from "react-helmet";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { CTASection } from "@/components/CTASection";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle2, Settings, MessageCircle, Star, Package } from "lucide-react";
import { useSiteContent } from "@/lib/site-content";
import { useProduct, useProducts } from "@/hooks/useProducts";
import { getProductLogo } from "@/lib/productLogos";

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

  const { products: allProducts } = useProducts({ siteId: data.site?.id });
  
  const brandName = data.content?.site?.brand_name || data.content?.header?.brandName || 'Denver Infra';
  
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
        {/* Hero Background Section */}
        <section className="relative py-12 overflow-hidden bg-background">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-background" />
          
          <div className="container mx-auto px-4 relative z-10">
            {/* Product Header - Above cards */}
            <div className="max-w-4xl mx-auto mb-8">
              {/* Product badges - Top left */}
              <div className="flex items-start gap-3 mb-6">
                <span className="text-xs font-bold text-white uppercase tracking-wider bg-gradient-to-r from-teal-400 to-cyan-400 px-4 py-2 rounded-full shadow-lg">
                  {product.name}
                </span>
                <span className="text-xs font-bold text-white uppercase tracking-wider bg-gradient-to-r from-purple-500 to-pink-500 px-4 py-2 rounded-full shadow-lg">
                  {product.category}
                </span>
              </div>
              
              {/* Product Logo - Centered */}
              {getProductLogo(product.slug) && (
                <div className="mb-6 flex justify-center">
                  {product.company_url ? (
                    <a 
                      href={product.company_url} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="transition-opacity hover:opacity-80"
                    >
                      <img
                        src={getProductLogo(product.slug)!}
                        alt={`${product.name} logo`}
                        className="w-64 h-auto object-contain"
                        loading="eager"
                        fetchPriority="high"
                        onLoad={(e) => {
                          e.currentTarget.style.opacity = '1';
                        }}
                        style={{ opacity: 0, transition: 'opacity 0.2s' }}
                      />
                    </a>
                  ) : (
                    <img
                      src={getProductLogo(product.slug)!}
                      alt={`${product.name} logo`}
                      className="w-64 h-auto object-contain"
                      loading="eager"
                      fetchPriority="high"
                      onLoad={(e) => {
                        e.currentTarget.style.opacity = '1';
                      }}
                      style={{ opacity: 0, transition: 'opacity 0.2s' }}
                    />
                  )}
                </div>
              )}
              
              {/* Subtitle - Centered */}
              <p className="text-xl text-muted-foreground text-center">
                {product.product_subheading || product.description}
              </p>
              
              {/* Setup info */}
              {product.product_setup &&
                !/(delivery|deliver|ship|shipping|ships|shipped|in\s*stock|instock|availability|available\s+for\s+immediate\s+delivery)/i.test(String(product.product_setup)) &&
                String(product.product_setup).trim() !== '' && (
                <p className="text-sm text-primary font-medium">
                  {product.product_setup}
                </p>
              )}
            </div>
            
            {/* Long Description - Full Width Card with H1 and stats integrated */}
            {product.product_long_description && (
              <div className="max-w-7xl mx-auto mb-8">
                <Card className="overflow-hidden border-2 shadow-xl bg-gradient-to-br from-card via-card to-primary/5 relative">
                  {/* H1 as subtle badge at top center */}
                  <div className="absolute top-4 left-4 z-10">
                    <span className="text-xs font-medium text-muted-foreground/60 bg-background/80 backdrop-blur-sm px-4 py-1.5 rounded-full border border-border/50 shadow-sm">
                      {product.product_h1 || product.name}
                    </span>
                  </div>
                  
                  <CardContent className="p-12 pt-16">
                    <div className="prose prose-lg dark:prose-invert max-w-none">
                      <div 
                        className="text-foreground/90 leading-relaxed 
                        [&>h2]:text-3xl [&>h2]:font-bold [&>h2]:mt-12 [&>h2]:mb-6 [&>h2]:text-foreground [&>h2]:border-l-4 [&>h2]:border-primary [&>h2]:pl-4
                        [&>h3]:text-2xl [&>h3]:font-semibold [&>h3]:mt-8 [&>h3]:mb-4 [&>h3]:text-foreground/90
                        [&>p]:mb-6 [&>p]:text-lg [&>p]:leading-relaxed
                        [&>ul]:mb-6 [&>ul]:space-y-2
                        [&>li]:text-lg [&>li]:leading-relaxed"
                        dangerouslySetInnerHTML={{ __html: product.product_long_description }}
                      />
                    </div>
                    
                    {/* Trust Icons at bottom */}
                    {product.product_icons && (
                      <div className="mt-8 pt-6 border-t border-border/30">
                        <div className="flex flex-wrap justify-center gap-3">
                          {(Array.isArray(product.product_icons) ? product.product_icons : JSON.parse(product.product_icons)).map((icon: string, index: number) => (
                            <div key={index} className="flex items-center gap-2 bg-gradient-to-r from-primary/10 to-primary/5 px-4 py-2.5 rounded-lg border border-primary/20 shadow-sm">
                              <CheckCircle2 className="w-4 h-4 text-primary" />
                              <span className="text-sm font-semibold text-foreground">{icon}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </div>
            )}
            
            {/* Video Card - Full Width */}
            {product.product_video && (
              <div className="max-w-7xl mx-auto mb-8">
                <Card className="overflow-hidden border-2 shadow-xl">
                  <CardContent className="p-0">
                    <div className="relative w-full" style={{ paddingBottom: '56.25%' }}>
                      <iframe
                        className="absolute top-0 left-0 w-full h-full"
                        src={(() => {
                          const videoUrl = product.product_video;
                          let embedUrl = videoUrl;
                          
                          // If already an embed URL, use it
                          if (videoUrl.includes('youtube.com/embed/') || videoUrl.includes('wistia.net/embed/iframe/')) {
                            embedUrl = videoUrl;
                          }
                          // If it's a Wistia ID (alphanumeric string)
                          else if (/^[a-z0-9]+$/i.test(videoUrl)) {
                            embedUrl = `https://fast.wistia.net/embed/iframe/${videoUrl}`;
                          }
                          // If it's a YouTube watch URL
                          else if (videoUrl.includes('youtube.com/watch')) {
                            const videoId = new URL(videoUrl).searchParams.get('v');
                            embedUrl = `https://www.youtube.com/embed/${videoId}`;
                          }
                          // If it's a youtu.be short URL
                          else if (videoUrl.includes('youtu.be/')) {
                            const videoId = videoUrl.split('youtu.be/')[1].split('?')[0];
                            embedUrl = `https://www.youtube.com/embed/${videoId}`;
                          }
                          
                          // Add autoplay and other params for both YouTube and Wistia
                          if (embedUrl.includes('youtube.com/embed/')) {
                            // Use youtube-nocookie domain and hide branding
                            embedUrl = embedUrl.replace('youtube.com', 'youtube-nocookie.com');
                            const videoId = embedUrl.split('/embed/')[1].split('?')[0];
                            return `${embedUrl}?autoplay=1&mute=1&loop=1&controls=0&modestbranding=1&showinfo=0&rel=0&iv_load_policy=3&disablekb=1&fs=0&playlist=${videoId}`;
                          } else if (embedUrl.includes('wistia.net/embed/iframe/')) {
                            return `${embedUrl}?autoPlay=true&controlsVisibleOnLoad=false&playerColor=00a7e1&silentAutoPlay=true`;
                          }
                          
                          return embedUrl;
                        })()}
                        title="Product video"
                        frameBorder="0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                      />
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}
            
            <div className="max-w-7xl mx-auto">
              <div className="columns-1 md:columns-2 gap-8">
                {/* Product Highlights Card - Only show if it's actually an array with items */}
                {Array.isArray(product.product_highlights) && product.product_highlights.length > 0 && 
                 typeof product.product_highlights[0] === 'object' && (
                  <Card className="mb-8 break-inside-avoid relative overflow-hidden border-2 border-teal-400/30 bg-gradient-to-br from-teal-400/5 via-background to-cyan-400/5 hover:shadow-xl hover:shadow-teal-400/10 transition-all duration-300 hover:-translate-y-1">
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
                  <Card className="mb-8 break-inside-avoid relative overflow-hidden border-2 border-purple-500/30 bg-gradient-to-br from-purple-500/5 via-background to-pink-500/5 hover:shadow-xl hover:shadow-purple-500/10 transition-all duration-300 hover:-translate-y-1">
                    <CardHeader className="border-b border-purple-500/20 bg-gradient-to-r from-purple-500/10 to-pink-500/10">
                      <div className="flex items-center gap-3 mb-2">
                        <div className="p-2 rounded-full bg-gradient-to-r from-purple-500 to-pink-500">
                          <Settings className="h-5 w-5 text-white" />
                        </div>
                        <CardTitle className="text-2xl bg-gradient-to-r from-purple-500 to-pink-500 bg-clip-text text-transparent font-bold">Specifications</CardTitle>
                      </div>
                    </CardHeader>
                    <CardContent className="pt-6">
                      <div className="space-y-3">
                        {product.product_specs.split(/[;\n]/).filter(Boolean).map((spec: string, index: number) => {
                          // Parse "Key: Value" format
                          const parts = spec.split(':');
                          const key = parts[0]?.trim();
                          const value = parts.slice(1).join(':').trim();
                          
                          return (
                            <div key={index} className="flex items-center justify-between p-3 rounded-lg bg-card/50 border border-purple-500/20 hover:border-purple-500/40 transition-colors">
                              <span className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">{key}</span>
                              <span className="text-base text-foreground font-medium">{value}</span>
                            </div>
                          );
                        })}
                      </div>
                    </CardContent>
                  </Card>
                )}


                {/* FAQ Section */}
                {product.product_faq && (
                  <Card className="mb-8 break-inside-avoid relative overflow-hidden border-2 border-cyan-400/30 bg-gradient-to-br from-cyan-400/5 via-background to-teal-400/5 hover:shadow-xl hover:shadow-cyan-400/10 transition-all duration-300">
                    <CardHeader className="border-b border-cyan-400/20 bg-gradient-to-r from-cyan-400/10 to-teal-400/10">
                      <div className="flex items-center gap-3 mb-2">
                        <div className="p-2 rounded-full bg-gradient-to-r from-cyan-400 to-teal-400">
                          <MessageCircle className="h-5 w-5 text-white" />
                        </div>
                        <CardTitle className="text-2xl bg-gradient-to-r from-cyan-400 to-teal-400 bg-clip-text text-transparent font-bold">Frequently Asked Questions</CardTitle>
                      </div>
                    </CardHeader>
                    <CardContent className="pt-6">
                      <div className="space-y-6">
                        {(typeof product.product_faq === 'string' ? JSON.parse(product.product_faq) : product.product_faq).map((faq: any, index: number) => (
                          <div key={index} className="border-b border-border/50 last:border-0 pb-6 last:pb-0">
                            <h3 className="font-semibold text-lg mb-2 text-foreground">{faq.question}</h3>
                            <p className="text-muted-foreground leading-relaxed">{faq.answer}</p>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                )}

                {/* Reviews Section */}
                {(product.product_reviews_1 || product.product_reviews_2 || product.product_reviews_3) && (
                  <Card className="mb-8 break-inside-avoid relative overflow-hidden border-2 border-yellow-400/30 bg-gradient-to-br from-yellow-400/5 via-background to-orange-400/5 hover:shadow-xl hover:shadow-yellow-400/10 transition-all duration-300">
                    <CardHeader className="border-b border-yellow-400/20 bg-gradient-to-r from-yellow-400/10 to-orange-400/10">
                      <div className="flex items-center gap-3 mb-2">
                        <div className="p-2 rounded-full bg-gradient-to-r from-yellow-400 to-orange-400">
                          <Star className="h-5 w-5 text-white" />
                        </div>
                        <CardTitle className="text-2xl font-bold text-foreground">Customer Reviews</CardTitle>
                      </div>
                    </CardHeader>
                    <CardContent className="pt-6">
                      <div className="grid gap-6">
                        {product.product_reviews_1 && (
                          <div className="relative p-6 rounded-lg bg-gradient-to-br from-card to-card/50 border border-yellow-400/20 hover:border-yellow-400/40 transition-all">
                            <div className="flex gap-1 mb-4">
                              {[...Array(5)].map((_, i) => (
                                <Star key={i} className="h-5 w-5 fill-amber-400 text-amber-400" />
                              ))}
                            </div>
                            <p className="text-base text-foreground leading-relaxed relative z-10">{product.product_reviews_1}</p>
                          </div>
                        )}
                        {product.product_reviews_2 && (
                          <div className="relative p-6 rounded-lg bg-gradient-to-br from-card to-card/50 border border-yellow-400/20 hover:border-yellow-400/40 transition-all">
                            <div className="flex gap-1 mb-4">
                              {[...Array(5)].map((_, i) => (
                                <Star key={i} className="h-5 w-5 fill-amber-400 text-amber-400" />
                              ))}
                            </div>
                            <p className="text-base text-foreground leading-relaxed relative z-10">{product.product_reviews_2}</p>
                          </div>
                        )}
                        {product.product_reviews_3 && (
                          <div className="relative p-6 rounded-lg bg-gradient-to-br from-card to-card/50 border border-yellow-400/20 hover:border-yellow-400/40 transition-all">
                            <div className="flex gap-1 mb-4">
                              {[...Array(5)].map((_, i) => (
                                <Star key={i} className="h-5 w-5 fill-amber-400 text-amber-400" />
                              ))}
                            </div>
                            <p className="text-base text-foreground leading-relaxed relative z-10">{product.product_reviews_3}</p>
                          </div>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                )}


                {/* Related Products - Spans full width across both columns */}
                {product.product_related && (
                  <div className="md:col-span-2">
                    <Card className="mb-8 break-inside-avoid relative overflow-hidden border-2 border-blue-400/30 bg-gradient-to-br from-blue-400/5 via-background to-indigo-400/5">
                      <CardHeader className="border-b border-blue-400/20 bg-gradient-to-r from-blue-400/10 to-indigo-400/10">
                        <div className="flex items-center gap-3 mb-2">
                          <div className="p-2 rounded-full bg-gradient-to-r from-blue-400 to-indigo-400">
                            <Package className="h-5 w-5 text-white" />
                          </div>
                          <CardTitle className="text-lg bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent font-bold">Related Products</CardTitle>
                        </div>
                      </CardHeader>
                      <CardContent className="pt-4">
                        <div className="flex flex-wrap gap-2">
                          {product.product_related.split(',').map((rel: string, index: number) => {
                            const raw = rel.trim();
                            const normalized = raw
                              .toLowerCase()
                              .replace(/\s+&\s+/g, '-')
                              .replace(/[^a-z0-9]+/g, '-')
                              .replace(/^-+|-+$/g, '');

                            const match = allProducts.find(
                              (p) => p.slug === normalized || p.name?.toLowerCase() === raw.toLowerCase()
                            );

                            const destSlug = match?.slug || normalized;
                            const displayName = match?.name || raw.split('-').map((w: string) => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');

                            return (
                              <Link
                                key={index}
                                to={`/product/${destSlug}`}
                                className="px-3 py-1 rounded-full bg-blue-400/10 border border-blue-400/20 text-sm text-foreground hover:bg-blue-400/20 transition-colors"
                              >
                                {displayName}
                              </Link>
                            );
                          })}
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                )}

              </div>
            </div>
          </div>
        </section>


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
