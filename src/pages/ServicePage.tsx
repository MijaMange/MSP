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
        <section className="relative py-24 md:py-32 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-secondary/5" />
          <div className="absolute inset-0 bg-grid-white/[0.02] bg-[size:60px_60px]" />
          <div className="absolute inset-0 -z-10">
            <div className="absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-br from-primary/10 to-transparent blur-3xl" />
            <div className="absolute right-0 bottom-0 h-[400px] w-[400px] rounded-full bg-accent/10 blur-3xl" />
          </div>
          
          <div className="container mx-auto px-4 relative z-10">
            <div className="max-w-5xl mx-auto text-center space-y-10">
              {logo && (
                <div className="flex justify-center animate-in fade-in slide-in-from-bottom-4 duration-700">
                  <img 
                    src={logo} 
                    alt={`${service.name} logo`} 
                    className="h-24 w-auto object-contain drop-shadow-lg"
                    loading="eager"
                  />
                </div>
              )}
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-foreground tracking-tight leading-[1.1] animate-in fade-in slide-in-from-bottom-4 duration-700 delay-100">
                {cta?.title ? (
                  <>
                    <span className="text-foreground">{cta.title.split(' for ')[0]}</span>
                    {cta.title.includes(' for ') && (
                      <>
                        {' for '}
                        <span className="bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">{cta.title.split(' for ')[1]}</span>
                      </>
                    )}
                  </>
                ) : (
                  <>
                    <span className="text-foreground">{service.product_h1?.split(' for ')[0] || service.name}</span>
                    {service.product_h1?.includes(' for ') && (
                      <>
                        {' for '}
                        <span className="bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">{service.product_h1.split(' for ')[1]}</span>
                      </>
                    )}
                  </>
                )}
              </h1>
              <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed animate-in fade-in slide-in-from-bottom-4 duration-700 delay-200">
                {cta?.description || service.product_subheading}
              </p>
              <div className="flex flex-col sm:flex-row gap-5 justify-center items-center pt-4 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-300">
                <Button asChild size="lg" className="px-10 py-7 text-lg shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 font-semibold">
                  <Link to="/contact">
                    {cta?.button_text || "Get Protected Today"}
                  </Link>
                </Button>
                {service.company_url && (
                  <Button asChild size="lg" variant="outline" className="px-10 py-7 text-lg border-2 hover:bg-accent/50 font-semibold">
                    <a 
                      href={service.company_url} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-3"
                    >
                      Visit {service.brand || service.name.split(' ')[0]} <ExternalLink className="h-5 w-5" />
                    </a>
                  </Button>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Main Content */}
        <div className="bg-background">
          <div className="container mx-auto px-4 py-16 md:py-20">
            <div className="max-w-6xl mx-auto space-y-16 md:space-y-20">
            
            {/* Long Description - Overview */}
            {service.product_long_description && (
              <section className="max-w-4xl mx-auto text-center space-y-8 py-8">
                <h2 className="text-3xl md:text-5xl font-bold text-foreground tracking-tight">
                  {service.slug === 'stronglink-email-security' ? `Why Your Business Needs ${service.brand || service.name.split(' ')[0]}` : 'Overview'}
                </h2>
                <p className="text-lg md:text-2xl text-muted-foreground leading-relaxed">
                  {service.product_long_description}
                </p>
              </section>
            )}

            {/* Highlights - Key Benefits */}
            {service.product_highlights && service.product_highlights.length > 0 && (
              <section className="space-y-12 py-8">
                <div className="text-center space-y-5">
                  <h2 className="text-3xl md:text-5xl font-bold text-foreground tracking-tight">
                    {service.product_h1 || `Why Your Business Needs ${service.brand || service.name}`}
                  </h2>
                  {service.product_subheading && (
                    <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
                      {service.product_subheading}
                    </p>
                  )}
                </div>
                <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
                  {service.product_highlights.slice(0, 4).map((highlight, index) => {
                    const highlightObj = typeof highlight === 'string' ? { title: '', description: highlight } : highlight;
                    const icons = [Shield, Brain, Lock, ShieldCheck];
                    const Icon = icons[index] || Shield;
                    
                    return (
                      <Card key={index} className="group border-2 border-border/50 shadow-md hover:shadow-2xl hover:border-primary/30 transition-all duration-300 bg-gradient-to-br from-card to-card/50 backdrop-blur-sm hover:scale-[1.02]">
                        <CardContent className="p-8">
                          <div className="flex gap-5">
                            <div className="flex-shrink-0">
                              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary/20 to-primary/5 group-hover:from-primary/30 group-hover:to-primary/10 flex items-center justify-center transition-all duration-300 shadow-sm">
                                <Icon className="h-7 w-7 text-primary" />
                              </div>
                            </div>
                            <div>
                              <p className="font-bold text-foreground mb-2 text-lg leading-snug">
                                {highlightObj.description?.split('.')[0] || highlightObj.description}
                              </p>
                              {highlightObj.description?.includes('.') && (
                                <p className="text-base text-muted-foreground leading-relaxed">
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

            {/* Advanced Protection Section - Only for Stronglink */}
            {service.slug === 'stronglink-email-security' && service.product_highlights && service.product_highlights.length > 4 && (
              <section className="bg-gradient-to-br from-primary/5 via-muted/30 to-background -mx-4 px-4 md:-mx-8 md:px-8 lg:-mx-12 lg:px-12 py-20 md:py-24 rounded-2xl">
                <div className="max-w-7xl mx-auto space-y-12">
                  <div className="text-center space-y-6">
                    <h2 className="text-3xl md:text-5xl font-bold text-foreground tracking-tight">
                      Advanced Protection for Stronglink
                    </h2>
                    <p className="text-lg md:text-xl text-muted-foreground max-w-4xl mx-auto leading-relaxed">
                      Stronglink deployment typically takes 1-2 business days. Our team handles the complete setup including MX record configuration, policy customization, and user onboarding. Training sessions are included to ensure your team understands threat alerts and reporting tools.
                    </p>
                  </div>
                  <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
                    {service.product_highlights.slice(4).map((highlight, index) => {
                      const highlightObj = typeof highlight === 'string' ? { title: '', description: highlight } : highlight;
                      
                      return (
                        <Card key={index} className="border-2 border-border/50 shadow-lg hover:shadow-2xl hover:border-primary/30 transition-all duration-300 bg-card/80 backdrop-blur-sm hover:scale-[1.02]">
                          <CardContent className="p-8">
                            <h3 className="text-xl font-bold text-foreground flex items-start gap-4 leading-relaxed">
                              <div className="flex-shrink-0 w-2 h-8 bg-gradient-to-b from-primary to-primary/50 rounded-full mt-1" />
                              <span>{highlightObj.description?.split('.')[0] || highlightObj.description}</span>
                            </h3>
                            {highlightObj.description?.includes('.') && (
                              <p className="text-muted-foreground leading-relaxed mt-4 ml-6">
                                {highlightObj.description.split('.').slice(1).join('.').trim()}
                              </p>
                            )}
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
                  <section className="bg-background space-y-16 py-8">
                    <div className="text-center space-y-6">
                      <h2 className="text-3xl md:text-5xl font-bold text-foreground tracking-tight">
                        How {service.brand || service.name.split(' ')[0]} Works
                      </h2>
                      <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
                        Enterprise security without enterprise complexity
                      </p>
                    </div>
                    <div className="space-y-6 max-w-5xl mx-auto">
                      {steps.map((step: any) => (
                        <div key={step.step} className="group flex gap-8 p-8 rounded-2xl bg-card border-2 border-border/50 hover:border-primary/30 hover:shadow-2xl transition-all duration-300 hover:scale-[1.01]">
                          <div className="flex h-16 w-16 flex-shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-primary/70 text-primary-foreground font-bold text-2xl shadow-xl group-hover:shadow-2xl transition-all">
                            {step.step}
                          </div>
                          <div className="flex-1">
                            <h3 className="text-xl md:text-2xl font-bold text-foreground mb-4">{step.title}</h3>
                            <p className="text-muted-foreground leading-relaxed text-base md:text-lg">{step.description}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </section>
                );
              } else {
                // Fallback: Plain text layout (for other services)
                return (
                  <section className="bg-background space-y-12">
                    <div className="text-center">
                      <h2 className="text-3xl md:text-4xl font-bold text-foreground tracking-tight mb-4">
                        How {service.brand || service.name.split(' ')[0]} Works
                      </h2>
                      <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
                        Enterprise security without enterprise complexity
                      </p>
                    </div>
                    <div className="p-8 bg-muted/20 rounded-xl max-w-4xl mx-auto">
                      <div 
                        className="text-base md:text-lg text-muted-foreground leading-relaxed [&>p]:mb-4 [&>ul]:mb-4 [&>ul]:list-none [&>ul]:space-y-2 [&_strong]:text-foreground [&_strong]:font-semibold [&_strong]:block [&_strong]:mb-2 [&_strong]:text-lg"
                        dangerouslySetInnerHTML={{ __html: service.product_specs.replace(/\n/g, '<br/>') }} 
                      />
                    </div>
                  </section>
                );
              }
            })()}

            {/* Target Organizations - Only for Stronglink */}
            {slug === 'stronglink-email-security' && (
              <section className="bg-muted/20 -mx-4 px-4 md:-mx-8 md:px-8 lg:-mx-12 lg:px-12 py-16 md:py-20 rounded-2xl">
                <TargetOrganizations />
              </section>
            )}

            {/* FAQ */}
            {service.product_faq && service.product_faq.length > 0 && (
              <section className="bg-background space-y-16 py-8">
                <div className="text-center">
                  <h2 className="text-3xl md:text-5xl font-bold text-foreground tracking-tight">Frequently Asked Questions</h2>
                </div>
                <Accordion type="single" collapsible className="w-full max-w-4xl mx-auto space-y-5">
                  {service.product_faq.map((faq, index) => {
                    try {
                      const faqObj = typeof faq === 'string' ? JSON.parse(faq) : faq;
                      return (
                        <AccordionItem 
                          key={index} 
                          value={`faq-${index}`} 
                          className="border-2 border-border/50 rounded-xl px-8 bg-card/80 backdrop-blur-sm shadow-md hover:shadow-xl hover:border-primary/30 transition-all"
                        >
                          <AccordionTrigger className="text-left hover:no-underline py-6 [&[data-state=open]]:text-primary transition-colors">
                            <span className="font-bold text-lg text-foreground pr-4">{faqObj.question}</span>
                          </AccordionTrigger>
                          <AccordionContent className="text-muted-foreground pb-6 pt-2 leading-relaxed text-base">
                            <p className="leading-relaxed">{faqObj.answer}</p>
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
              <section className="bg-gradient-to-br from-muted/30 via-muted/20 to-background -mx-4 px-4 md:-mx-8 md:px-8 lg:-mx-12 lg:px-12 py-20 md:py-24 rounded-2xl space-y-16">
                <div className="text-center space-y-5">
                  <h2 className="text-3xl md:text-5xl font-bold text-foreground tracking-tight">Related Services</h2>
                  <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">Explore more solutions for your business</p>
                </div>
                <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 max-w-6xl mx-auto">
                  {related.map((relatedService) => {
                    const relatedLogo = getProductLogo(relatedService.slug);
                    return (
                      <Card key={relatedService.id} className="flex flex-col border border-border/50 hover:border-primary/20 hover:shadow-xl transition-all duration-300 bg-card">
                        <CardHeader className="pb-4">
                          {relatedLogo && (
                            <div className="mb-4">
                              <img 
                                src={relatedLogo} 
                                alt={`${relatedService.name} logo`}
                                className="h-14 w-auto object-contain"
                                loading="lazy"
                              />
                            </div>
                          )}
                          <CardTitle className="text-xl font-semibold text-foreground">
                            {relatedService.name}
                          </CardTitle>
                        </CardHeader>
                        <CardContent className="flex-1 flex flex-col">
                          <p className="text-muted-foreground mb-6 line-clamp-3 leading-relaxed flex-1">
                            {relatedService.description}
                          </p>
                          <Button variant="outline" size="default" asChild className="w-full">
                            <Link to={`/service/${relatedService.slug}`} className="inline-flex items-center gap-2">
                              Learn More
                              <ArrowRight className="h-4 w-4" />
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
