import { useState } from 'react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Check } from 'lucide-react';

// Product categories and data
const categories = [
  'Cloud & Infrastructure',
  'Security Solutions',
  'Finance & Accounting',
  'IT & Productivity',
  'CRM & Sales',
  'E-commerce & Marketing',
  'HR & People',
];

const products = [
  {
    name: 'Amazon Web Services (AWS)',
    category: 'Cloud & Infrastructure',
    slug: 'aws',
    description: 'Comprehensive cloud platform with hundreds of services for storage, computing, and AI.',
    features: [
      'Scalable infrastructure',
      'Global availability',
      'AI and machine learning',
      'Secure data storage',
    ],
  },
  {
    name: 'Microsoft Azure',
    category: 'Cloud & Infrastructure',
    slug: 'azure',
    description: 'Microsoft cloud platform with integration to existing Microsoft tools.',
    features: [
      'Hybrid cloud solutions',
      'DevOps tools',
      'AI and analytics',
      'Enterprise security',
    ],
  },
  {
    name: 'Google Cloud Platform',
    category: 'Cloud & Infrastructure',
    slug: 'gcp',
    description: 'Google cloud platform with focus on data, AI and containerization.',
    features: [
      'Kubernetes and containers',
      'BigQuery for data analysis',
      'Machine learning tools',
      'Global network',
    ],
  },
  {
    name: 'Norton Security',
    category: 'Security Solutions',
    slug: 'norton',
    description: 'Advanced antivirus and security protection for businesses and individuals.',
    features: [
      'Real-time malware protection',
      'VPN protection',
      'Identity protection',
      'Secure cloud backup',
    ],
  },
  {
    name: 'McAfee',
    category: 'Security Solutions',
    slug: 'mcafee',
    description: 'Comprehensive cybersecurity solution with enterprise focus.',
    features: [
      'Endpoint protection',
      'Firewall and intrusion prevention',
      'Email security',
      'Threat intelligence',
    ],
  },
  {
    name: 'QuickBooks',
    category: 'Finance & Accounting',
    slug: 'quickbooks',
    description: 'Popular accounting software for small and medium-sized businesses.',
    features: [
      'Automated bookkeeping',
      'Invoicing and payments',
      'Tax management',
      'Financial reporting',
    ],
  },
  {
    name: 'Fortnox',
    category: 'Finance & Accounting',
    slug: 'fortnox',
    description: 'Swedish cloud-based accounting system for businesses.',
    features: [
      'Bookkeeping and invoicing',
      'Bank integration',
      'Payroll management',
      'VAT reports',
    ],
  },
  {
    name: 'Xero',
    category: 'Finance & Accounting',
    slug: 'xero',
    description: 'Cloud-based accounting software with strong automation.',
    features: [
      'Real-time reporting',
      'Bank reconciliation',
      'Project and time tracking',
      'Multi-currency support',
    ],
  },
  {
    name: 'Microsoft 365',
    category: 'IT & Productivity',
    slug: 'microsoft-365',
    description: 'Complete productivity suite with Office apps and cloud services.',
    features: [
      'Word, Excel, PowerPoint',
      'Teams for collaboration',
      'OneDrive cloud storage',
      'Email with Outlook',
    ],
  },
  {
    name: 'Slack',
    category: 'IT & Productivity',
    slug: 'slack',
    description: 'Modern communication platform for teams and projects.',
    features: [
      'Channels and direct messages',
      'File sharing',
      'Integration with 2000+ apps',
      'Video and voice calls',
    ],
  },
  {
    name: 'Salesforce',
    category: 'CRM & Sales',
    slug: 'salesforce',
    description: 'World-leading CRM platform for sales and customer relationships.',
    features: [
      'Lead and sales management',
      'AI-driven sales insights',
      'Workflow automation',
      'Customizable dashboards',
    ],
  },
  {
    name: 'HubSpot',
    category: 'CRM & Sales',
    slug: 'hubspot',
    description: 'All-in-one platform for marketing, sales and customer service.',
    features: [
      'Free CRM',
      'Marketing automation',
      'Email tools',
      'Analytics and reports',
    ],
  },
  {
    name: 'Shopify',
    category: 'E-commerce & Marketing',
    slug: 'shopify',
    description: 'Leading e-commerce platform to start and run online stores.',
    features: [
      'Easy store builder',
      'Payment integration',
      'Product management',
      'Marketing tools',
    ],
  },
  {
    name: 'WooCommerce',
    category: 'E-commerce & Marketing',
    slug: 'woocommerce',
    description: 'Flexible e-commerce solution as WordPress plugin.',
    features: [
      'Open source and customizable',
      'Thousands of extensions',
      'SEO-optimized',
      'Full control over your store',
    ],
  },
  {
    name: 'BambooHR',
    category: 'HR & People',
    slug: 'bamboohr',
    description: 'HR platform for employee management and recruitment.',
    features: [
      'Employee database',
      'Time tracking',
      'Performance management',
      'Onboarding tools',
    ],
  },
  {
    name: 'Workday',
    category: 'HR & People',
    slug: 'workday',
    description: 'Enterprise HR and financial system in the cloud.',
    features: [
      'HCM and talent management',
      'Payroll administration',
      'Workforce planning',
      'Analytics and insights',
    ],
  },
  {
    name: 'Personio',
    category: 'HR & People',
    slug: 'personio',
    description: 'European HR platform for small and medium-sized businesses.',
    features: [
      'Recruitment and onboarding',
      'Absence management',
      'Payroll management',
      'Employee development',
    ],
  },
];

const Products = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');

  const filteredProducts = selectedCategory === 'All' 
    ? products 
    : products.filter(p => p.category === selectedCategory);

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    return sortOrder === 'asc' 
      ? a.name.localeCompare(b.name, 'sv')
      : b.name.localeCompare(a.name, 'sv');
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
                  A-Ö
                </Button>
                <Button
                  variant={sortOrder === 'desc' ? 'default' : 'outline'}
                  onClick={() => setSortOrder('desc')}
                  size="sm"
                >
                  Ö-A
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Products Grid */}
        <section className="py-20">
          <div className="container mx-auto px-6 md:px-12 lg:px-16">
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {sortedProducts.map((product) => (
                <Card key={product.slug} className="flex flex-col hover:shadow-lg transition-shadow">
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
                        {product.features.map((feature, idx) => (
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

            {sortedProducts.length === 0 && (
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
