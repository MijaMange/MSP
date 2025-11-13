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
  const ctaText = 'Learn more';
  const ctaUrl = product ? `/product/${product.slug}` : '#';

  return (
    <Card className="group transition-all duration-300 hover:shadow-2xl hover:shadow-primary/10 hover:-translate-y-2 animate-fade-in">
      <CardHeader>
        <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary group-hover:bg-primary/20 group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
          <IconComponent size={24} className="group-hover:scale-110 transition-transform duration-300" />
        </div>
        <CardTitle className="text-xl group-hover:text-primary transition-colors duration-300">{title}</CardTitle>
        <CardDescription className="text-xs font-medium uppercase tracking-wider text-primary">
          {category}
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-muted-foreground">{description}</p>
        {product && (
          <Button asChild variant="outline" className="w-full group-hover:bg-primary group-hover:text-primary-foreground group-hover:border-primary transition-all duration-300">
            <a href={ctaUrl}>{ctaText}</a>
          </Button>
        )}
      </CardContent>
    </Card>
  );
};
