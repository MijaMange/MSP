import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { useSiteContent } from '@/lib/site-content';
import { Check } from 'lucide-react';

type Product = {
  id: string;
  name: string;
  slug: string;
  description: string;
  category: string;
  features: string[];
};

const CATEGORIES = [
  'Cloud & Infrastructure',
  'Security Solutions',
  'Finance & Accounting',
  'IT & Productivity',
  'CRM & Sales',
  'E-commerce & Marketing',
  'HR & People'
];

// Mock data - ersätts senare med databas-anrop
const MOCK_PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Stronglink Email Security',
    slug: 'stronglink',
    description: 'AI-powered email protection with 24/7 support',
    category: 'Security Solutions',
    features: ['AI-Powered Threat Detection', 'Real-Time Email Filtering', 'Zero-Day Protection', '24/7 Texas-Based Support', 'HIPAA & Compliance Ready']
  },
  {
    id: '2',
    name: 'Okta Identity Management',
    slug: 'okta',
    description: 'Enterprise identity and access management solution',
    category: 'Security Solutions',
    features: ['Single Sign-On (SSO)', 'Multi-Factor Authentication', 'Lifecycle Management', 'Universal Directory']
  },
  {
    id: '3',
    name: 'CrowdStrike Endpoint Protection',
    slug: 'crowdstrike',
    description: 'Next-generation antivirus and endpoint detection',
    category: 'Security Solutions',
    features: ['Real-Time Threat Detection', 'Cloud-Native Architecture', 'Automated Response', 'Threat Intelligence']
  },
  {
    id: '4',
    name: 'Amazon Web Services',
    slug: 'aws',
    description: 'Leading cloud computing platform',
    category: 'Cloud & Infrastructure',
    features: ['Compute', 'Storage', 'Database', 'Machine Learning']
  },
  {
    id: '5',
    name: 'Microsoft Azure',
    slug: 'azure',
    description: "Microsoft's cloud computing platform",
    category: 'Cloud & Infrastructure',
    features: ['Virtual Machines', 'App Services', 'SQL Database', 'Active Directory']
  },
  {
    id: '6',
    name: 'Google Cloud Platform',
    slug: 'gcp',
    description: "Google's cloud infrastructure and services",
    category: 'Cloud & Infrastructure',
    features: ['Compute Engine', 'Cloud Storage', 'BigQuery', 'Kubernetes']
  },
  {
    id: '7',
    name: 'QuickBooks Online',
    slug: 'quickbooks',
    description: 'Cloud-based accounting software for small businesses',
    category: 'Finance & Accounting',
    features: ['Invoicing', 'Expense Tracking', 'Financial Reports', 'Tax Preparation']
  },
  {
    id: '8',
    name: 'Xero',
    slug: 'xero',
    description: 'Beautiful accounting software for growing businesses',
    category: 'Finance & Accounting',
    features: ['Bank Reconciliation', 'Invoicing', 'Expense Claims', 'Financial Reporting']
  },
  {
    id: '9',
    name: 'Microsoft 365',
    slug: 'm365',
    description: 'Complete productivity platform with Office apps',
    category: 'IT & Productivity',
    features: ['Office Apps', 'OneDrive', 'Teams', 'Exchange Online', 'SharePoint']
  },
  {
    id: '10',
    name: 'Google Workspace',
    slug: 'google-workspace',
    description: 'Cloud-based productivity and collaboration suite',
    category: 'IT & Productivity',
    features: ['Gmail', 'Drive', 'Meet', 'Calendar', 'Docs, Sheets, Slides']
  },
  {
    id: '11',
    name: 'Slack',
    slug: 'slack',
    description: 'Team communication and collaboration platform',
    category: 'IT & Productivity',
    features: ['Channels', 'Direct Messaging', 'File Sharing', 'App Integrations']
  },
  {
    id: '12',
    name: 'Salesforce',
    slug: 'salesforce',
    description: "World's #1 CRM platform",
    category: 'CRM & Sales',
    features: ['Contact Management', 'Sales Pipeline', 'Reporting', 'Mobile App']
  },
  {
    id: '13',
    name: 'HubSpot CRM',
    slug: 'hubspot-crm',
    description: 'Free and powerful CRM for growing teams',
    category: 'CRM & Sales',
    features: ['Contact Management', 'Deal Pipeline', 'Email Tracking', 'Meeting Scheduler']
  },
  {
    id: '14',
    name: 'Shopify',
    slug: 'shopify',
    description: 'Leading e-commerce platform for online stores',
    category: 'E-commerce & Marketing',
    features: ['Online Store', 'Payment Processing', 'Inventory Management', 'Marketing Tools']
  },
  {
    id: '15',
    name: 'HubSpot Marketing',
    slug: 'hubspot-marketing',
    description: 'Inbound marketing automation platform',
    category: 'E-commerce & Marketing',
    features: ['Email Marketing', 'Lead Generation', 'Social Media', 'Analytics']
  },
  {
    id: '16',
    name: 'Gusto',
    slug: 'gusto',
    description: 'All-in-one payroll and HR platform',
    category: 'HR & People',
    features: ['Payroll Processing', 'Benefits Administration', 'Time Tracking', 'Onboarding']
  },
  {
    id: '17',
    name: 'BambooHR',
    slug: 'bamboohr',
    description: 'Comprehensive HR information system',
    category: 'HR & People',
    features: ['Employee Database', 'Time Off Tracking', 'Performance Management', 'Applicant Tracking']
  }
];

