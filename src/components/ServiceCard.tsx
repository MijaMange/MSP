import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import * as Icons from 'lucide-react';
import type { Service } from '@/lib/db';
import type { Product } from '@/hooks/useProducts';

interface ServiceCardProps {
  service?: Service;
  product?: Product;
}

export const ServiceCard = ({ service, product }: ServiceCardProps) => {
  // Support both service and product data
  const data = product || service;
  if (!data) return null;

  // Dynamically get icon component
  const iconName = (service as any)?.icon || 'Box';
  const IconComponent = (Icons as any)[iconName] || Icons.Box;

  const title = product?.name || (service as any)?.title || '';
  const category = product?.category || (service as any)?.category || '';
  const description = product?.description || (service as any)?.description || '';
  const ctaText = product?.cta_text || 'Learn more';
  const ctaUrl = product?.cta_url || (product ? `/products/${product.slug}` : '#');

  return (
    <Card className="transition-all hover:shadow-lg hover:-translate-y-1">
      <CardHeader>
        <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
          <IconComponent size={24} />
        </div>
        <CardTitle className="text-xl">{title}</CardTitle>
        <CardDescription className="text-xs font-medium uppercase tracking-wider text-primary">
          {category}
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-muted-foreground">{description}</p>
        {product && (
          <Button asChild variant="outline" className="w-full">
            <a href={ctaUrl}>{ctaText}</a>
          </Button>
        )}
      </CardContent>
    </Card>
  );
};
