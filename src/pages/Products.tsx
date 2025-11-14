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
import { useProducts } from "@/hooks/useProducts";
import { useCategoryContent } from "@/hooks/useCategoryContent";


const Products = () => {
  const { categorySlug } = useParams<{ categorySlug?: string }>();
  const navigate = useNavigate();
  
  const { data } = useSiteContent();
  const { products, loading } = useProducts({ siteId: data.site?.id });
  
  const [showInfoSection, setShowInfoSection] = useState(true);
  
  // Map slug to category name
  const slugToCategoryName = useMemo(() => {
    const map: Record<string, string> = {};
    const categories = Array.from(new Set(products.map(p => p.category).filter(Boolean)));
    categories.forEach(cat => {
      const slug = cat.toLowerCase().replace(/\s+&\s+/g, '-').replace(/\s+/g, '-');
      map[slug] = cat;
    });
    return map;
  }, [products]);
  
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
    : `Products | ${brandName}`;
  const pageDescription = selectedCategory !== "All" && categoryContent?.metaDescription
    ? categoryContent.metaDescription
    : `Browse our complete catalog of enterprise software solutions and cloud services at ${brandName}.`;
  const ogTitle = selectedCategory !== "All" && categoryContent?.ogTitle
    ? categoryContent.ogTitle
    : pageTitle;
  const ogDescription = selectedCategory !== "All" && categoryContent?.ogDescription
    ? categoryContent.ogDescription
    : pageDescription;
  
  // Extract unique categories from products and map to slugs
  const categories = useMemo(() => {
    return Array.from(new Set(products.map(p => p.category).filter(Boolean))).sort();
  }, [products]);
  
  const categoryToSlug = (category: string) => {
    return category.toLowerCase().replace(/\s+&\s+/g, '-').replace(/\s+/g, '-');
  };

  const filteredProducts = selectedCategory === "All" 
    ? products 
    : products.filter(p => p.category === selectedCategory);

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    return sortOrder === "asc" 
      ? a.name.localeCompare(b.name)
      : b.name.localeCompare(a.name);
  });
  
  // Generate JSON-LD schema for category
  const schemaMarkup = useMemo(() => {
    if (selectedCategory === "All" || !categoryContent) return null;
    
    const itemListElement = sortedProducts.map((product, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "item": {
        "@type": "Product",
        "name": product.name,
        "description": product.description,
      }
    }));
    
    return {
      "@context": "https://schema.org",
      "@type": "ItemList",
      "name": categoryContent.title || selectedCategory,
      "description": categoryContent.intro,
      "numberOfItems": sortedProducts.length,
      "itemListElement": itemListElement
    };
  }, [selectedCategory, categoryContent, sortedProducts]);

  return (
    <div className="min-h-screen flex flex-col">
      <Helmet>
        <title>{pageTitle}</title>
        <meta name="description" content={pageDescription} />
        <meta property="og:title" content={ogTitle} />
        <meta property="og:description" content={ogDescription} />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={ogTitle} />
        <meta name="twitter:description" content={ogDescription} />
        <link rel="canonical" href={`${window.location.origin}/products`} />
        {schemaMarkup && (
          <script type="application/ld+json">
            {JSON.stringify(schemaMarkup)}
          </script>
        )}
        {categoryContent?.breadcrumbs && (
          <script type="application/ld+json">
            {JSON.stringify({
              "@context": "https://schema.org",
              "@type": "BreadcrumbList",
              "itemListElement": categoryContent.breadcrumbs.map((crumb, index) => ({
                "@type": "ListItem",
                "position": index + 1,
                "name": crumb.label,
                "item": `${window.location.origin}${crumb.href}`
              }))
            })}
          </script>
        )}
      </Helmet>
      <Header />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-primary/10 via-background to-background py-12">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              {categoryContent?.breadcrumbs && (
                <Breadcrumbs items={categoryContent.breadcrumbs} />
              )}
              <div className="text-center">
                <h1 className="text-4xl md:text-5xl font-bold mb-4">
                  {selectedCategory !== "All" && categoryContent?.title 
                    ? categoryContent.title 
                    : "Our Products"}
                </h1>
                <p className="text-xl text-muted-foreground">
                  {selectedCategory !== "All" && categoryContent?.intro 
                    ? categoryContent.intro 
                    : "Explore our comprehensive range of professional software solutions."}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Category Long Description - Before Filter */}
        {selectedCategory !== "All" && categoryContent?.longDescription && (
          <section className="py-4 bg-gradient-to-br from-primary/5 via-background to-background">
            <div className="container mx-auto px-4">
              <div className="max-w-5xl mx-auto">
                {showInfoSection ? (
                  <Card className="border-2 shadow-xl bg-gradient-to-br from-card via-card to-primary/5 animate-fade-in relative">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setShowInfoSection(false)}
                      className="absolute top-2 right-2 text-xs text-muted-foreground hover:text-foreground z-10"
                    >
                      Hide
                    </Button>
                    <CardContent className="p-4 pt-8">
                      <div className="prose dark:prose-invert max-w-none">
                        <div 
                          className="text-foreground/90 leading-relaxed 
                          [&>h2]:text-lg [&>h2]:font-bold [&>h2]:mb-2 [&>h2]:text-foreground
                          [&>h3]:text-base [&>h3]:font-semibold [&>h3]:mt-3 [&>h3]:mb-1.5 [&>h3]:text-foreground/90
                          [&>p]:mb-2 [&>p]:text-sm [&>p]:leading-relaxed [&>p]:text-muted-foreground
                          [&>ul]:mb-3 [&>ul]:space-y-0.5
                          [&>li]:text-xs [&>li]:leading-relaxed"
                          dangerouslySetInnerHTML={{ __html: categoryContent.longDescription }} 
                        />
                      </div>
                    </CardContent>
                  </Card>
                ) : (
                  <div className="text-center">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setShowInfoSection(true)}
                      className="text-xs"
                    >
                      Show Category Info
                    </Button>
                  </div>
                )}
              </div>
            </div>
          </section>
        )}

        {/* Default SEO Section for "All Products" - Before Filter */}
        {selectedCategory === "All" && (
          <section className="py-4 bg-gradient-to-br from-primary/5 via-background to-background">
            <div className="container mx-auto px-4">
              <div className="max-w-5xl mx-auto">
                {showInfoSection ? (
                  <Card className="border-2 shadow-xl bg-gradient-to-br from-card via-card to-primary/5 animate-fade-in relative">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setShowInfoSection(false)}
                      className="absolute top-2 right-2 text-xs text-muted-foreground hover:text-foreground z-10"
                    >
                      Hide
                    </Button>
                    <CardContent className="p-4 pt-8">
                      <h2 className="text-lg font-bold mb-2 text-foreground">
                        Professional Software Solutions for Modern Businesses
                      </h2>
                      <p className="text-sm text-muted-foreground mb-2 leading-relaxed">
                        We offer a comprehensive range of industry-leading software solutions covering all aspects 
                        of modern business operations. From cloud infrastructure and security solutions to financial 
                        systems and HR platforms – our portfolio helps businesses digitalize and streamline their processes.
                      </p>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        Every product in our portfolio is carefully selected to meet high standards of functionality, 
                        security, and user-friendliness.
                      </p>
                    </CardContent>
                  </Card>
                ) : (
                  <div className="text-center">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setShowInfoSection(true)}
                      className="text-xs"
                    >
                      Show Info
                    </Button>
                  </div>
                )}
              </div>
            </div>
          </section>
        )}

        {/* Filter Section */}
        <section className="border-b bg-card py-8">
          <div className="container mx-auto px-4">
            <div className="max-w-5xl mx-auto text-center">
              <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-4">Filter by Category</p>
              <div className="flex flex-wrap gap-2 justify-center">
                <Link
                  to="/products"
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                    selectedCategory === "All" 
                      ? "bg-gradient-to-r from-teal-400 to-cyan-400 text-gray-900 shadow-md" 
                      : "bg-card border border-border text-foreground hover:bg-accent"
                  }`}
                >
                  All Products
                </Link>
                {categories.map(cat => (
                  <Link
                    key={cat}
                    to={`/products/${categoryToSlug(cat)}`}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                      selectedCategory === cat 
                        ? "bg-gradient-to-r from-teal-400 to-cyan-400 text-gray-900 shadow-md" 
                        : "bg-card border border-border text-foreground hover:bg-accent"
                    }`}
                  >
                    {cat}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Category Long Description - Moved Before Products */}
        {selectedCategory !== "All" && categoryContent?.longDescription && (
          <section className="py-4 bg-gradient-to-br from-primary/5 via-background to-background">
            <div className="container mx-auto px-4">
              <div className="max-w-5xl mx-auto">
                {showInfoSection ? (
                  <Card className="border-2 shadow-xl bg-gradient-to-br from-card via-card to-primary/5 animate-fade-in relative">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setShowInfoSection(false)}
                      className="absolute top-2 right-2 text-xs text-muted-foreground hover:text-foreground z-10"
                    >
                      Hide
                    </Button>
                    <CardContent className="p-4 pt-8">
                      <div className="prose dark:prose-invert max-w-none">
                        <div 
                          className="text-foreground/90 leading-relaxed 
                          [&>h2]:text-lg [&>h2]:font-bold [&>h2]:mb-2 [&>h2]:text-foreground
                          [&>h3]:text-base [&>h3]:font-semibold [&>h3]:mt-3 [&>h3]:mb-1.5 [&>h3]:text-foreground/90
                          [&>p]:mb-2 [&>p]:text-sm [&>p]:leading-relaxed [&>p]:text-muted-foreground
                          [&>ul]:mb-3 [&>ul]:space-y-0.5
                          [&>li]:text-xs [&>li]:leading-relaxed"
                          dangerouslySetInnerHTML={{ __html: categoryContent.longDescription }} 
                        />
                      </div>
                    </CardContent>
                  </Card>
                ) : (
                  <div className="text-center">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setShowInfoSection(true)}
                      className="text-xs"
                    >
                      Show Category Info
                    </Button>
                  </div>
                )}
              </div>
            </div>
          </section>
        )}

        {/* Default SEO Section for "All Products" - Moved Before Products */}
        {selectedCategory === "All" && (
          <section className="py-4 bg-gradient-to-br from-primary/5 via-background to-background">
            <div className="container mx-auto px-4">
              <div className="max-w-5xl mx-auto">
                {showInfoSection ? (
                  <Card className="border-2 shadow-xl bg-gradient-to-br from-card via-card to-primary/5 animate-fade-in relative">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setShowInfoSection(false)}
                      className="absolute top-2 right-2 text-xs text-muted-foreground hover:text-foreground z-10"
                    >
                      Hide
                    </Button>
                    <CardContent className="p-4 pt-8">
                      <h2 className="text-lg font-bold mb-2 text-foreground">
                        Professional Software Solutions for Modern Businesses
                      </h2>
                      <p className="text-sm text-muted-foreground mb-2 leading-relaxed">
                        We offer a comprehensive range of industry-leading software solutions covering all aspects 
                        of modern business operations. From cloud infrastructure and security solutions to financial 
                        systems and HR platforms – our portfolio helps businesses digitalize and streamline their processes.
                      </p>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        Every product in our portfolio is carefully selected to meet high standards of functionality, 
                        security, and user-friendliness.
                      </p>
                    </CardContent>
                  </Card>
                ) : (
                  <div className="text-center">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setShowInfoSection(true)}
                      className="text-xs"
                    >
                      Show Info
                    </Button>
                  </div>
                )}
              </div>
            </div>
          </section>
        )}

        {/* Products Grid */}
        <section className="py-10">
          <div className="container mx-auto px-4">
            <div className="max-w-7xl mx-auto">
              {/* Sort Controls */}
              <div className="flex items-center justify-end gap-2 mb-6">
                <span className="text-xs text-muted-foreground">Sort:</span>
                <button
                  onClick={() => setSortOrder("asc")}
                  className={`px-3 py-1 rounded text-xs font-medium transition-all ${
                    sortOrder === "asc" 
                      ? "bg-gradient-to-r from-teal-400 to-cyan-400 text-gray-900" 
                      : "bg-card border border-border text-foreground hover:bg-accent"
                  }`}
                >
                  A-Z
                </button>
                <button
                  onClick={() => setSortOrder("desc")}
                  className={`px-3 py-1 rounded text-xs font-medium transition-all ${
                    sortOrder === "desc" 
                      ? "bg-gradient-to-r from-teal-400 to-cyan-400 text-gray-900" 
                      : "bg-card border border-border text-foreground hover:bg-accent"
                  }`}
                >
                  Z-A
                </button>
              </div>
            {loading ? (
              <div className="text-center py-12">
                <p className="text-muted-foreground">Loading products...</p>
              </div>
            ) : sortedProducts.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-muted-foreground">No products found.</p>
              </div>
            ) : (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {sortedProducts.map((product) => (
                  <Link key={product.id} to={`/product/${product.slug}`} className="block group">
                    <Card className="h-full flex flex-col hover:shadow-lg transition-all hover:-translate-y-1 cursor-pointer">
                      <CardHeader>
                        <div className="mb-2">
                          <Badge variant="secondary">{product.category || 'Uncategorized'}</Badge>
                        </div>
                        <CardTitle className="text-xl group-hover:text-primary transition-colors">{product.name}</CardTitle>
                        <CardDescription className="line-clamp-2">
                          {(product.description || '').slice(0, 120)}
                        </CardDescription>
                      </CardHeader>
                      <CardContent className="flex flex-col flex-1">
                        {Array.isArray(product.product_highlights) && product.product_highlights.length > 0 && (
                          <ul className="space-y-2 mb-4">
                            {product.product_highlights.slice(0, 3).map((highlight: any, idx: number) => {
                              const title = typeof highlight === 'object' ? highlight.title : highlight;
                              return (
                                <li key={idx} className="flex items-start">
                                  <span className="text-primary mr-2">•</span>
                                  <span className="text-sm text-muted-foreground">{title}</span>
                                </li>
                              );
                            })}
                          </ul>
                        )}
                        <div className="w-full mt-auto pt-4 text-center">
                          <span className="text-sm font-medium bg-gradient-to-r from-teal-400 to-cyan-400 text-gray-900 px-6 py-2 rounded-lg inline-block group-hover:opacity-90 transition-opacity">
                            Learn More →
                          </span>
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                ))}
              </div>
            )}
            </div>
          </div>
        </section>

        {/* Category FAQ */}
      </main>

      <Footer />
    </div>
  );
};

export default Products;