export default function Products() {
  const { data } = useSiteContent();
  const [products, setProducts] = useState<Product[]>(MOCK_PRODUCTS);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>(MOCK_PRODUCTS);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');

  useEffect(() => {
    let result = [...products];

    // Filter by category
    if (selectedCategory !== 'All') {
      result = result.filter(p => p.category === selectedCategory);
    }

    // Sort alphabetically
    result.sort((a, b) => {
      if (sortOrder === 'asc') {
        return a.name.localeCompare(b.name);
      } else {
        return b.name.localeCompare(a.name);
      }
    });

    setFilteredProducts(result);
  }, [selectedCategory, sortOrder, products]);

  const headerData = data?.content?.header || {};
  const footerData = data?.content?.footer || {};

  const getProductsByCategory = (category: string) => {
    return filteredProducts.filter(p => p.category === category);
  };

  const categoriesToShow = selectedCategory === 'All' 
    ? CATEGORIES 
    : CATEGORIES.filter(c => c === selectedCategory);

  return (
    <div className="min-h-screen bg-background">
      <Header {...headerData} />
      
      <main className="container mx-auto px-4 py-16">
        {/* H1 + Intro */}
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Our Products & Solutions
          </h1>
          <p className="text-lg text-muted-foreground">
            Browse our comprehensive portfolio of enterprise software solutions. 
            We partner with industry-leading providers to deliver the best tools for your business needs.
          </p>
        </div>

        {/* Filters & Sorting */}
        <div className="mb-12 space-y-6">
          {/* Category Filter */}
          <div>
            <h3 className="text-sm font-medium mb-3">Filter by Category</h3>
            <div className="flex flex-wrap gap-2">
              <Button
                variant={selectedCategory === 'All' ? 'default' : 'outline'}
                onClick={() => setSelectedCategory('All')}
                size="sm"
              >
                All Products
              </Button>
              {CATEGORIES.map((category) => (
                <Button
                  key={category}
                  variant={selectedCategory === category ? 'default' : 'outline'}
                  onClick={() => setSelectedCategory(category)}
                  size="sm"
                >
                  {category}
                </Button>
              ))}
            </div>
          </div>

          {/* Sort */}
          <div className="flex items-center gap-4">
            <h3 className="text-sm font-medium">Sort:</h3>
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

        {/* Categories & Products */}
        <div className="space-y-16">
          {categoriesToShow.map((category) => {
            const categoryProducts = getProductsByCategory(category);
            if (categoryProducts.length === 0) return null;

            return (
              <section key={category}>
                <div className="mb-8">
                  <h2 className="text-3xl font-bold mb-2">{category}</h2>
                  <p className="text-muted-foreground">
                    {categoryProducts.length} {categoryProducts.length === 1 ? 'product' : 'products'}
                  </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {categoryProducts.map((product) => (
                    <Card key={product.id} className="hover:shadow-lg transition-shadow">
                      <CardHeader>
                        <CardTitle className="text-xl mb-2">{product.name}</CardTitle>
                        <CardDescription>{product.description}</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-4">
                          {/* Features */}
                          <div>
                            <p className="text-sm font-medium mb-3">Key Features:</p>
                            <ul className="space-y-2">
                              {product.features.slice(0, 5).map((feature, idx) => (
                                <li key={idx} className="flex items-start text-sm text-muted-foreground">
                                  <Check className="w-4 h-4 mr-2 mt-0.5 text-primary flex-shrink-0" />
                                  <span>{feature}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          {/* Category Badge */}
                          <Badge variant="outline">{product.category}</Badge>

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
            );
          })}
        </div>

        {/* SEO Text Section */}
        <div className="mt-20 max-w-3xl mx-auto prose prose-lg">
          <h2>Enterprise Software Solutions for Modern Businesses</h2>
          <p>
            Our curated portfolio of enterprise software solutions helps businesses of all sizes improve productivity, 
            enhance security, and drive growth. From cloud infrastructure to HR management, we partner with industry 
            leaders to provide best-in-class tools tailored to your needs.
          </p>
          <p>
            Whether you're looking for cybersecurity solutions, productivity tools, or CRM platforms, our expert team 
            can help you choose and implement the right software for your organization.
          </p>
        </div>
      </main>

      <Footer {...footerData} />
    </div>
  );
}
