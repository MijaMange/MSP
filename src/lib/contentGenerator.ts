// src/lib/contentGenerator.ts
import type { Product } from '@/hooks/useProducts';

interface Site {
  domain: string;
  region?: string;
  language?: string;
}

/**
 * Genererar unikt innehåll för en produkt baserat på site och region.
 * Används för SEO-variation mellan olika domäner.
 */
export function generateUniqueCopy(product: Product, site: Site): {
  headline: string;
  description: string;
  metaDescription: string;
} {
  const region = extractRegionFromDomain(site.domain);
  const category = product.category;

  // Variationer av headlines baserat på kategori och region
  const headlineTemplates = [
    `${product.name} - Professional ${category} for ${region}`,
    `${product.name}: Transform Your ${category} in ${region}`,
    `${region} ${category} Solutions: ${product.name}`,
    `${product.name} - Leading ${category} Provider in ${region}`,
  ];

  // Välj headline baserat på domänens längd (för variation)
  const headlineIndex = site.domain.length % headlineTemplates.length;
  const headline = headlineTemplates[headlineIndex];

  // Generera beskrivning med features
  const features = product.features?.slice(0, 3) || [];
  const featureText = features.length > 0
    ? `Key features include ${features.join(', ')}.`
    : '';

  const description = `${product.description} ${featureText} Trusted by businesses in ${region} for ${category.toLowerCase()}.`;

  // Meta description (max 160 characters)
  const shortFeatures = features.slice(0, 2).join(' & ');
  const metaDescription = `${product.name} in ${region}: ${product.description.slice(0, 80)}... ${shortFeatures}`;

  return {
    headline: headline.slice(0, 70), // Max 70 chars for H1
    description,
    metaDescription: metaDescription.slice(0, 160),
  };
}

/**
 * Extraherar region från domännamn för SEO-variation.
 */
export function extractRegionFromDomain(domain: string): string {
  const regionMap: Record<string, string> = {
    'denverinfra.com': 'Denver, CO',
    'chicagoinfra.com': 'Chicago, IL',
    'houstoninfra.com': 'Houston, TX',
    'fresnoworks.com': 'Fresno, CA',
    'evergladeservices.com': 'Florida',
    'peachstatesystems.com': 'Georgia',
    'piedmontworks.com': 'North Carolina',
    'federalinfra.com': 'United States',
    'koalaconsulting.io': 'Australia',
    'molnsupport.se': 'Sweden',
    'itdriftekspert.dk': 'Denmark',
    'serviceinformatik.de': 'Germany',
    'informatiquegroup.fr': 'France',
    'soportenacional.es': 'Spain',
    'serviciostiamericas.com': 'Latin America',
    'infraamazonas.com.br': 'Brazil',
    'portoinfra.pt': 'Portugal',
    'midlandsystems.co.uk': 'UK',
    'sakurasystems.jp': 'Japan',
    'technologiagroup.pl': 'Poland',
  };

  return regionMap[domain] || 'your region';
}

/**
 * Genererar JSON-LD Product schema för SEO.
 */
export function generateProductSchema(product: Product, site: Site) {
  const region = extractRegionFromDomain(site.domain);
  
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description: product.description,
    category: product.category,
    offers: {
      '@type': 'Offer',
      availability: 'https://schema.org/InStock',
      priceCurrency: 'USD',
      url: `https://${site.domain}/products/${product.slug}`,
      areaServed: region,
    },
    ...(product.features && {
      additionalProperty: product.features.map((feature: string) => ({
        '@type': 'PropertyValue',
        name: 'Feature',
        value: feature,
      })),
    }),
  };
}
