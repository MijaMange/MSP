import { useState } from 'react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Check } from 'lucide-react';
import { useProducts } from '@/hooks/useProducts';
import { useSiteContent } from '@/lib/site-content';

const Products = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');
  
  const { data: siteData } = useSiteContent();
  const { products, loading } = useProducts({ 
    siteId: siteData?.site?.id 
  });

  // Extract unique categories from products
  const categories = Array.from(
    new Set(products.map(p => p.category).filter(Boolean))
  ).sort();

  const filteredProducts = selectedCategory === 'All' 
    ? products 
    : products.filter(p => p.category === selectedCategory);

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    return sortOrder === 'asc' 
      ? a.name.localeCompare(b.name)
      : b.name.localeCompare(a.name);
  });

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-primary/10 via-background to-secondary/10 py-20">
          <div className="container mx-auto px-6 md:px-12 lg:px-16">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Our Products</h1>
            <p className="text-lg text-muted-foreground max-w-2xl">
              Explore our comprehensive range of professional software solutions. 
              Browse categories and find the right tools for your business needs.
            </p>
          </div>
        </section>

        {/* Filters */}
        <section className="border-b bg-card">
          <div className="container mx-auto px-6 md:px-12 lg:px-16 py-8">
            <div className="flex flex-col md:flex-row gap-4 md:items-center md:justify-between">
              <div className="flex flex-wrap gap-2">
                <Badge
                  variant={selectedCategory === 'All' ? 'default' : 'outline'}
                  className="cursor-pointer px-4 py-2"
                  onClick={() => setSelectedCategory('All')}
                >
                  All categories
                </Badge>
                {categories.map(cat => (
                  <Badge
                    key={cat}
                    variant={selectedCategory === cat ? 'default' : 'outline'}
                    className="cursor-pointer px-4 py-2"
                    onClick={() => setSelectedCategory(cat)}
                  >
                    {cat}
                  </Badge>
                ))}
              </div>
              
              <div className="flex gap-2">
                <Button
                  variant={sortOrder === 'asc' ? 'default' : 'outline'}
                  onClick={() => setSortOrder('asc')}
                  size="sm"
                >
                  A-Z
                </Button>
                <Button
                  variant={sortOrder === 'desc' ? 'default' : 'outline'}
                  onClick={() => setSortOrder('desc')}
                  size="sm"
                >
                  Z-A
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Products Grid */}
        <section className="py-20">
          <div className="container mx-auto px-6 md:px-12 lg:px-16">
            {loading ? (
              <div className="text-center py-12">
                <p className="text-muted-foreground">Loading products...</p>
              </div>
            ) : (
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {sortedProducts.map((product) => (
                  <Card key={product.id} className="flex flex-col hover:shadow-lg transition-shadow">
                    <CardHeader>
                      <div className="mb-2">
                        <Badge variant="secondary">{product.category}</Badge>
                      </div>
                      <CardTitle className="text-xl">{product.name}</CardTitle>
                      <CardDescription>{product.description}</CardDescription>
                    </CardHeader>
                    <CardContent className="flex-1 flex flex-col">
                      <div className="flex-1 mb-4">
                        <ul className="space-y-2">
                          {product.features.slice(0, 4).map((feature, idx) => (
                            <li key={idx} className="flex items-start gap-2">
                              <Check className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                              <span className="text-sm">{feature}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <Button asChild className="w-full">
                        <a href={`/products/${product.slug}`}>Learn more</a>
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}

            {!loading && sortedProducts.length === 0 && (
              <div className="text-center py-12">
                <p className="text-muted-foreground">No products found in this category.</p>
              </div>
            )}
          </div>
        </section>

        {/* SEO Section */}
        <section className="bg-muted/30 py-16">
          <div className="container mx-auto px-6 md:px-12 lg:px-16">
            <div className="max-w-4xl mx-auto prose prose-slate dark:prose-invert">
              <h2 className="text-2xl font-bold mb-4">Professional Software Solutions for Modern Businesses</h2>
              <p className="text-muted-foreground">
                We offer a comprehensive range of industry-leading software solutions covering all aspects 
                of modern business operations. From cloud infrastructure and security solutions to financial 
                systems and HR platforms – our portfolio helps businesses digitalize and streamline their processes.
              </p>
              <p className="text-muted-foreground">
                Every product in our portfolio is carefully selected to meet high standards of functionality, 
                security, and user-friendliness. Whether you run a small business or a large organization, 
                you'll find tools that fit your specific needs and help you grow.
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
