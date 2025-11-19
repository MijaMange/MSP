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
import { TargetOrganizations } from "@/components/TargetOrganizations";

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
        <section className="relative py-16 md:py-24 bg-gradient-to-br from-[hsl(var(--hero-bg-start))] to-[hsl(var(--hero-bg-end))]">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center space-y-6">
              {logo && (
                <div className="flex justify-center mb-2">
                  <img 
                    src={logo} 
                    alt={`${service.name} logo`}
                    className="max-h-12 max-w-[160px] object-contain opacity-90"
                  />
                </div>
              )}
              
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold">
                {cta?.title ? (
                  <>
                    <span className="text-foreground">{cta.title.split(' for ')[0]}</span>
                    {cta.title.includes(' for ') && (
                      <>
                        {' for '}
                        <span className="text-primary">{cta.title.split(' for ')[1]}</span>
                      </>
                    )}
                  </>
                ) : (
                  <>
                    <span className="text-foreground">{service.product_h1?.split(' for ')[0] || service.name}</span>
                    {service.product_h1?.includes(' for ') && (
                      <>
                        {' for '}
                        <span className="text-primary">{service.product_h1.split(' for ')[1]}</span>
                      </>
                    )}
                  </>
                )}
              </h1>
              
              <p className="text-base md:text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
                {cta?.description || service.product_subheading}
              </p>
              
              <div className="flex flex-wrap gap-3 justify-center pt-4">
                <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground" asChild>
                  <Link to="/contact">{cta?.button_text || 'Get Started'}</Link>
                </Button>
                {service.company_url && (
                  <Button size="lg" variant="outline" className="border-2 bg-background/80 backdrop-blur-sm hover:bg-background" asChild>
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
          <div className="container mx-auto px-4 py-12 md:py-16">
            <div className="max-w-6xl mx-auto space-y-12 md:space-y-16">
            
            {/* Long Description - Overview */}
            {service.product_long_description && (
              <section className="max-w-4xl mx-auto">
                <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                  {service.product_long_description}
                </p>
              </section>
            )}

            {/* Highlights - Key Benefits */}
            {service.product_highlights && service.product_highlights.length > 0 && (
              <section className="space-y-8">
                <div className="text-center">
                  <h2 className="text-2xl md:text-3xl font-bold mb-3">Why Your Business Needs {service.brand || service.name}</h2>
                  <p className="text-sm md:text-base text-muted-foreground max-w-2xl mx-auto">
                    Email attacks are getting smarter. Traditional filters aren't enough anymore.
                  </p>
                </div>
                <div className="grid md:grid-cols-2 gap-4 max-w-5xl mx-auto">
                  {service.product_highlights.slice(0, 4).map((highlight, index) => {
                    const highlightObj = typeof highlight === 'string' ? { title: '', description: highlight } : highlight;
                    const icons = [Shield, Brain, Lock, ShieldCheck];
                    const Icon = icons[index] || Shield;
                    
                    return (
                      <Card key={index} className="p-5 hover:shadow-md transition-shadow duration-200 border">
                        <div className="flex gap-3">
                          <div className="flex-shrink-0">
                            <div className="w-10 h-10 rounded-lg bg-primary/5 flex items-center justify-center">
                              <Icon className="h-5 w-5 text-primary" />
                            </div>
                          </div>
                          <div>
                            <p className="font-semibold text-foreground mb-1.5 text-base">
                              {highlightObj.description?.split('.')[0] || highlightObj.description}
                            </p>
                            {highlightObj.description?.includes('.') && (
                              <p className="text-sm text-muted-foreground leading-relaxed">
                                {highlightObj.description.split('.').slice(1).join('.').trim()}
                              </p>
                            )}
                          </div>
                        </div>
                      </Card>
                    );
                  })}
                </div>
              </section>
            )}

            {/* Advanced Protection Section - using remaining highlights */}
            {service.product_highlights && service.product_highlights.length > 4 && (
              <section className="bg-muted/20 -mx-4 px-4 md:-mx-8 md:px-8 lg:-mx-12 lg:px-12 py-12 rounded-xl">
                <div className="max-w-6xl mx-auto space-y-8">
                  <div className="text-center">
                    <h2 className="text-2xl md:text-3xl font-bold mb-3">Advanced AI Protection That Actually Works</h2>
                    <p className="text-sm md:text-base text-muted-foreground max-w-3xl mx-auto">
                      {service.brand || service.name} goes far beyond traditional filters with deep behavioral analysis
                    </p>
                  </div>
                  <div className="grid md:grid-cols-2 gap-4">
                    {service.product_highlights.slice(4).map((highlight, index) => {
                      const highlightObj = typeof highlight === 'string' ? { title: '', description: highlight } : highlight;
                      const icons = [Brain, ShieldCheck, Lock, Zap];
                      const Icon = icons[index] || Shield;
                      
                      return (
                        <Card key={index} className="bg-background p-5 hover:shadow-md transition-shadow border">
                          <div className="flex gap-3">
                            <div className="flex-shrink-0">
                              <div className="w-10 h-10 rounded-lg bg-primary/5 flex items-center justify-center">
                                <Icon className="h-5 w-5 text-primary" />
                              </div>
                            </div>
                            <div>
                              <p className="font-semibold text-foreground mb-1.5 text-base">
                                {highlightObj.description?.split('.')[0] || highlightObj.description}
                              </p>
                              {highlightObj.description?.includes('.') && (
                                <p className="text-sm text-muted-foreground leading-relaxed">
                                  {highlightObj.description.split('.').slice(1).join('.').trim()}
                                </p>
                              )}
                            </div>
                          </div>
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
                  <section className="space-y-8">
                    <div className="text-center">
                      <h2 className="text-2xl md:text-3xl font-bold">How {service.brand || service.name} Works</h2>
                      <p className="text-sm md:text-base text-muted-foreground mt-2">Enterprise security without enterprise complexity</p>
                    </div>
                    <div className="grid gap-6 max-w-3xl mx-auto">
                      {steps.map((step: any) => (
                        <div key={step.step} className="flex gap-4">
                          <div className="flex-shrink-0">
                            <div className="w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-semibold text-sm">
                              {step.step}
                            </div>
                          </div>
                          <div className="flex-1">
                            <h3 className="text-base font-semibold text-foreground mb-1.5">{step.title}</h3>
                            <p className="text-sm text-muted-foreground leading-relaxed">{step.description}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </section>
                );
              } else {
                // Fallback: Plain text layout (for other services)
                return (
                  <section className="space-y-8">
                    <div className="text-center">
                      <h2 className="text-2xl md:text-3xl font-bold">How {service.brand || service.name} Works</h2>
                      <p className="text-sm md:text-base text-muted-foreground mt-2">Enterprise security without enterprise complexity</p>
                    </div>
                    <div className="p-5 bg-muted/30 rounded-lg">
                      <div 
                        className="text-sm text-muted-foreground leading-relaxed [&>p]:mb-3 [&>ul]:mb-3 [&>ul]:list-none [&>ul]:space-y-2 [&_strong]:text-foreground [&_strong]:font-semibold [&_strong]:block [&_strong]:mb-1.5 [&_strong]:text-base"
                        dangerouslySetInnerHTML={{ __html: service.product_specs.replace(/\n/g, '<br/>') }} 
                      />
                    </div>
                  </section>
                );
              }
            })()}

            {/* Target Organizations - Only for Stronglink */}
            {slug === 'stronglink-email-security' && (
              <TargetOrganizations />
            )}

            {/* FAQ */}
            {service.product_faq && service.product_faq.length > 0 && (
              <section className="space-y-6">
                <div className="text-center">
                  <h2 className="text-2xl md:text-3xl font-bold">Frequently Asked Questions</h2>
                </div>
                <Accordion type="single" collapsible className="w-full max-w-3xl mx-auto">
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
            {cta && (
              <section className="bg-muted/50 rounded-lg p-12 md:p-16 text-center border border-border">
                <div className="max-w-3xl mx-auto space-y-6">
                  <h2 className="text-3xl md:text-4xl font-bold text-foreground">
                    {cta.title}
                  </h2>
                  <p className="text-lg text-muted-foreground">
                    {cta.description}
                  </p>
                  <div className="flex flex-wrap gap-4 justify-center pt-4">
                    <Button size="lg" asChild className="min-w-[200px] text-base px-8 h-12 rounded-md">
                      <Link to="/contact">{cta.button_text}</Link>
                    </Button>
                    {service.company_url && (
                      <Button size="lg" variant="outline" asChild className="min-w-[200px] text-base px-8 h-12 rounded-md">
                        <a href={service.company_url} target="_blank" rel="noopener noreferrer">
                          Learn More
                          <ExternalLink className="ml-2 h-4 w-4" />
                        </a>
                      </Button>
                    )}
                  </div>
                </div>
              </section>
            )}

            </div>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default ServicePage;
