import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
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
          <CardTitle className="text-lg font-bold leading-tight group-hover:text-primary transition-colors">
            {service.name}
          </CardTitle>
          <CardDescription className="text-xs font-medium text-muted-foreground">
            {service.description}
          </CardDescription>
        </div>
      </CardHeader>
      <CardContent className="flex-1 flex flex-col justify-end">
        <Button 
          asChild 
          variant="default"
          className="w-full group font-medium text-sm rounded-sm"
        >
          <Link to={`/service/${service.slug}`} className="flex items-center justify-center gap-2">
            Learn More
            <ArrowRight className="h-3 w-3 group-hover:translate-x-1 transition-transform" />
          </Link>
        </Button>
      </CardContent>
    </Card>
  );
};
