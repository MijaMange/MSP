import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import type { Service } from '@/hooks/useServices';
import { getProductLogo } from '@/lib/productLogos';

interface ServiceCardProps {
  service: Service;
}

export const ServiceCard = ({ service }: ServiceCardProps) => {
  return (
    <Card className="group h-full flex flex-col transition-all duration-300 hover:shadow-xl hover:scale-[1.02] border-border/50 bg-card/50 backdrop-blur-sm">
      <CardHeader className="space-y-3">
        <div className="space-y-2">
          <CardTitle className="text-2xl font-bold leading-tight group-hover:text-primary transition-colors">
            {service.name}
          </CardTitle>
          <CardDescription className="text-xs font-semibold uppercase tracking-widest text-primary/70">
            {service.category}
          </CardDescription>
        </div>
      </CardHeader>
      <CardContent className="flex-1 flex flex-col justify-between space-y-6">
        <p className="text-muted-foreground text-sm leading-relaxed line-clamp-3">
          {service.description}
        </p>
        <Button 
          asChild 
          variant="default"
          className="w-full group font-semibold"
        >
          <a href={`/service/${service.slug}`} className="flex items-center justify-center gap-2">
            Learn More
            <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
          </a>
        </Button>
      </CardContent>
    </Card>
  );
};
