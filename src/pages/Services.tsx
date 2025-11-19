import { useMemo } from "react";
import { Helmet } from "react-helmet";
import { useParams } from "react-router-dom";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ServiceCard } from "@/components/ServiceCard";
import { CategorySection } from "@/components/CategorySection";
import { Badge } from "@/components/ui/badge";
import { useSiteContent } from "@/lib/site-content";
import { useServices } from "@/hooks/useServices";
import { useCategoryContent } from "@/hooks/useCategoryContent";

const Services = () => {
  const { categorySlug } = useParams<{ categorySlug?: string }>();
  
  const { data } = useSiteContent();
  const { services, loading } = useServices({ siteId: data.site?.id });
  
  const slugToCategoryName = useMemo(() => {
    const map: Record<string, string> = {};
    const categories = Array.from(new Set(services.map(s => s.category).filter(Boolean)));
    categories.forEach(cat => {
      const slug = cat.toLowerCase().replace(/\s+&\s+/g, '-').replace(/\s+/g, '-');
      map[slug] = cat;
    });
    return map;
  }, [services]);
  
  const selectedCategory = categorySlug ? (slugToCategoryName[categorySlug] || "All") : "All";

  const brandName = data.content?.site?.brand_name || 'Denver Infra';
  const { content: categoryContent } = useCategoryContent(
    data.site?.id || '', 
    categorySlug || ''
  );
  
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
  
  const categories = useMemo(() => {
    return Array.from(new Set(services.map(s => s.category).filter(Boolean))).sort();
  }, [services]);
  
  const categoryToSlug = (category: string) => {
    return category.toLowerCase().replace(/\s+&\s+/g, '-').replace(/\s+/g, '-');
  };

  const filteredServices = selectedCategory === "All" 
    ? services 
    : services.filter(s => s.category === selectedCategory);

  // Group services by category for the new layout
  const servicesByCategory = useMemo(() => {
    const grouped: Record<string, typeof services> = {};
    services.forEach(service => {
      const cat = service.category || 'Other';
      if (!grouped[cat]) grouped[cat] = [];
      grouped[cat].push(service);
    });
    return grouped;
  }, [services]);
  
  const schemaMarkup = useMemo(() => {
    if (selectedCategory === "All" || !categoryContent) return null;
    
    const itemListElement = filteredServices.map((service, index) => ({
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
      "numberOfItems": filteredServices.length,
      "itemListElement": itemListElement
    };
  }, [selectedCategory, categoryContent, filteredServices]);

  const breadcrumbItems = [
    { label: 'Home', href: '/' },
    { label: 'Services', href: '/services' },
    ...(selectedCategory !== 'All' ? [{ label: selectedCategory, href: `/services/${categoryToSlug(selectedCategory)}` }] : [])
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Helmet>
        <title>{pageTitle}</title>
        <meta name="description" content={pageDescription} />
        <meta property="og:title" content={ogTitle} />
        <meta property="og:description" content={ogDescription} />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary" />
        <meta name="twitter:title" content={ogTitle} />
        <meta name="twitter:description" content={ogDescription} />
        {schemaMarkup && (
          <script type="application/ld+json">
            {JSON.stringify(schemaMarkup)}
          </script>
        )}
      </Helmet>
      
      <Header />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-gradient-to-b from-muted/30 to-background py-16 md:py-20 border-b">
          <div className="container mx-auto px-4">
            <Breadcrumbs items={breadcrumbItems} />
            
            <div className="max-w-4xl mx-auto text-center mt-8">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-foreground">
                {selectedCategory === 'All' 
                  ? (
                      <>
                        Complete <span className="text-primary">SaaS Solutions</span> Catalog
                      </>
                    )
                  : categoryContent?.title || selectedCategory
                }
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
                {selectedCategory === 'All'
                  ? `We specialize in ${brandName} while helping you discover the best SaaS solutions for your business. Transparent guidance with direct vendor links.`
                  : categoryContent?.intro || `Explore our ${selectedCategory.toLowerCase()} solutions.`
                }
              </p>
            </div>
          </div>
        </section>

        {/* Category Filter (only show when viewing specific category) */}
        {selectedCategory !== "All" && (
          <section className="border-b bg-background/50 sticky top-0 z-10 backdrop-blur-sm">
            <div className="container mx-auto px-4 py-4">
              <div className="flex flex-wrap gap-2">
                <a href="/services">
                  <Badge 
                    variant="outline"
                    className="cursor-pointer hover:bg-primary/10 transition-colors"
                  >
                    All Services
                  </Badge>
                </a>
                {categories.map((category) => (
                  <a key={category} href={`/services/${categoryToSlug(category)}`}>
                    <Badge 
                      variant={selectedCategory === category ? "default" : "outline"}
                      className="cursor-pointer hover:bg-primary/10 transition-colors"
                    >
                      {category}
                    </Badge>
                  </a>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Content: Either grouped by categories (All) or filtered list (specific category) */}
        {loading ? (
          <section className="py-16">
            <div className="container mx-auto px-4">
              <div className="text-center py-12">
                <p className="text-muted-foreground">Loading services...</p>
              </div>
            </div>
          </section>
        ) : selectedCategory === "All" ? (
          // Show all services grouped by category
          <div>
            {categories.map((category) => {
              const categoryServices = servicesByCategory[category] || [];
              if (categoryServices.length === 0) return null;
              
              return (
                <CategorySection
                  key={category}
                  category={category}
                  description={`${category} tools and services`}
                  services={categoryServices}
                  categorySlug={categoryToSlug(category)}
                />
              );
            })}
          </div>
        ) : (
          // Show filtered services for specific category
          <section className="py-16">
            <div className="container mx-auto px-4">
              {filteredServices.length === 0 ? (
                <div className="text-center py-12">
                  <p className="text-muted-foreground">No services found in this category.</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredServices.map((service) => (
                    <ServiceCard key={service.id} service={service} />
                  ))}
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
