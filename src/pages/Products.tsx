import { useState, useEffect, useMemo } from "react";
import { Helmet } from "react-helmet";
import { Link, useParams, useNavigate } from "react-router-dom";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { useSiteContent } from "@/lib/site-content";
import { useProducts } from "@/hooks/useProducts";
import { useCategoryContent } from "@/hooks/useCategoryContent";
import heroTech from "@/assets/hero-tech-animated.jpg";

const Products = () => {
  const { categorySlug } = useParams<{ categorySlug?: string }>();
  const navigate = useNavigate();
  
  const { data } = useSiteContent();
  const { products, loading } = useProducts({ siteId: data.site?.id });
  
  const slugToCategoryName = useMemo(() => {
    const map: Record<string, string> = {};
    const categories = Array.from(new Set(products.map(p => p.category).filter(Boolean)));
    categories.forEach(cat => {
      const slug = cat.toLowerCase().replace(/\s+&\s+/g, '-').replace(/\s+/g, '-');
      map[slug] = cat;
    });
    return map;
  }, [products]);
  
  const selectedCategory = categorySlug ? (slugToCategoryName[categorySlug] || "All") : "All";
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");

  const brandName = data.content?.site?.brand_name || 'Denver Infra';
  const { content: categoryContent } = useCategoryContent(data.site?.id || '', categorySlug || '');
  
  const pageTitle = selectedCategory !== "All" && categoryContent?.metaTitle ? categoryContent.metaTitle : `Products | ${brandName}`;
  const pageDescription = selectedCategory !== "All" && categoryContent?.metaDescription ? categoryContent.metaDescription : `Browse our complete catalog of enterprise software solutions and cloud services at ${brandName}.`;
  
  const categories = useMemo(() => {
    return Array.from(new Set(products.map(p => p.category).filter(Boolean))).sort();
  }, [products]);
  
  const categoryToSlug = (category: string) => {
    return category.toLowerCase().replace(/\s+&\s+/g, '-').replace(/\s+/g, '-');
  };

  const filteredProducts = selectedCategory === "All" ? products : products.filter(p => p.category === selectedCategory);
  const sortedProducts = [...filteredProducts].sort((a, b) => sortOrder === "asc" ? a.name.localeCompare(b.name) : b.name.localeCompare(a.name));

  return (
    <div className="min-h-screen flex flex-col">
      <Helmet>
        <title>{pageTitle}</title>
        <meta name="description" content={pageDescription} />
      </Helmet>
      <Header />
      <main className="flex-1">
      <div className="relative min-h-[300px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url(${heroTech})`, opacity: 0.08 }} />
        <div className="absolute inset-0 bg-gradient-to-b from-background/95 via-background/90 to-background" />
        <div className="container relative z-10 px-4 md:px-12 lg:px-24 py-12">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              {selectedCategory !== "All" && categoryContent?.title ? categoryContent.title : "Our Products"}
            </h1>
            {selectedCategory !== "All" && categoryContent?.intro && (
              <p className="text-xl text-muted-foreground mb-8">{categoryContent.intro}</p>
            )}
          </div>
        </div>
      </div>

      {selectedCategory === "All" && (
        <div className="container mx-auto px-4 md:px-12 lg:px-24 py-2">
          <div className="max-w-4xl mx-auto">
            <div className="bg-card/50 backdrop-blur-sm border border-border/50 rounded-lg p-8 shadow-sm">
              <h2 className="text-2xl font-bold text-primary mb-4">
                Professional Software <span className="font-bold">Solutions</span> for Modern Businesses
              </h2>
              <div className="prose prose-lg max-w-none">
                <p className="text-muted-foreground leading-relaxed">
                  Discover our comprehensive suite of enterprise-grade software solutions designed to transform your business operations.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

        <section className="py-8 bg-muted/30">
          <div className="container mx-auto px-4 md:px-12 lg:px-24">
            <div className="flex flex-col lg:flex-row gap-6 items-start lg:items-center justify-between">
              <div className="flex flex-wrap gap-2">
                <Button variant={selectedCategory === "All" ? "default" : "outline"} onClick={() => navigate('/products')} size="sm">All Products</Button>
                {categories.map((category) => (
                  <Button key={category} variant={selectedCategory === category ? "default" : "outline"} onClick={() => navigate(`/products/${categoryToSlug(category)}`)} size="sm">{category}</Button>
                ))}
              </div>
              <div className="flex items-center gap-2">
                <span className="text-sm text-muted-foreground">Sort:</span>
                <Button variant={sortOrder === "asc" ? "default" : "outline"} onClick={() => setSortOrder("asc")} size="sm">A-Z</Button>
                <Button variant={sortOrder === "desc" ? "default" : "outline"} onClick={() => setSortOrder("desc")} size="sm">Z-A</Button>
              </div>
            </div>
          </div>
        </section>

        <section className="py-12 bg-background">
          <div className="container mx-auto px-4 md:px-12 lg:px-24">
            {loading ? (
              <div className="text-center py-12"><p className="text-muted-foreground">Loading products...</p></div>
            ) : sortedProducts.length === 0 ? (
              <div className="text-center py-12"><p className="text-muted-foreground">No products found in this category.</p></div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {sortedProducts.map((product) => (
                  <Link key={product.id} to={`/product/${product.slug}`} className="group">
                    <Card className="h-full transition-all duration-300 hover:shadow-xl hover:scale-105 border-2 hover:border-primary/50">
                      <CardHeader>
                        <div className="flex items-start justify-between mb-2">
                          <CardTitle className="text-xl group-hover:text-primary transition-colors">{product.name}</CardTitle>
                          {product.category && <Badge variant="secondary" className="ml-2 shrink-0">{product.category}</Badge>}
                        </div>
                        <CardDescription className="line-clamp-2">{product.description}</CardDescription>
                      </CardHeader>
                      <CardContent>
                        {product.product_highlights && (
                          <Accordion type="single" collapsible>
                            <AccordionItem value="highlights" className="border-none">
                              <AccordionTrigger className="text-sm py-2 hover:no-underline">
                                <span className="text-primary font-medium">View Highlights</span>
                              </AccordionTrigger>
                              <AccordionContent>
                                <div className="text-sm text-muted-foreground prose prose-sm max-w-none" dangerouslySetInnerHTML={{ __html: product.product_highlights }} />
                              </AccordionContent>
                            </AccordionItem>
                          </Accordion>
                        )}
                      </CardContent>
                    </Card>
                  </Link>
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

export default Products;
