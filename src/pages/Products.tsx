import { useState } from "react";
import { Helmet } from "react-helmet";
import { Link } from "react-router-dom";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useSiteContent } from "@/lib/site-content";
import { useProducts } from "@/hooks/useProducts";

const Products = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");
  const { data } = useSiteContent();
  const { products, loading } = useProducts({ siteId: data.site?.id });

  const brandName = data.content?.site?.brand_name || 'Denver Infra';
  const pageTitle = `Products | ${brandName}`;
  const pageDescription = `Browse our complete catalog of enterprise software solutions and cloud services at ${brandName}.`;

  // Extract unique categories from products
  const categories = Array.from(
    new Set(products.map(p => p.category).filter(Boolean))
  ).sort();

  const filteredProducts = selectedCategory === "All" 
    ? products 
    : products.filter(p => p.category === selectedCategory);

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    return sortOrder === "asc" 
      ? a.name.localeCompare(b.name)
      : b.name.localeCompare(a.name);
  });

  return (
    <div className="min-h-screen flex flex-col">
      <Helmet>
        <title>{pageTitle}</title>
        <meta name="description" content={pageDescription} />
        <link rel="canonical" href={`${window.location.origin}/products`} />
      </Helmet>
      <Header />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-primary/10 via-background to-background py-12">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-4xl md:text-5xl font-bold mb-4">Our Products</h1>
              <p className="text-xl text-muted-foreground">
                Explore our comprehensive range of professional software solutions.
              </p>
            </div>
          </div>
        </section>

        {/* Filter Section */}
        <section className="border-b bg-card py-8">
          <div className="container mx-auto px-4">
            <div className="max-w-5xl mx-auto">
              <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
                {/* Categories */}
                <div className="flex-1">
                  <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-3">Filter by Category</p>
                  <div className="flex flex-wrap gap-2">
                    <button
                      onClick={() => setSelectedCategory("All")}
                      className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                        selectedCategory === "All" 
                          ? "bg-gradient-to-r from-teal-400 to-cyan-400 text-gray-900 shadow-md" 
                          : "bg-muted text-muted-foreground hover:bg-muted/80"
                      }`}
                    >
                      All Products
                    </button>
                    {categories.map(cat => (
                      <button
                        key={cat}
                        onClick={() => setSelectedCategory(cat)}
                        className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                          selectedCategory === cat 
                            ? "bg-gradient-to-r from-teal-400 to-cyan-400 text-gray-900 shadow-md" 
                            : "bg-muted text-muted-foreground hover:bg-muted/80"
                        }`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>
                
                {/* Sort */}
                <div className="flex flex-col items-start lg:items-end">
                  <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-3">Sort</p>
                  <div className="flex gap-2">
                    <button
                      onClick={() => setSortOrder("asc")}
                      className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                        sortOrder === "asc" 
                          ? "bg-gradient-to-r from-teal-400 to-cyan-400 text-gray-900 shadow-md" 
                          : "bg-muted text-muted-foreground hover:bg-muted/80"
                      }`}
                    >
                      A-Z
                    </button>
                    <button
                      onClick={() => setSortOrder("desc")}
                      className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                        sortOrder === "desc" 
                          ? "bg-gradient-to-r from-teal-400 to-cyan-400 text-gray-900 shadow-md" 
                          : "bg-muted text-muted-foreground hover:bg-muted/80"
                      }`}
                    >
                      Z-A
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Products Grid */}
        <section className="py-10">
          <div className="container mx-auto px-4">
            <div className="max-w-7xl mx-auto">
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
                  <Card key={product.id} className="flex flex-col hover:shadow-lg transition-shadow">
                    <CardHeader>
                      <div className="mb-2">
                        <Badge variant="secondary">{product.category || 'Uncategorized'}</Badge>
                      </div>
                      <CardTitle className="text-xl">{product.name}</CardTitle>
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
                      <Button asChild className="w-full mt-auto bg-gradient-to-r from-teal-400 to-cyan-400 text-gray-900 hover:opacity-90 transition-opacity">
                        <Link to={`/product/${product.slug}`}>Learn More</Link>
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
            </div>
          </div>
        </section>

        {/* SEO Section */}
        <section className="bg-muted/30 py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-2xl font-bold mb-4">Professional Software Solutions for Modern Businesses</h2>
              <p className="text-muted-foreground mb-4">
                We offer a comprehensive range of industry-leading software solutions covering all aspects 
                of modern business operations. From cloud infrastructure and security solutions to financial 
                systems and HR platforms – our portfolio helps businesses digitalize and streamline their processes.
              </p>
              <p className="text-muted-foreground">
                Every product in our portfolio is carefully selected to meet high standards of functionality, 
                security, and user-friendliness.
              </p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Products;
