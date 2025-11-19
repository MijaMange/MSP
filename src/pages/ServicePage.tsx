import { useParams, Link } from "react-router-dom";
import { Helmet } from "react-helmet";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { CheckCircle2, ExternalLink, ArrowRight } from "lucide-react";
import { useSiteContent } from "@/lib/site-content";
import { useService, useServices } from "@/hooks/useServices";
import { getProductLogo } from "@/lib/productLogos";

function generateServiceSchema(service: { name: string; description: string; category: string }, brandName: string) {
  return {
    "@context": "https://schema.org/",
    "@type": "Service",
    name: service.name,
    description: service.description,
    provider: {
      "@type": "Organization",
      name: brandName,
    },
    serviceType: service.category,
  };
}

const ServicePage = () => {
  const { slug } = useParams();
  const { data } = useSiteContent();
  const { service, loading, error } = useService(slug || '', data.site?.id);
  const { services: relatedServices } = useServices({ 
    siteId: data.site?.id,
    category: service?.category 
  });
  
  const brandName = data.content?.site?.brand_name || data.content?.header?.brandName || 'Denver Infra';
  
  const metaTitle = service?.meta_title || (service ? `${service.name} | ${brandName}` : brandName);
  const metaDescription = service?.meta_description || service?.description?.slice(0, 160) || '';
  const ogTitle = service?.og_title || metaTitle;
  const ogDescription = service?.og_description || metaDescription;
  
  const serviceSchema = service ? generateServiceSchema(service, brandName) : null;
  const canonicalUrl = `${window.location.origin}/service/${slug}`;

  const logo = service ? getProductLogo(service.slug) : null;
  const related = relatedServices.filter(s => s.slug !== slug).slice(0, 3);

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
            <p className="text-muted-foreground mb-4">{error || 'The requested service could not be found.'}</p>
            <Button asChild>
              <Link to="/services">Browse All Services</Link>
            </Button>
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
        {/* Hero Section */}
        <section className="bg-background py-16 md:py-20 border-b border-border/50">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              {logo && (
                <div className="flex justify-center mb-8">
                  <img 
                    src={logo} 
                    alt={`${service.name} logo`}
                    className="max-h-20 max-w-[240px] object-contain"
                  />
                </div>
              )}
              
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-foreground">
                {service.product_h1 || service.name}
              </h1>
              
              {service.product_subheading && (
                <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-3xl mx-auto leading-relaxed">
                  {service.product_subheading}
                </p>
              )}
              
              <div className="flex flex-wrap gap-4 justify-center">
                <Button size="lg" className="text-base px-8" asChild>
                  <Link to="/contact">Get Started Today</Link>
                </Button>
                {service.company_url && (
                  <Button size="lg" variant="outline" className="text-base px-8" asChild>
                    <a href={service.company_url} target="_blank" rel="noopener noreferrer">
                      Visit {service.brand || service.name}
                      <ExternalLink className="ml-2 h-4 w-4" />
                    </a>
                  </Button>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Main Content */}
        <div className="bg-background">
          <div className="container mx-auto px-4 py-20">
            <div className="max-w-6xl mx-auto space-y-24">
            
            {/* Long Description - Overview */}
            {service.product_long_description && (
              <section className="max-w-4xl mx-auto">
                <p className="text-lg text-muted-foreground leading-relaxed">
                  {service.product_long_description}
                </p>
              </section>
            )}

            {/* Highlights - Key Benefits */}
            {service.product_highlights && service.product_highlights.length > 0 && (
              <section className="space-y-12">
                <div className="text-center">
                  <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Your Business Needs This</h2>
                  <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                    Comprehensive protection and features designed for modern businesses
                  </p>
                </div>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {service.product_highlights.map((highlight, index) => {
                    const highlightObj = typeof highlight === 'string' ? { title: '', description: highlight } : highlight;
                    return (
                      <Card key={index} className="border-border/50 hover:border-primary/50 transition-colors">
                        <CardContent className="pt-6">
                          <div className="flex gap-3">
                            <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                            <div>
                              {highlightObj.title && <p className="font-semibold mb-1">{highlightObj.title}</p>}
                              <p className="text-sm text-muted-foreground leading-relaxed">
                                {highlightObj.description || (typeof highlight === 'string' ? highlight : '')}
                              </p>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    );
                  })}
                </div>
              </section>
            )}

            {/* Features/Specs */}
            {service.product_specs && (
              <section className="space-y-12">
                <div className="text-center">
                  <h2 className="text-3xl md:text-4xl font-bold">Technical Specifications</h2>
                </div>
                <Card className="border-border/50 bg-muted/30">
                  <CardContent className="pt-8 pb-8">
                    <div className="prose prose-base max-w-none">
                      <div 
                        className="text-muted-foreground leading-relaxed [&>p]:mb-4 [&>ul]:mb-4 [&>ul]:list-none [&>ul]:space-y-2 [&_strong]:text-foreground [&_strong]:font-semibold [&_strong]:block [&_strong]:mb-2 [&_strong]:text-lg"
                        dangerouslySetInnerHTML={{ __html: service.product_specs.replace(/\n/g, '<br/>') }} 
                      />
                    </div>
                  </CardContent>
                </Card>
              </section>
            )}

            {/* FAQ */}
            {service.product_faq && service.product_faq.length > 0 && (
              <section className="space-y-12">
                <div className="text-center">
                  <h2 className="text-3xl md:text-4xl font-bold">Frequently Asked Questions</h2>
                </div>
                <Accordion type="single" collapsible className="w-full max-w-4xl mx-auto">
                  {service.product_faq.map((faq, index) => {
                    try {
                      const faqObj = typeof faq === 'string' ? JSON.parse(faq) : faq;
                      return (
                        <AccordionItem key={index} value={`faq-${index}`} className="border-border/50">
                          <AccordionTrigger className="text-left font-semibold hover:text-primary">
                            {faqObj.question}
                          </AccordionTrigger>
                          <AccordionContent className="text-muted-foreground">
                            <p className="leading-relaxed pt-2">{faqObj.answer}</p>
                          </AccordionContent>
                        </AccordionItem>
                      );
                    } catch {
                      return null;
                    }
                  })}
                </Accordion>
              </section>
            )}

            {/* Related Services */}
            {related.length > 0 && (
              <section className="space-y-12 pt-8 border-t border-border/30">
                <div className="text-center">
                  <h2 className="text-3xl md:text-4xl font-bold">Related Services</h2>
                  <p className="text-muted-foreground mt-2">Explore more solutions for your business</p>
                </div>
                <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
                  {related.map((relatedService) => {
                    const relatedLogo = getProductLogo(relatedService.slug);
                    return (
                      <Card key={relatedService.id} className="group hover:shadow-lg transition-all duration-300 border-border/50 hover:border-primary/50">
                        <CardHeader>
                          {relatedLogo && (
                            <div className="h-12 flex items-center justify-center mb-2">
                              <img 
                                src={relatedLogo} 
                                alt={`${relatedService.name} logo`}
                                className="max-h-10 max-w-[140px] object-contain"
                              />
                            </div>
                          )}
                          <CardTitle className="text-lg group-hover:text-primary transition-colors">
                            {relatedService.name}
                          </CardTitle>
                        </CardHeader>
                        <CardContent>
                          <p className="text-sm text-muted-foreground mb-4 line-clamp-3">
                            {relatedService.description}
                          </p>
                          <Button variant="ghost" size="sm" asChild className="w-full justify-between group-hover:bg-primary/10 group-hover:text-primary">
                            <Link to={`/service/${relatedService.slug}`}>
                              Learn More
                              <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                            </Link>
                          </Button>
                        </CardContent>
                      </Card>
                    );
                  })}
                </div>
              </section>
            )}

            {/* CTA */}
            <section className="bg-gradient-to-br from-primary/5 via-background to-primary/5 rounded-2xl p-12 md:p-16 text-center border border-primary/10">
              <div className="max-w-2xl mx-auto space-y-6">
                <h2 className="text-3xl md:text-4xl font-bold">Ready to Secure Your Business?</h2>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Contact us today to learn how {service.name} can protect your organization from modern cyber threats.
                </p>
                <div className="flex flex-wrap gap-4 justify-center pt-4">
                  <Button size="lg" asChild className="min-w-[200px] text-base px-8">
                    <Link to="/contact">Get Started Today</Link>
                  </Button>
                  {service.company_url && (
                    <Button size="lg" variant="outline" asChild className="min-w-[200px] text-base px-8">
                      <a href={service.company_url} target="_blank" rel="noopener noreferrer">
                        Visit {service.brand || service.name}
                        <ExternalLink className="ml-2 h-4 w-4" />
                      </a>
                    </Button>
                  )}
                </div>
              </div>
            </section>

            </div>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default ServicePage;
