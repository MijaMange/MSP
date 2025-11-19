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
    const cats = Array.from(new Set(services.map(s => s.category).filter(Boolean))).sort();
    // Move Security Solutions to the top
    const securityIndex = cats.findIndex(cat => cat.toLowerCase().includes('security'));
    if (securityIndex > 0) {
      const [security] = cats.splice(securityIndex, 1);
      cats.unshift(security);
    }
    return cats;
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
        {/* Hero Section with tint overlay */}
        <section className="relative py-16 md:py-20 overflow-hidden">
          <div 
            className="absolute inset-0 z-0"
            style={{
              background: 'linear-gradient(135deg, hsl(var(--primary) / 0.03) 0%, hsl(var(--accent) / 0.06) 100%)',
            }}
          />
          
          <div className="container max-w-5xl mx-auto px-4 relative z-10">
            <Breadcrumbs items={breadcrumbItems} />
            
            <div className="max-w-3xl mx-auto text-center mt-8">
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
                {categoryContent?.title || (selectedCategory === "All" 
                  ? <>Complete SaaS <span className="text-primary">Solutions</span> Catalog</>
                  : `${selectedCategory} Solutions`
                )}
              </h1>
              <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                {categoryContent?.intro || (selectedCategory === "All"
                  ? `We specialize in Stronglink email security while helping you discover the best SaaS solutions for your ${brandName.includes('Texas') ? 'Texas' : 'business'}. Transparent guidance with direct vendor links.`
                  : `Explore our ${selectedCategory.toLowerCase()} solutions and services.`
                )}
              </p>
            </div>
          </div>
        </section>

        {/* Services by Category or Filtered List */}
        {selectedCategory === "All" ? (
          /* Show all categories with their services */
          <div className="bg-background py-20">
            <div className="space-y-24">
              {categories.map(category => {
                const catSlug = categoryToSlug(category);
                const catServices = servicesByCategory[category] || [];
                
                return (
                  <CategorySection
                    key={category}
                    category={category}
                    description={`Comprehensive ${category.toLowerCase()} tools and services`}
                    services={catServices}
                    categorySlug={catSlug}
                  />
                );
              })}
            </div>
          </div>
        ) : (
          /* Show filtered services for selected category */
          <section className="py-20 bg-background">
            <div className="container mx-auto px-4">
              <div className="mb-12 flex items-center justify-between">
                <div>
                  <h2 className="text-4xl font-bold mb-3">{selectedCategory}</h2>
                  <p className="text-muted-foreground text-lg">
                    {filteredServices.length} {filteredServices.length === 1 ? 'solution' : 'solutions'} available
                  </p>
                </div>
                <Badge variant="secondary" className="text-base px-6 py-2 font-semibold">
                  {filteredServices.length}
                </Badge>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredServices.map((service) => (
                  <ServiceCard key={service.id} service={service} />
                ))}
              </div>
              {filteredServices.length === 0 && (
                <div className="text-center py-12">
                  <p className="text-muted-foreground">No services found in this category.</p>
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
