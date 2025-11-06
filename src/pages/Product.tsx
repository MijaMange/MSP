import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { useSiteContent } from '@/lib/site-content';
import { Check, Shield, Zap, Users } from 'lucide-react';

type ProductData = {
  name: string;
  slug: string;
  description: string;
  category: string;
  product_subheading: string;
  product_setup: string;
  product_highlights: string[];
  product_specs: Record<string, string>;
  product_long_description: string;
  product_faq: Array<{ question: string; answer: string }>;
  product_reviews: Array<{ author: string; rating: number; text: string }>;
  product_related: Array<{ name: string; slug: string }>;
  features: string[];
  is_featured: boolean;
};

export default function Product() {
  const { slug } = useParams<{ slug: string }>();
  const { data } = useSiteContent();
  const [product, setProduct] = useState<ProductData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Mock data - i produktionen hämtas från API baserat på slug
    const mockProduct: ProductData = {
      name: 'Stronglink Email Security',
      slug: 'stronglink',
      description: 'AI-powered email protection with 24/7 support',
      category: 'Security Solutions',
      product_subheading: 'Protect your business emails with AI-powered threat detection. 99.9% phishing detection rate with zero-day protection.',
      product_setup: 'Easy setup in under 1 hour. No hardware required.',
      product_highlights: [
        'AI-Powered Threat Detection blocks 99.9% of threats',
        'Real-Time Email Filtering with zero-day protection',
        '24/7 Texas-Based Support with 1-hour response SLA',
        'Easy Microsoft 365 & Google Workspace Integration',
        'HIPAA & Compliance Ready with full audit trails'
      ],
      product_specs: {
        'Category': 'Security Solutions',
        'Compatibility': 'Microsoft 365, Google Workspace',
        'License': 'Per user/month',
        'Implementation': '< 1 hour',
        'Support': '24/7 with SLA',
        'Compliance': 'HIPAA, SOC 2, GDPR'
      },
      product_long_description: `
        <h2>Complete Email Security for Modern Businesses</h2>
        <p>Stronglink Email Security provides enterprise-grade protection against phishing, ransomware, and business email compromise. Our AI-powered platform learns from millions of threats daily to keep your business safe.</p>
        
        <h3>Key Benefits</h3>
        <ul>
          <li><strong>AI-Powered Protection:</strong> Machine learning algorithms detect and block sophisticated threats in real-time</li>
          <li><strong>Zero-Day Protection:</strong> Advanced behavioral analysis catches threats before they're known</li>
          <li><strong>Easy Integration:</strong> Works seamlessly with Microsoft 365 and Google Workspace</li>
          <li><strong>Compliance Ready:</strong> Built-in tools for HIPAA, SOC 2, and GDPR compliance</li>
        </ul>

        <h3>How It Works</h3>
        <p>Our cloud-based platform scans every email in real-time, analyzing content, attachments, and sender behavior. Suspicious emails are automatically quarantined, and your team is notified immediately.</p>

        <h3>Implementation & Support</h3>
        <p>Get started in under an hour with our guided setup. Our Texas-based support team is available 24/7 to help with any questions or issues.</p>
      `,
      product_faq: [
        {
          question: 'How long does implementation take?',
          answer: 'Most customers are fully protected within 1 hour. Our guided setup walks you through DNS configuration and policy settings.'
        },
        {
          question: 'Does it work with Microsoft 365?',
          answer: 'Yes! Stronglink integrates seamlessly with both Microsoft 365 and Google Workspace. No changes to your existing email workflow.'
        },
        {
          question: 'What is the detection rate?',
          answer: 'Our AI-powered system maintains a 99.9% detection rate for phishing and malware, with less than 0.01% false positives.'
        },
        {
          question: 'Is support included?',
          answer: '24/7 support is included with all plans. Our Texas-based team provides 1-hour response SLA for critical issues.'
        }
      ],
      product_reviews: [
        {
          author: 'Sarah M., IT Director',
          rating: 5,
          text: 'Stronglink has been a game-changer for our organization. We\'ve blocked hundreds of phishing attempts that would have otherwise reached our users. The support team is incredibly responsive.'
        },
        {
          author: 'Michael R., CEO',
          rating: 5,
          text: 'Easy to implement and highly effective. We\'re now HIPAA compliant and sleep better knowing our email is protected 24/7.'
        },
        {
          author: 'Jennifer K., Security Manager',
          rating: 4,
          text: 'Great product with excellent threat detection. The reporting features are comprehensive and help us stay on top of security trends.'
        }
      ],
      product_related: [
        { name: 'CrowdStrike Endpoint Protection', slug: 'crowdstrike' },
        { name: 'Okta Identity Management', slug: 'okta' },
        { name: 'Microsoft 365', slug: 'm365' }
      ],
      features: [
        'AI-Powered Threat Detection',
        'Real-Time Email Filtering',
        'Zero-Day Protection',
        '24/7 Texas-Based Support',
        'Easy Microsoft 365 & Google Workspace Integration',
        'HIPAA & Compliance Ready'
      ],
      is_featured: true
    };

    setProduct(mockProduct);
    setLoading(false);
  }, [slug]);

  const headerData = data?.content?.header || {};
  const footerData = data?.content?.footer || {};

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <Header {...headerData} />
        <div className="container mx-auto px-4 py-16 text-center">
          <p className="text-muted-foreground">Loading product...</p>
        </div>
        <Footer {...footerData} />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-background">
        <Header {...headerData} />
        <div className="container mx-auto px-4 py-16 text-center">
          <h1 className="text-3xl font-bold mb-4">Product Not Found</h1>
          <Link to="/products" className="text-primary hover:underline">
            ← Back to Products
          </Link>
        </div>
        <Footer {...footerData} />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header {...headerData} />
      
      <main className="container mx-auto px-4 py-16">
        {/* Breadcrumbs */}
        <nav className="mb-8 text-sm">
          <ol className="flex items-center space-x-2">
            <li><Link to="/" className="text-primary hover:underline">Home</Link></li>
            <li className="text-muted-foreground">/</li>
            <li><Link to="/products" className="text-primary hover:underline">Products</Link></li>
            <li className="text-muted-foreground">/</li>
            <li>
              <Link 
                to={`/category/${product.category.toLowerCase().replace(/\s+/g, '-').replace(/&/g, '')}`} 
                className="text-primary hover:underline"
              >
                {product.category}
              </Link>
            </li>
            <li className="text-muted-foreground">/</li>
            <li className="text-foreground">{product.name}</li>
          </ol>
        </nav>

        <div className="grid lg:grid-cols-3 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Header */}
            <div className="mb-8">
              {product.is_featured && (
                <Badge className="mb-4">Featured Product</Badge>
              )}
              <h1 className="text-4xl md:text-5xl font-bold mb-4">{product.name}</h1>
              <p className="text-xl text-muted-foreground mb-4">{product.product_subheading}</p>
              <Badge variant="outline">{product.category}</Badge>
            </div>

            {/* Quick Icons */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
              <div className="flex flex-col items-center text-center p-4 bg-muted rounded-lg">
                <Shield className="w-8 h-8 mb-2 text-primary" />
                <p className="text-sm font-medium">99.9% Detection</p>
              </div>
              <div className="flex flex-col items-center text-center p-4 bg-muted rounded-lg">
                <Zap className="w-8 h-8 mb-2 text-primary" />
                <p className="text-sm font-medium">&lt; 1 Hour Setup</p>
              </div>
              <div className="flex flex-col items-center text-center p-4 bg-muted rounded-lg">
                <Users className="w-8 h-8 mb-2 text-primary" />
                <p className="text-sm font-medium">24/7 Support</p>
              </div>
              <div className="flex flex-col items-center text-center p-4 bg-muted rounded-lg">
                <Check className="w-8 h-8 mb-2 text-primary" />
                <p className="text-sm font-medium">HIPAA Ready</p>
              </div>
            </div>

            {/* Highlights */}
            <div className="mb-12">
              <h2 className="text-2xl font-bold mb-6">Key Highlights</h2>
              <ul className="space-y-3">
                {product.product_highlights.map((highlight, idx) => (
                  <li key={idx} className="flex items-start">
                    <Check className="w-5 h-5 mr-3 mt-0.5 text-primary flex-shrink-0" />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Long Description */}
            <div className="prose prose-lg max-w-none mb-12">
              <div dangerouslySetInnerHTML={{ __html: product.product_long_description }} />
            </div>

            {/* FAQ */}
            <div className="mb-12">
              <h2 className="text-2xl font-bold mb-6">Frequently Asked Questions</h2>
              <Accordion type="single" collapsible className="w-full">
                {product.product_faq.map((faq, idx) => (
                  <AccordionItem key={idx} value={`item-${idx}`}>
                    <AccordionTrigger>{faq.question}</AccordionTrigger>
                    <AccordionContent>{faq.answer}</AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>

            {/* Reviews */}
            <div className="mb-12">
              <h2 className="text-2xl font-bold mb-6">Customer Reviews</h2>
              <div className="space-y-6">
                {product.product_reviews.map((review, idx) => (
                  <Card key={idx}>
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <CardTitle className="text-lg">{review.author}</CardTitle>
                        <div className="flex">
                          {Array.from({ length: review.rating }).map((_, i) => (
                            <span key={i} className="text-yellow-500">★</span>
                          ))}
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground">{review.text}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            {/* Specs */}
            <Card className="mb-8 sticky top-4">
              <CardHeader>
                <CardTitle>Product Specifications</CardTitle>
              </CardHeader>
              <CardContent>
                <dl className="space-y-3">
                  {Object.entries(product.product_specs).map(([key, value]) => (
                    <div key={key} className="border-b pb-3 last:border-0">
                      <dt className="text-sm font-medium text-muted-foreground">{key}</dt>
                      <dd className="text-sm mt-1">{value}</dd>
                    </div>
                  ))}
                </dl>

                <div className="mt-6 space-y-3">
                  <Link 
                    to="/contact" 
                    className="block w-full text-center px-4 py-3 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-colors font-medium"
                  >
                    Get Started
                  </Link>
                  <Link 
                    to="/contact" 
                    className="block w-full text-center px-4 py-3 border border-primary text-primary rounded-md hover:bg-primary/10 transition-colors"
                  >
                    Request Demo
                  </Link>
                </div>
              </CardContent>
            </Card>

            {/* Related Products */}
            {product.product_related && product.product_related.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle>Related Products</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {product.product_related.map((related, idx) => (
                      <li key={idx}>
                        <Link 
                          to={`/product/${related.slug}`}
                          className="text-primary hover:underline"
                        >
                          {related.name} →
                        </Link>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </main>

      <Footer {...footerData} />
    </div>
  );
}
