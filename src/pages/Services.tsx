import { useState, useEffect, useMemo } from "react";
import { Helmet } from "react-helmet";
import { useParams } from "react-router-dom";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ServiceCard } from "@/components/ServiceCard";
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
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");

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

  const sortedServices = [...filteredServices].sort((a, b) => {
    return sortOrder === "asc" 
      ? a.name.localeCompare(b.name)
      : b.name.localeCompare(a.name);
  });
  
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
        <section className="bg-gradient-to-b from-muted/30 to-background py-16 border-b">
          <div className="container mx-auto px-4">
            <Breadcrumbs items={breadcrumbItems} />
            
            <div className="max-w-3xl mt-8">
              <h1 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">
                {selectedCategory === 'All' 
                  ? 'Our Services'
                  : categoryContent?.title || selectedCategory
                }
              </h1>
              {(selectedCategory === 'All' || categoryContent?.intro) && (
                <p className="text-lg text-muted-foreground">
                  {selectedCategory === 'All'
                    ? 'Explore our comprehensive range of enterprise software solutions and cloud services.'
                    : categoryContent?.intro
                  }
                </p>
              )}
            </div>
          </div>
        </section>

        {/* Filter Section */}
        <section className="border-b bg-background/50 sticky top-0 z-10 backdrop-blur-sm">
          <div className="container mx-auto px-4 py-4">
            <div className="flex flex-wrap gap-2">
              <a href="/services">
                <Badge 
                  variant={selectedCategory === "All" ? "default" : "outline"}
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

        {/* Services Grid */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            {loading ? (
              <div className="text-center py-12">
                <p className="text-muted-foreground">Loading services...</p>
              </div>
            ) : sortedServices.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-muted-foreground">No services found in this category.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {sortedServices.map((service) => (
                  <ServiceCard key={service.id} service={service} />
                ))}
              </div>
            )}
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
};

export default Services;
