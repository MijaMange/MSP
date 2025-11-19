import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import type { Service } from '@/hooks/useServices';
import { getProductLogo } from '@/lib/productLogos';

interface ServiceCardProps {
  service: Service;
}

export const ServiceCard = ({ service }: ServiceCardProps) => {
  const logo = getProductLogo(service.slug);
  
  return (
    <Card className="group h-full flex flex-col transition-all duration-300 hover:shadow-lg border-border/50">
      <CardHeader className="space-y-4">
        {logo && (
          <div className="flex items-center justify-center h-16">
            <img 
              src={logo} 
              alt={`${service.name} logo`}
              className="max-h-12 max-w-[180px] object-contain"
            />
          </div>
        )}
        <div className="space-y-2">
          <CardTitle className="text-xl leading-tight group-hover:text-primary transition-colors">
            {service.name}
          </CardTitle>
          <CardDescription className="text-xs font-medium uppercase tracking-wider">
            {service.category}
          </CardDescription>
        </div>
      </CardHeader>
      <CardContent className="flex-1 flex flex-col justify-between space-y-4">
        <p className="text-muted-foreground text-sm leading-relaxed">
          {service.description}
        </p>
        <Button 
          asChild 
          variant="ghost" 
          className="w-full group-hover:bg-primary/5 group-hover:text-primary transition-all justify-between px-4"
        >
          <a href={`/service/${service.slug}`}>
            View Details
            <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
          </a>
        </Button>
      </CardContent>
    </Card>
  );
};
