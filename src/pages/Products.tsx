import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useSiteContent } from '@/lib/site-content';

type Product = {
  id: string;
  name: string;
  slug: string;
  description: string;
  category: string;
  features: { features: string[] };
  is_featured: boolean;
  sort_order: number;
};

type CategoryGroup = {
  name: string;
  products: Product[];
};

export default function Products() {
  const { data } = useSiteContent();
  const [searchParams] = useSearchParams();
  const [categories, setCategories] = useState<CategoryGroup[]>([]);
  const [loading, setLoading] = useState(true);

  const DOMAIN = searchParams.get('domain') || 
    localStorage.getItem('admin-selected-domain') || 
    window.location.hostname || 
    'secure-texas.local';

  useEffect(() => {
    // Mock data - i produktionen skulle detta hämtas från API/databas
    const mockProducts: Product[] = [
      {
        id: '1',
        name: 'Stronglink Email Security',
        slug: 'stronglink',
        description: 'AI-powered email protection with 24/7 support',
        category: 'Security Solutions',
        features: { features: ['AI-Powered Threat Detection', '24/7 Support', 'HIPAA Ready'] },
        is_featured: true,
        sort_order: 1
      },
      {
        id: '2',
        name: 'Amazon Web Services',
        slug: 'aws',
        description: 'Leading cloud computing platform',
        category: 'Cloud & Infrastructure',
        features: { features: ['Compute', 'Storage', 'Database'] },
        is_featured: true,
        sort_order: 31
      },
      {
        id: '3',
        name: 'HubSpot CRM',
        slug: 'hubspot-crm',
        description: 'Free and powerful CRM for growing teams',
        category: 'CRM & Sales',
        features: { features: ['Contact Management', 'Deal Pipeline', 'Email Tracking'] },
        is_featured: true,
        sort_order: 27
      },
      {
        id: '4',
        name: 'Microsoft 365',
        slug: 'm365',
        description: 'Complete productivity platform',
        category: 'IT & Productivity',
        features: { features: ['Office Apps', 'OneDrive', 'Teams'] },
        is_featured: true,
        sort_order: 7
      },
      {
        id: '5',
        name: 'QuickBooks Online',
        slug: 'quickbooks',
        description: 'Cloud-based accounting software',
        category: 'Finance & Accounting',
        features: { features: ['Invoicing', 'Expense Tracking', 'Financial Reports'] },
        is_featured: true,
        sort_order: 11
      },
      {
        id: '6',
        name: 'Gusto',
        slug: 'gusto',
        description: 'All-in-one payroll and HR platform',
        category: 'HR & People',
        features: { features: ['Payroll Processing', 'Benefits', 'Time Tracking'] },
        is_featured: true,
        sort_order: 16
      }
    ];

    // Gruppera produkter per kategori
    const grouped = mockProducts.reduce((acc, product) => {
      const existing = acc.find(g => g.name === product.category);
      if (existing) {
        existing.products.push(product);
      } else {
        acc.push({ name: product.category, products: [product] });
      }
      return acc;
    }, [] as CategoryGroup[]);

    // Sortera produkter inom varje kategori
    grouped.forEach(group => {
      group.products.sort((a, b) => a.sort_order - b.sort_order);
    });

    setCategories(grouped);
    setLoading(false);
  }, []);

  const headerData = data?.content?.header || {};
  const footerData = data?.content?.footer || {};

  return (
    <div className="min-h-screen bg-background">
      <Header {...headerData} />
      
      <main className="container mx-auto px-4 py-16">
        {/* H1 + Intro */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Our Product Portfolio
          </h1>
          <p className="text-lg text-muted-foreground">
            Explore our comprehensive suite of enterprise solutions designed to help your business thrive. 
            From cloud infrastructure to cybersecurity, we partner with industry leaders to deliver the best tools for your team.
          </p>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="text-center py-12">
            <p className="text-muted-foreground">Loading products...</p>
          </div>
        )}

        {/* Categories + Products */}
        {!loading && categories.map((category) => (
          <section key={category.name} className="mb-16">
            <div className="mb-8">
              <h2 className="text-3xl font-bold mb-2">{category.name}</h2>
              <Link 
                to={`/category/${category.name.toLowerCase().replace(/\s+&\s+/g, '-').replace(/\s+/g, '-')}`}
                className="text-primary hover:underline"
              >
                View all {category.name} →
              </Link>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {category.products.map((product) => (
                <Card key={product.id} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex items-start justify-between mb-2">
                      <CardTitle className="text-xl">{product.name}</CardTitle>
                      {product.is_featured && (
                        <Badge variant="secondary">Featured</Badge>
                      )}
                    </div>
                    <CardDescription>{product.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {/* Features */}
                      <div>
                        <p className="text-sm font-medium mb-2">Key Features:</p>
                        <ul className="text-sm text-muted-foreground space-y-1">
                          {product.features.features.slice(0, 3).map((feature, idx) => (
                            <li key={idx}>• {feature}</li>
                          ))}
                        </ul>
                      </div>

                      {/* Category Badge */}
                      <div>
                        <Badge variant="outline">{product.category}</Badge>
                      </div>

                      {/* CTA */}
                      <Link 
                        to={`/product/${product.slug}`}
                        className="inline-block w-full text-center px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-colors"
                      >
                        Learn More
                      </Link>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>
        ))}
      </main>

      <Footer {...footerData} />
    </div>
  );
}
