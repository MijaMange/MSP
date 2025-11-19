import { useParams, Link } from "react-router-dom";
import { Helmet } from "react-helmet";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { 
  CheckCircle2, ExternalLink, ArrowRight, Shield, Brain, Lock, 
  Zap, Users, Building2, TrendingUp, Clock, ShieldCheck 
} from "lucide-react";
import { useSiteContent } from "@/lib/site-content";
import { useService, useServices } from "@/hooks/useServices";
import { getProductLogo } from "@/lib/productLogos";
import { useCTA } from "@/hooks/useCTA";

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
  const { cta } = useCTA(slug || '', data.site?.id);
  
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
        <section className="bg-gradient-to-b from-muted/30 via-muted/10 to-background py-20 md:py-28 border-b border-border/50">
          <div className="container mx-auto px-4">
            <div className="max-w-5xl mx-auto text-center">
              {logo && (
                <div className="flex justify-center mb-8 animate-fade-in">
                  <img 
                    src={logo} 
                    alt={`${service.name} logo`}
                    className="max-h-20 max-w-[240px] object-contain"
                  />
                </div>
              )}
              
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-foreground leading-tight">
                {service.product_h1 || service.name}
              </h1>
              
              {service.product_subheading && (
                <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-4xl mx-auto leading-relaxed">
                  {service.product_subheading}
                </p>
              )}
              
              <div className="flex flex-wrap gap-4 justify-center">
                <Button size="lg" className="text-base px-8 shadow-lg hover:shadow-xl transition-shadow" asChild>
                  <Link to="/contact">{cta?.button_text || 'Get Protected Today'}</Link>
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
                  <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Your Business Needs {service.brand || service.name}</h2>
                  <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                    Email attacks are getting smarter. Traditional filters aren't enough anymore.
                  </p>
                </div>
                <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
                  {service.product_highlights.slice(0, 4).map((highlight, index) => {
                    const highlightObj = typeof highlight === 'string' ? { title: '', description: highlight } : highlight;
                    const icons = [Shield, Brain, Lock, ShieldCheck];
                    const Icon = icons[index] || Shield;
                    
                    return (
                      <Card key={index} className="border-border/50 hover:border-primary/30 hover:shadow-lg transition-all duration-300 bg-card">
                        <CardContent className="pt-6">
                          <div className="flex gap-4">
                            <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                              <Icon className="h-6 w-6 text-primary" />
                            </div>
                            <div>
                              <p className="font-semibold text-foreground mb-2 text-base">
                                {highlightObj.description?.split('.')[0] || highlightObj.description}
                              </p>
                              {highlightObj.description?.includes('.') && (
                                <p className="text-sm text-muted-foreground leading-relaxed">
                                  {highlightObj.description.split('.').slice(1).join('.').trim()}
                                </p>
                              )}
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    );
                  })}
                </div>
              </section>
            )}

            {/* Advanced Protection Section - using remaining highlights */}
            {service.product_highlights && service.product_highlights.length > 4 && (
              <section className="bg-muted/20 -mx-4 px-4 md:-mx-8 md:px-8 lg:-mx-12 lg:px-12 py-16 rounded-2xl">
                <div className="max-w-6xl mx-auto space-y-12">
                  <div className="text-center">
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">Advanced AI Protection That Actually Works</h2>
                    <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
                      {service.brand || service.name} goes far beyond traditional filters with deep behavioral analysis
                    </p>
                  </div>
                  <div className="grid md:grid-cols-2 gap-6">
                    {service.product_highlights.slice(4).map((highlight, index) => {
                      const highlightObj = typeof highlight === 'string' ? { title: '', description: highlight } : highlight;
                      const icons = [Brain, ShieldCheck, Lock, Zap];
                      const Icon = icons[index] || Shield;
                      
                      return (
                        <Card key={index} className="bg-background border-border/50 hover:shadow-md transition-shadow">
                          <CardContent className="pt-6">
                            <div className="flex gap-4">
                              <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center">
                                <Icon className="h-6 w-6 text-accent" />
                              </div>
                              <div>
                                <p className="font-semibold text-foreground mb-2">
                                  {highlightObj.description?.split('.')[0] || highlightObj.description}
                                </p>
                                {highlightObj.description?.includes('.') && (
                                  <p className="text-sm text-muted-foreground leading-relaxed">
                                    {highlightObj.description.split('.').slice(1).join('.').trim()}
                                  </p>
                                )}
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      );
                    })}
                  </div>
                </div>
              </section>
            )}

            {/* How It Works - Structured Steps */}
            {service.product_specs && (() => {
              // Try to parse as JSON array (structured steps)
              let steps = null;
              try {
                const parsed = JSON.parse(service.product_specs);
                if (Array.isArray(parsed) && parsed.length > 0 && parsed[0].step) {
                  steps = parsed;
                }
              } catch (e) {
                // Not JSON, will render as plain text
              }

              if (steps) {
                // Structured step-by-step layout (for Stronglink and similar)
                return (
                  <section className="space-y-12">
                    <div className="text-center">
                      <h2 className="text-3xl md:text-4xl font-bold">How {service.brand || service.name} Works</h2>
                      <p className="text-lg text-muted-foreground mt-2">Enterprise security without enterprise complexity</p>
                    </div>
                    <div className="grid gap-8 max-w-4xl mx-auto">
                      {steps.map((step: any) => (
                        <Card key={step.step} className="border-border/50 bg-background shadow-sm hover:shadow-md transition-shadow">
                          <CardContent className="pt-8 pb-8">
                            <div className="flex gap-6 items-start">
                              <div className="flex-shrink-0 w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center border-2 border-primary/20">
                                <span className="text-2xl font-bold text-primary">{step.step}</span>
                              </div>
                              <div className="flex-1 space-y-2">
                                <h3 className="text-xl font-semibold text-foreground">{step.title}</h3>
                                <p className="text-muted-foreground leading-relaxed">{step.description}</p>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </section>
                );
              } else {
                // Fallback: Plain text layout (for other services)
                return (
                  <section className="space-y-12">
                    <div className="text-center">
                      <h2 className="text-3xl md:text-4xl font-bold">How {service.brand || service.name} Works</h2>
                      <p className="text-lg text-muted-foreground mt-2">Enterprise security without enterprise complexity</p>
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
                );
              }
            })()}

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
            <section className="bg-gradient-to-br from-primary/5 via-background to-accent/5 rounded-2xl p-12 md:p-16 text-center border border-primary/10 shadow-lg">
              <div className="max-w-3xl mx-auto space-y-6">
                <Badge variant="secondary" className="mb-4">Ready to Get Started?</Badge>
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight">
                  {cta?.title || `Transform Your Business with ${service.brand || service.name}`}
                </h2>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  {cta?.description || `Join thousands of businesses leveraging ${service.brand || service.name} to streamline operations and drive growth. Get enterprise-grade solutions tailored to your needs.`}
                </p>
                <div className="flex flex-wrap gap-4 justify-center pt-6">
                  <Button size="lg" asChild className="min-w-[200px] text-base px-8 shadow-lg hover:shadow-xl transition-shadow">
                    <Link to="/contact">{cta?.button_text || 'Get Started Today'}</Link>
                  </Button>
                  {service.company_url && (
                    <Button size="lg" variant="outline" asChild className="min-w-[200px] text-base px-8">
                      <a href={service.company_url} target="_blank" rel="noopener noreferrer">
                        Learn More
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
