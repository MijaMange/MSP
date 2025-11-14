import { useParams, Link } from "react-router-dom";
import { Helmet } from "react-helmet";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { CTASection } from "@/components/CTASection";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle2, Settings, MessageCircle, Star, Package } from "lucide-react";
import { useSiteContent } from "@/lib/site-content";
import { useProduct } from "@/hooks/useProducts";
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

  const brandName = data.content?.site?.brand_name || 'Denver Infra';
  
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
      
      <div className="relative bg-gradient-to-b from-muted/20 to-background border-b border-border/50">
        <div 
          className="absolute inset-0 bg-cover bg-center pointer-events-none"
          style={{ 
            backgroundImage: `url(/hero-tech-animated.jpg)`,
            opacity: 0.03
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/98 via-background/95 to-background pointer-events-none" />
        
        <div className="relative z-10">
          <Header />
          <div className="container mx-auto px-4 md:px-12 lg:px-24 pt-8 pb-12">
            <div className="max-w-4xl mx-auto mb-8">
              <div className="flex items-start gap-3 mb-6">
                <span className="text-xs font-bold text-white uppercase tracking-wider bg-gradient-to-r from-teal-400 to-cyan-400 px-4 py-2 rounded-full shadow-lg">
                  {product.name}
                </span>
                <span className="text-xs font-bold text-white uppercase tracking-wider bg-gradient-to-r from-purple-500 to-pink-500 px-4 py-2 rounded-full shadow-lg">
                  {product.category}
                </span>
              </div>
              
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
                      />
                    </a>
                  ) : (
                    <img
                      src={getProductLogo(product.slug)!}
                      alt={`${product.name} logo`}
                      className="w-64 h-auto object-contain"
                      loading="eager"
                      fetchPriority="high"
                    />
                  )}
                </div>
              )}
              
              <p className="text-xl text-muted-foreground text-center">
                {product.product_subheading || product.description}
              </p>
              
              {product.product_setup &&
                !/(delivery|deliver|ship|shipping|ships|shipped|in\s*stock|instock|availability|available\s+for\s+immediate\s+delivery)/i.test(String(product.product_setup)) &&
                String(product.product_setup).trim() !== '' && (
                <p className="text-sm text-primary font-medium">
                  {product.product_setup}
                </p>
              )}
            </div>
          </div>
        </div>
      </div>

      <main className="flex-1">
        <div className="container mx-auto px-4 md:px-12 lg:px-24 py-8">
            {product.product_long_description && (
              <div className="max-w-7xl mx-auto mb-8">
                <Card className="overflow-hidden border-2 shadow-xl bg-gradient-to-br from-card via-card to-primary/5 relative">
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
                    
                    <div className="mt-12 pt-8 border-t border-border/30">
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                        <div className="text-center p-4 bg-gradient-to-br from-primary/5 to-transparent rounded-lg">
                          <Package className="w-8 h-8 mx-auto mb-2 text-primary" />
                          <p className="text-sm text-muted-foreground">Category</p>
                          <p className="font-semibold text-foreground">{product.category}</p>
                        </div>
                        <div className="text-center p-4 bg-gradient-to-br from-primary/5 to-transparent rounded-lg">
                          <Settings className="w-8 h-8 mx-auto mb-2 text-primary" />
                          <p className="text-sm text-muted-foreground">Setup</p>
                          <p className="font-semibold text-foreground">Easy</p>
                        </div>
                        <div className="text-center p-4 bg-gradient-to-br from-primary/5 to-transparent rounded-lg">
                          <MessageCircle className="w-8 h-8 mx-auto mb-2 text-primary" />
                          <p className="text-sm text-muted-foreground">Support</p>
                          <p className="font-semibold text-foreground">24/7</p>
                        </div>
                        <div className="text-center p-4 bg-gradient-to-br from-primary/5 to-transparent rounded-lg">
                          <Star className="w-8 h-8 mx-auto mb-2 text-primary" />
                          <p className="text-sm text-muted-foreground">Rating</p>
                          <p className="font-semibold text-foreground">★★★★★</p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}
            
            {product.product_highlights && (
              <div className="max-w-7xl mx-auto mb-8">
                <Card className="border-2 shadow-lg">
                  <CardHeader>
                    <CardTitle className="text-3xl">Key Features</CardTitle>
                    <CardDescription>
                      Everything you need to know about {product.name}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div 
                      className="prose prose-lg dark:prose-invert max-w-none
                      [&>ul]:grid [&>ul]:md:grid-cols-2 [&>ul]:gap-4
                      [&>li]:flex [&>li]:items-start [&>li]:gap-2
                      [&>li::marker]:content-none
                      [&>li]:before:content-['✓'] [&>li]:before:text-primary [&>li]:before:font-bold [&>li]:before:mr-2"
                      dangerouslySetInnerHTML={{ __html: product.product_highlights }}
                    />
                  </CardContent>
                </Card>
              </div>
            )}
        </div>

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
