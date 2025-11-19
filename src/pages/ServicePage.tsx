import { useParams, Link } from "react-router-dom";
import { Helmet } from "react-helmet";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { CTASection } from "@/components/CTASection";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle2, Settings, MessageCircle, Star, Package } from "lucide-react";
import { useSiteContent } from "@/lib/site-content";
import { useService, useServices } from "@/hooks/useServices";
import { getServiceLogo } from "@/lib/serviceLogos";

function generateServiceSchema(service: { name: string; description?: string; category?: string }, brandName: string) {
  return {
    "@context": "https://schema.org/",
    "@type": "Service",
    name: service.name,
    description: service.description || '',
    serviceType: service.category || '',
    provider: {
      "@type": "Organization",
      name: brandName,
    },
  };
}

const ServicePage = () => {
  const { slug } = useParams();
  const { data } = useSiteContent();
  const { service, loading, error } = useService(slug || '', data.site?.id);

  const { services: allServices } = useServices({ siteId: data.site?.id });
  
  const brandName = data.content?.site?.brand_name || data.content?.header?.brandName || 'Denver Infra';
  
  // Meta tags from service data
  const metaTitle = service?.meta_title || (service ? `${service.name} | ${brandName}` : brandName);
  const metaDescription = service?.meta_description || service?.description?.slice(0, 160) || '';
  const ogTitle = service?.og_title || metaTitle;
  const ogDescription = service?.og_description || metaDescription;
  
  const serviceSchema = service ? generateServiceSchema(service, brandName) : null;
  const canonicalUrl = `${window.location.origin}/service/${slug}`;

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 flex items-center justify-center">
          <p className="text-muted-foreground">Loading service...</p>
        </main>
        <Footer />
      </div>
    );
  }

  if (error || !service) {
    return (
      <div className="min-h-screen flex flex-col">
        <Helmet>
          <title>Service Not Found | {brandName}</title>
          <meta name="robots" content="noindex" />
        </Helmet>
        <Header />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-bold mb-2">Service Not Found</h1>
            <p className="text-muted-foreground">{error || 'The requested service could not be found.'}</p>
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
        <meta property="og:type" content="website" />
        <meta property="og:url" content={canonicalUrl} />
        <meta name="twitter:card" content="summary" />
        <meta name="twitter:title" content={ogTitle} />
        <meta name="twitter:description" content={ogDescription} />
        {serviceSchema && (
          <script type="application/ld+json">
            {JSON.stringify(serviceSchema)}
          </script>
        )}
      </Helmet>
      <Header />
      <main className="flex-1">
        {/* Hero Background Section */}
        <section className="relative py-12 overflow-hidden bg-background">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-background" />
          
          <div className="container mx-auto px-4 relative z-10">
            {/* Service Header - Above cards */}
            <div className="max-w-4xl mx-auto mb-8">
              <div className="flex items-start gap-6 mb-4">
                {getServiceLogo(service.slug) && (
                  <img
                    src={getServiceLogo(service.slug)!}
                    alt={`${service.name} logo`}
                    className="w-24 h-24 object-contain rounded-lg bg-white p-3 shadow-md"
                  />
                )}
                <div className="flex-1">
                  <div className="flex flex-wrap gap-2 mb-3">
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-primary/10 text-primary">
                      {service.category}
                    </span>
                  </div>
                  <h1 className="text-4xl md:text-5xl font-bold mb-3 bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text">
                    {service.product_h1 || service.name}
                  </h1>
                  <p className="text-xl text-muted-foreground mb-4">
                    {service.product_subheading || service.description}
                  </p>
                  {service.company_url && (
                    <a
                      href={service.company_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center text-primary hover:text-primary/80 transition-colors"
                    >
                      Visit {service.brand || service.name} →
                    </a>
                  )}
                </div>
              </div>
            </div>

            {/* Main Content Grid */}
            <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-8">
              {/* Left Column - Highlights */}
              <div className="md:col-span-2 space-y-6">
                {service.product_highlights && service.product_highlights.length > 0 && (
                  <Card>
                    <CardHeader>
                      <CardTitle>Key Features</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      {service.product_highlights.map((highlight, idx) => (
                        <div key={idx} className="flex gap-3">
                          <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                          <div>
                            <h3 className="font-semibold mb-1">{highlight.title}</h3>
                            <p className="text-sm text-muted-foreground">{highlight.description}</p>
                          </div>
                        </div>
                      ))}
                    </CardContent>
                  </Card>
                )}

                {service.product_long_description && (
                  <Card>
                    <CardHeader>
                      <CardTitle>Overview</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground leading-relaxed">
                        {service.product_long_description}
                      </p>
                    </CardContent>
                  </Card>
                )}

                {service.product_faq && service.product_faq.length > 0 && (
                  <Card>
                    <CardHeader>
                      <CardTitle>Frequently Asked Questions</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      {service.product_faq.map((faq, idx) => (
                        <div key={idx}>
                          <h3 className="font-semibold mb-2">{faq.question}</h3>
                          <p className="text-sm text-muted-foreground">{faq.answer}</p>
                        </div>
                      ))}
                    </CardContent>
                  </Card>
                )}
              </div>

              {/* Right Column - Sidebar */}
              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Package className="w-5 h-5" />
                      Service Details
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {service.brand && (
                      <div>
                        <p className="text-sm font-medium text-muted-foreground mb-1">Provider</p>
                        <p className="font-semibold">{service.brand}</p>
                      </div>
                    )}
                    {service.category && (
                      <div>
                        <p className="text-sm font-medium text-muted-foreground mb-1">Category</p>
                        <p className="font-semibold">{service.category}</p>
                      </div>
                    )}
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Settings className="w-5 h-5" />
                      Get Started
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground mb-4">
                      Interested in implementing {service.name}? Our team can help you get started.
                    </p>
                    <Link
                      to="/contact"
                      className="inline-flex items-center justify-center w-full px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-colors"
                    >
                      <MessageCircle className="w-4 h-4 mr-2" />
                      Contact Us
                    </Link>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        <CTASection />
      </main>
      <Footer />
    </div>
  );
};

export default ServicePage;
