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
    description: 'Omfattande molnplattform med hundratals tjänster för lagring, beräkning och AI.',
    features: [
      'Skalbar infrastruktur',
      'Global tillgänglighet',
      'AI och maskininlärning',
      'Säker datalagring',
    ],
  },
  {
    name: 'Microsoft Azure',
    category: 'Cloud & Infrastructure',
    slug: 'azure',
    description: 'Microsofts molnplattform med integration till befintliga Microsoft-verktyg.',
    features: [
      'Hybrid cloud-lösningar',
      'DevOps-verktyg',
      'AI och analytics',
      'Enterprise-säkerhet',
    ],
  },
  {
    name: 'Google Cloud Platform',
    category: 'Cloud & Infrastructure',
    slug: 'gcp',
    description: 'Googles molnplattform med fokus på data, AI och containerisering.',
    features: [
      'Kubernetes och containers',
      'BigQuery för dataanalys',
      'Machine learning verktyg',
      'Global nätverk',
    ],
  },
  {
    name: 'Norton Security',
    category: 'Security Solutions',
    slug: 'norton',
    description: 'Avancerat antivirus och säkerhetsskydd för företag och privatpersoner.',
    features: [
      'Realtidsskydd mot malware',
      'VPN-skydd',
      'Identitetsskydd',
      'Säker moln-backup',
    ],
  },
  {
    name: 'McAfee',
    category: 'Security Solutions',
    slug: 'mcafee',
    description: 'Heltäckande cybersäkerhetslösning med företagsfokus.',
    features: [
      'Endpoint protection',
      'Brandvägg och intrångsskydd',
      'Email-säkerhet',
      'Threat intelligence',
    ],
  },
  {
    name: 'QuickBooks',
    category: 'Finance & Accounting',
    slug: 'quickbooks',
    description: 'Populär bokföringsprogramvara för små och medelstora företag.',
    features: [
      'Automatisk bokföring',
      'Fakturering och betalningar',
      'Skattehantering',
      'Finansiell rapportering',
    ],
  },
  {
    name: 'Fortnox',
    category: 'Finance & Accounting',
    slug: 'fortnox',
    description: 'Svenskt molnbaserat ekonomisystem för företag.',
    features: [
      'Bokföring och fakturering',
      'Integration med banker',
      'Lönehantering',
      'Momsrapporter',
    ],
  },
  {
    name: 'Xero',
    category: 'Finance & Accounting',
    slug: 'xero',
    description: 'Molnbaserad bokföringsprogramvara med stark automation.',
    features: [
      'Realtidsrapportering',
      'Bankavstämning',
      'Projekt- och tidrapportering',
      'Multi-currency support',
    ],
  },
  {
    name: 'Microsoft 365',
    category: 'IT & Productivity',
    slug: 'microsoft-365',
    description: 'Komplett produktivitetssvit med Office-appar och molntjänster.',
    features: [
      'Word, Excel, PowerPoint',
      'Teams för samarbete',
      'OneDrive molnlagring',
      'Email med Outlook',
    ],
  },
  {
    name: 'Slack',
    category: 'IT & Productivity',
    slug: 'slack',
    description: 'Modern kommunikationsplattform för team och projekt.',
    features: [
      'Kanaler och direktmeddelanden',
      'Fildelning',
      'Integration med 2000+ appar',
      'Video- och röstsamtal',
    ],
  },
  {
    name: 'Salesforce',
    category: 'CRM & Sales',
    slug: 'salesforce',
    description: 'Världsledande CRM-plattform för försäljning och kundrelationer.',
    features: [
      'Lead- och säljhantering',
      'AI-driven försäljningsinsikt',
      'Automation av arbetsflöden',
      'Anpassningsbara dashboards',
    ],
  },
  {
    name: 'HubSpot',
    category: 'CRM & Sales',
    slug: 'hubspot',
    description: 'All-in-one plattform för marketing, försäljning och kundservice.',
    features: [
      'Gratis CRM',
      'Marketing automation',
      'Email-verktyg',
      'Analytics och rapporter',
    ],
  },
  {
    name: 'Shopify',
    category: 'E-commerce & Marketing',
    slug: 'shopify',
    description: 'Ledande e-handelsplattform för att starta och driva online-butiker.',
    features: [
      'Enkel butiksbyggare',
      'Betalningsintegration',
      'Produkthantering',
      'Marketing-verktyg',
    ],
  },
  {
    name: 'WooCommerce',
    category: 'E-commerce & Marketing',
    slug: 'woocommerce',
    description: 'Flexibel e-handelslösning som WordPress-plugin.',
    features: [
      'Open source och anpassningsbar',
      'Tusentals tillägg',
      'SEO-optimerad',
      'Fullständig kontrolle över butiken',
    ],
  },
  {
    name: 'BambooHR',
    category: 'HR & People',
    slug: 'bamboohr',
    description: 'HR-plattform för medarbetarhantering och rekrytering.',
    features: [
      'Medarbetardatabas',
      'Tidrapportering',
      'Performance management',
      'Onboarding-verktyg',
    ],
  },
  {
    name: 'Workday',
    category: 'HR & People',
    slug: 'workday',
    description: 'Enterprise HR och ekonomisystem i molnet.',
    features: [
      'HCM och talanghantering',
      'Löneadministration',
      'Workforce planning',
      'Analytics och insights',
    ],
  },
  {
    name: 'Personio',
    category: 'HR & People',
    slug: 'personio',
    description: 'Europeisk HR-plattform för små och medelstora företag.',
    features: [
      'Rekrytering och onboarding',
      'Frånvarohantering',
      'Lönehantering',
      'Medarbetarutveckling',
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
        <section className="bg-gradient-to-br from-primary/10 via-background to-secondary/10 py-16">
          <div className="container mx-auto px-4">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Våra Produkter</h1>
            <p className="text-lg text-muted-foreground max-w-2xl">
              Utforska vårt omfattande sortiment av professionella mjukvarulösningar. 
              Bläddra bland kategorier och hitta rätt verktyg för ditt företags behov.
            </p>
          </div>
        </section>

        {/* Filters */}
        <section className="border-b bg-card">
          <div className="container mx-auto px-4 py-6">
            <div className="flex flex-col md:flex-row gap-4 md:items-center md:justify-between">
              <div className="flex flex-wrap gap-2">
                <Badge
                  variant={selectedCategory === 'All' ? 'default' : 'outline'}
                  className="cursor-pointer px-4 py-2"
                  onClick={() => setSelectedCategory('All')}
                >
                  Alla kategorier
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
        <section className="py-16">
          <div className="container mx-auto px-4">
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
                      <a href={`/products/${product.slug}`}>Läs mer</a>
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>

            {sortedProducts.length === 0 && (
              <div className="text-center py-12">
                <p className="text-muted-foreground">Inga produkter hittades i denna kategori.</p>
              </div>
            )}
          </div>
        </section>

        {/* SEO Section */}
        <section className="bg-muted/30 py-12">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto prose prose-slate dark:prose-invert">
              <h2 className="text-2xl font-bold mb-4">Professionella Mjukvarulösningar för Moderna Företag</h2>
              <p className="text-muted-foreground">
                Vi erbjuder ett omfattande utbud av branschledande mjukvarulösningar som täcker alla aspekter 
                av modern verksamhet. Från molninfrastruktur och säkerhetslösningar till ekonomisystem och 
                HR-plattformar – vårt sortiment hjälper företag att digitalisera och effektivisera sina processer.
              </p>
              <p className="text-muted-foreground">
                Varje produkt i vårt sortiment är noggrant utvald för att möta höga krav på funktionalitet, 
                säkerhet och användarvänlighet. Oavsett om du driver ett litet företag eller en stor organisation, 
                hittar du verktyg som passar dina specifika behov och hjälper dig att växa.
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
