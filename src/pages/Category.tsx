import { useEffect, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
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

type CategoryData = {
  category_h1: string;
  category_intro: string;
  category_filters: string[];
  category_long_description: string;
  category_faq: Array<{ question: string; answer: string }>;
  category_internal_links: Array<{ label: string; href: string }>;
  category_breadcrumbs: Array<{ label: string; href: string }>;
};

export default function Category() {
  const { category } = useParams<{ category: string }>();
  const { data } = useSiteContent();
  const [searchParams] = useSearchParams();
  const [products, setProducts] = useState<Product[]>([]);
  const [categoryData, setCategoryData] = useState<CategoryData | null>(null);
  const [selectedFilter, setSelectedFilter] = useState<string>('all');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Mock data baserat på kategori
    const mockCategoryData: Record<string, CategoryData> = {
      'security-solutions': {
        category_h1: 'Enterprise Security Solutions',
        category_intro: 'Protect your business with industry-leading security tools designed for modern threats.',
        category_filters: ['All', 'Email Security', 'Endpoint Protection', 'Identity Management'],
        category_long_description: `
          <h2>Comprehensive Security for Your Business</h2>
          <p>Our security solutions provide multi-layered protection against modern cyber threats. From email phishing to endpoint vulnerabilities, we help you build a robust security posture.</p>
          
          <h3>Why Choose Our Security Solutions?</h3>
          <ul>
            <li>24/7 monitoring and support</li>
            <li>AI-powered threat detection</li>
            <li>Compliance-ready (HIPAA, SOC 2, GDPR)</li>
            <li>Easy integration with existing tools</li>
          </ul>
        `,
        category_faq: [
          {
            question: 'How quickly can we implement these security solutions?',
            answer: 'Most solutions can be deployed within 1-3 days with our expert implementation team. We provide full onboarding and training.'
          },
          {
            question: 'Do you offer 24/7 support?',
            answer: 'Yes, all our security solutions include 24/7 monitoring and support with SLA-backed response times.'
          },
          {
            question: 'Are these solutions compliant with industry regulations?',
            answer: 'Absolutely. Our security tools are designed to meet HIPAA, SOC 2, GDPR, and other compliance requirements.'
          }
        ],
        category_internal_links: [
          { label: 'Cloud & Infrastructure', href: '/category/cloud-infrastructure' },
          { label: 'IT & Productivity', href: '/category/it-productivity' }
        ],
        category_breadcrumbs: [
          { label: 'Home', href: '/' },
          { label: 'Products', href: '/products' },
          { label: 'Security Solutions', href: '/category/security-solutions' }
        ]
      }
    };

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
        name: 'CrowdStrike Endpoint Protection',
        slug: 'crowdstrike',
        description: 'Next-generation antivirus and endpoint detection',
        category: 'Security Solutions',
        features: { features: ['Real-Time Threat Detection', 'Cloud-Native', 'Automated Response'] },
        is_featured: false,
        sort_order: 4
      }
    ];

    setCategoryData(mockCategoryData[category || ''] || mockCategoryData['security-solutions']);
    setProducts(mockProducts);
    setLoading(false);
  }, [category]);

  const headerData = data?.content?.header || {};
  const footerData = data?.content?.footer || {};

  const filteredProducts = selectedFilter === 'all' 
    ? products 
    : products.filter(p => p.name.toLowerCase().includes(selectedFilter.toLowerCase()));

  return (
    <div className="min-h-screen bg-background">
      <Header {...headerData} />
      
      <main className="container mx-auto px-4 py-16">
        {/* Breadcrumbs */}
        {categoryData?.category_breadcrumbs && (
          <nav className="mb-8 text-sm">
            <ol className="flex items-center space-x-2">
              {categoryData.category_breadcrumbs.map((crumb, idx) => (
                <li key={idx} className="flex items-center">
                  {idx > 0 && <span className="mx-2 text-muted-foreground">/</span>}
                  <Link to={crumb.href} className="text-primary hover:underline">
                    {crumb.label}
                  </Link>
                </li>
              ))}
            </ol>
          </nav>
        )}

        {/* Category H1 + Intro */}
        <div className="max-w-3xl mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            {categoryData?.category_h1 || 'Products'}
          </h1>
          <p className="text-lg text-muted-foreground">
            {categoryData?.category_intro}
          </p>
        </div>

        {/* Filters */}
        {categoryData?.category_filters && categoryData.category_filters.length > 0 && (
          <div className="mb-8 flex flex-wrap gap-2">
            {categoryData.category_filters.map((filter) => (
              <button
                key={filter}
                onClick={() => setSelectedFilter(filter.toLowerCase())}
                className={`px-4 py-2 rounded-lg transition-colors ${
                  selectedFilter === filter.toLowerCase()
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-muted hover:bg-muted/80'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        )}

        {/* Products Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {filteredProducts.map((product) => (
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
                  <div>
                    <p className="text-sm font-medium mb-2">Key Features:</p>
                    <ul className="text-sm text-muted-foreground space-y-1">
                      {product.features.features.slice(0, 3).map((feature, idx) => (
                        <li key={idx}>• {feature}</li>
                      ))}
                    </ul>
                  </div>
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

        {/* Long Description */}
        {categoryData?.category_long_description && (
          <div className="max-w-3xl mb-16 prose prose-lg">
            <div dangerouslySetInnerHTML={{ __html: categoryData.category_long_description }} />
          </div>
        )}

        {/* FAQ */}
        {categoryData?.category_faq && categoryData.category_faq.length > 0 && (
          <div className="max-w-3xl mb-16">
            <h2 className="text-3xl font-bold mb-6">Frequently Asked Questions</h2>
            <Accordion type="single" collapsible className="w-full">
              {categoryData.category_faq.map((faq, idx) => (
                <AccordionItem key={idx} value={`item-${idx}`}>
                  <AccordionTrigger>{faq.question}</AccordionTrigger>
                  <AccordionContent>{faq.answer}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        )}

        {/* Internal Links */}
        {categoryData?.category_internal_links && categoryData.category_internal_links.length > 0 && (
          <div className="max-w-3xl">
            <h3 className="text-xl font-semibold mb-4">Related Categories</h3>
            <div className="flex flex-wrap gap-3">
              {categoryData.category_internal_links.map((link, idx) => (
                <Link
                  key={idx}
                  to={link.href}
                  className="px-4 py-2 bg-muted hover:bg-muted/80 rounded-lg transition-colors"
                >
                  {link.label} →
                </Link>
              ))}
            </div>
          </div>
        )}
      </main>

      <Footer {...footerData} />
    </div>
  );
}
