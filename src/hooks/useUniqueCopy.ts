// src/hooks/useUniqueCopy.ts
import { useMemo } from 'react';
import type { Product } from './useProducts';

interface SiteInfo {
  domain: string;
  region?: string;
  language?: string;
}

interface UniqueCopy {
  headline: string;
  intro: string;
  cta: string;
}

/**
 * Genererar unika texter baserat på produkt, kategori och region.
 * Används som fallback när site.content saknas.
 */
export function useUniqueCopy(
  product: Product | null,
  site: SiteInfo | null
): UniqueCopy {
  return useMemo(() => {
    if (!product || !site) {
      return {
        headline: 'Transform Your Business',
        intro: 'Professional solutions for modern enterprises',
        cta: 'Get Started',
      };
    }

    const region = extractRegion(site.domain);
    const category = product.category;
    const features = product.features?.slice(0, 3) || [];

    // Generera unik headline baserat på kategori och region
    const headline = generateHeadline(product.name, category, region);

    // Generera intro baserat på features
    const intro = generateIntro(product, features, region);

    // Generera CTA
    const cta = generateCTA(category);

    return { headline, intro, cta };
  }, [product, site]);
}

function extractRegion(domain: string): string {
  // Enkel region-extraction från domännamn
  const regionMap: Record<string, string> = {
    'denverinfra.com': 'Denver',
    'chicagoinfra.com': 'Chicago',
    'houstoninfra.com': 'Houston',
    'fresnoworks.com': 'Fresno',
    'federalinfra.com': 'United States',
    'koalaconsulting.io': 'Australia',
    'molnsupport.se': 'Sweden',
    'itdriftekspert.dk': 'Denmark',
    'serviceinformatik.de': 'Germany',
    'informatiquegroup.fr': 'France',
    'soportenacional.es': 'Spain',
    'portoinfra.pt': 'Portugal',
    'midlandsystems.co.uk': 'UK',
    'sakurasystems.jp': 'Japan',
  };

  return regionMap[domain] || 'your region';
}

function generateHeadline(
  productName: string,
  category: string,
  region: string
): string {
  const templates = [
    `${productName} for ${region} Businesses`,
    `Transform Your ${category} with ${productName}`,
    `${region}-Based ${productName} Solutions`,
    `${productName}: ${category} Excellence`,
  ];

  // Välj template baserat på produktnamn (för variation)
  const index = productName.length % templates.length;
  return templates[index];
}

function generateIntro(
  product: Product,
  features: string[],
  region: string
): string {
  const categoryIntros: Record<string, string> = {
    'Cloud & Infrastructure': `Scalable cloud solutions designed for ${region} businesses. `,
    'Security Solutions': `Advanced cybersecurity protection tailored for ${region} enterprises. `,
    'Finance & Accounting': `Streamlined financial management for ${region} organizations. `,
    'IT & Productivity': `Boost productivity with enterprise-grade tools for ${region} teams. `,
    'CRM & Sales': `Powerful customer relationship management for ${region} sales teams. `,
    'E-commerce & Marketing': `Grow your ${region} e-commerce business with professional tools. `,
    'HR & People': `Modern HR solutions for ${region} workforce management. `,
  };

  const baseIntro = categoryIntros[product.category] || `Professional ${product.category.toLowerCase()} solutions for ${region}. `;
  
  if (features.length > 0) {
    const featureText = `Key capabilities include ${features.slice(0, 2).join(' and ')}.`;
    return baseIntro + featureText;
  }

  return baseIntro + product.description;
}

function generateCTA(category: string): string {
  const ctaMap: Record<string, string> = {
    'Cloud & Infrastructure': 'Start Your Cloud Journey',
    'Security Solutions': 'Protect Your Business',
    'Finance & Accounting': 'Streamline Your Finances',
    'IT & Productivity': 'Boost Productivity',
    'CRM & Sales': 'Grow Your Sales',
    'E-commerce & Marketing': 'Scale Your Business',
    'HR & People': 'Empower Your Team',
  };

  return ctaMap[category] || 'Learn More';
}
