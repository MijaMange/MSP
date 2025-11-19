import { useState, useEffect, useMemo } from "react";
import { Helmet } from "react-helmet";
import { Link, useParams, useNavigate } from "react-router-dom";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { useSiteContent } from "@/lib/site-content";
import { useServices } from "@/hooks/useServices";
import { useCategoryContent } from "@/hooks/useCategoryContent";


const Services = () => {
  const { categorySlug } = useParams<{ categorySlug?: string }>();
  const navigate = useNavigate();
  
  const { data } = useSiteContent();
  const { services, loading } = useServices({ siteId: data.site?.id });
  
  const [showInfoSection, setShowInfoSection] = useState(true);
  
  // Map slug to category name
  const slugToCategoryName = useMemo(() => {
    const map: Record<string, string> = {};
    const categories = Array.from(new Set(services.map(p => p.category).filter(Boolean)));
    categories.forEach(cat => {
      const slug = cat.toLowerCase().replace(/\s+&\s+/g, '-').replace(/\s+/g, '-');
      map[slug] = cat;
    });
    return map;
  }, [services]);
  
  // Determine selected category from URL slug
  const selectedCategory = categorySlug ? (slugToCategoryName[categorySlug] || "All") : "All";
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");

  const brandName = data.content?.site?.brand_name || 'Denver Infra';
  // Use categorySlug from URL directly
  const { content: categoryContent } = useCategoryContent(
    data.site?.id || '', 
    categorySlug || ''
  );
  
  // Use category-specific metadata if available, otherwise use defaults
  const pageTitle = selectedCategory !== "All" && categoryContent?.metaTitle 
    ? categoryContent.metaTitle 
    : `Services | ${brandName}`;
  const pageDescription = selectedCategory !== "All" && categoryContent?.metaDescription
    ? categoryContent.metaDescription
    : `Browse our complete catalog of enterprise software solutions and cloud services at ${brandName}.`;
  const ogTitle = selectedCategory !== "All" && categoryContent?.ogTitle
    ? categoryContent.ogTitle
    : pageTitle;
  const ogDescription = selectedCategory !== "All" && categoryContent?.ogDescription
    ? categoryContent.ogDescription
    : pageDescription;
  
  // Extract unique categories from services and map to slugs
  const categories = useMemo(() => {
    return Array.from(new Set(services.map(p => p.category).filter(Boolean))).sort();
  }, [services]);
  
  const categoryToSlug = (category: string) => {
    return category.toLowerCase().replace(/\s+&\s+/g, '-').replace(/\s+/g, '-');
  };

  const filteredServices = selectedCategory === "All" 
    ? services 
    : services.filter(p => p.category === selectedCategory);

  const sortedServices = [...filteredServices].sort((a, b) => {
    return sortOrder === "asc" 
      ? a.name.localeCompare(b.name)
      : b.name.localeCompare(a.name);
  });
  
  // Generate JSON-LD schema for category
  const schemaMarkup = useMemo(() => {
    if (selectedCategory === "All" || !categoryContent) return null;
    
    const itemListElement = sortedServices.map((service, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "item": {
        "@type": "Service",
        "name": service.name,
        "description": service.description,
      }
    }));
    
    return {
      "@context": "https://schema.org",
      "@type": "ItemList",
      "name": categoryContent.title || selectedCategory,
      "description": categoryContent.intro,
      "numberOfItems": sortedServices.length,
      "itemListElement": itemListElement
    };
  }, [selectedCategory, categoryContent, sortedServices]);
  
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": window.location.origin
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "Services",
        "item": `${window.location.origin}/services`
      },
      ...(selectedCategory !== "All" ? [{
        "@type": "ListItem",
        "position": 3,
        "name": selectedCategory,
        "item": window.location.href
      }] : [])
    ]
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Helmet>
        <title>{pageTitle}</title>
        <meta name="description" content={pageDescription} />
        <meta property="og:title" content={ogTitle} />
        <meta property="og:description" content={ogDescription} />
        <meta property="og:type" content="website" />
        <link rel="canonical" href={selectedCategory === "All" ? `${window.location.origin}/services` : window.location.href} />
        {schemaMarkup && (
          <script type="application/ld+json">
            {JSON.stringify(schemaMarkup)}
          </script>
        )}
        <script type="application/ld+json">
          {JSON.stringify(breadcrumbSchema)}
        </script>
      </Helmet>
      
      <Header />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative py-16 bg-gradient-to-br from-primary/5 via-background to-background overflow-hidden">
          <div className="absolute inset-0 bg-grid-white/[0.02] bg-[size:60px_60px]" />
          <div className="container mx-auto px-4 relative z-10">
            <Breadcrumbs 
              items={[
                { label: 'Home', href: '/' },
                { label: 'Services', href: '/services' },
                ...(selectedCategory !== "All" ? [{ label: selectedCategory, href: '#' }] : [])
              ]}
            />
            <div className="max-w-3xl mt-6">
              <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text">
                {categoryContent?.title || (selectedCategory === "All" ? "All Services" : selectedCategory)}
              </h1>
              <p className="text-lg text-muted-foreground">
                {categoryContent?.intro || `Explore our ${selectedCategory === "All" ? "complete range of" : selectedCategory} enterprise solutions`}
              </p>
            </div>
          </div>
        </section>

        {/* Filter Section */}
        <section className="border-b bg-muted/30">
          <div className="container mx-auto px-4 py-6">
            <div className="flex flex-wrap gap-2">
              <Button
                variant={selectedCategory === "All" ? "default" : "outline"}
                size="sm"
                onClick={() => navigate('/services')}
              >
                All Services
              </Button>
              {categories.map((category) => (
                <Button
                  key={category}
                  variant={selectedCategory === category ? "default" : "outline"}
                  size="sm"
                  onClick={() => navigate(`/services/${categoryToSlug(category)}`)}
                >
                  {category}
                </Button>
              ))}
            </div>
          </div>
        </section>

        {/* Services Grid */}
        <section className="py-12">
          <div className="container mx-auto px-4">
            <div className="flex justify-between items-center mb-6">
              <p className="text-muted-foreground">
                {loading ? 'Loading...' : `${sortedServices.length} service${sortedServices.length !== 1 ? 's' : ''} found`}
              </p>
              <div className="flex gap-2">
                <Button
                  variant={sortOrder === "asc" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSortOrder("asc")}
                >
                  A-Z
                </Button>
                <Button
                  variant={sortOrder === "desc" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSortOrder("desc")}
                >
                  Z-A
                </Button>
              </div>
            </div>

            {loading ? (
              <div className="text-center py-12">
                <p className="text-muted-foreground">Loading services...</p>
              </div>
            ) : sortedServices.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-muted-foreground">No services found in this category.</p>
              </div>
            ) : (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {sortedServices.map((service) => (
                  <Link key={service.id} to={`/service/${service.slug}`}>
                    <Card className="h-full hover:shadow-lg transition-shadow">
                      <CardHeader>
                        <div className="flex items-start justify-between mb-2">
                          <Badge variant="secondary">{service.category}</Badge>
                        </div>
                        <CardTitle className="text-xl">{service.name}</CardTitle>
                        <CardDescription className="line-clamp-2">
                          {service.product_subheading || service.description}
                        </CardDescription>
                      </CardHeader>
                      <CardContent>
                        {service.product_highlights && service.product_highlights.length > 0 && (
                          <ul className="space-y-2">
                            {service.product_highlights.slice(0, 3).map((highlight, idx) => (
                              <li key={idx} className="text-sm text-muted-foreground flex items-start gap-2">
                                <span className="text-primary mt-0.5">•</span>
                                <span>{highlight.title}</span>
                              </li>
                            ))}
                          </ul>
                        )}
                      </CardContent>
                    </Card>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Category Info Section */}
        {selectedCategory !== "All" && categoryContent && showInfoSection && (
          <section className="py-12 bg-muted/30">
            <div className="container mx-auto px-4 max-w-4xl">
              <button
                onClick={() => setShowInfoSection(false)}
                className="float-right text-muted-foreground hover:text-foreground"
                aria-label="Close info section"
              >
                ✕
              </button>
              
              {categoryContent.faq && categoryContent.faq.length > 0 && (
                <div>
                  <h2 className="text-2xl font-bold mb-6">Frequently Asked Questions</h2>
                  <Accordion type="single" collapsible className="w-full">
                    {categoryContent.faq.map((item, idx) => (
                      <AccordionItem key={idx} value={`item-${idx}`}>
                        <AccordionTrigger>{item.question}</AccordionTrigger>
                        <AccordionContent className="text-muted-foreground">
                          {item.answer}
                        </AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
                </div>
              )}
            </div>
          </section>
        )}
      </main>
      
      <Footer />
    </div>
  );
};

export default Services;
