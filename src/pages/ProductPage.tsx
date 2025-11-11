import { useParams } from "react-router-dom";
import { Helmet } from "react-helmet";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { CTASection } from "@/components/CTASection";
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
  const metaTitle = product ? `${product.name} | ${brandName}` : brandName;
  const metaDescription = product?.description?.slice(0, 160) || '';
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
        <meta property="og:title" content={metaTitle} />
        <meta property="og:description" content={metaDescription} />
        <meta property="og:type" content="product" />
        <meta property="og:url" content={canonicalUrl} />
        <meta name="twitter:card" content="summary" />
        <meta name="twitter:title" content={metaTitle} />
        <meta name="twitter:description" content={metaDescription} />
        {productSchema && (
          <script type="application/ld+json">
            {JSON.stringify(productSchema)}
          </script>
        )}
      </Helmet>
      <Header />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-primary/10 via-background to-background py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <p className="text-primary font-semibold mb-4">{product.category}</p>
              <h1 className="text-4xl md:text-5xl font-bold mb-6">{product.name}</h1>
              <p className="text-xl text-muted-foreground">{product.description}</p>
            </div>
          </div>
        </section>

        {/* Features Section */}
        {Array.isArray(product.features) && product.features.length > 0 && (
          <section className="py-16 bg-muted/30">
            <div className="container mx-auto px-4">
              <div className="max-w-4xl mx-auto">
                <h2 className="text-3xl font-bold mb-8 text-center">Key Features</h2>
                <div className="grid md:grid-cols-2 gap-6">
                  {product.features.map((feature: string, index: number) => (
                    <div key={index} className="flex items-start gap-3 p-4 bg-background rounded-lg border">
                      <span className="text-primary text-xl">✓</span>
                      <p className="text-foreground">{feature}</p>
                    </div>
                  ))}
                </div>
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
