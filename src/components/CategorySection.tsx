import { Link } from 'react-router-dom';
import { ServiceCard } from '@/components/ServiceCard';
import type { Service } from '@/hooks/useServices';
import { 
  Shield, 
  Cloud, 
  Zap, 
  ShoppingBag, 
  Users, 
  DollarSign,
  Briefcase,
  LucideIcon 
} from 'lucide-react';

interface CategorySectionProps {
  category: string;
  description?: string;
  services: Service[];
  categorySlug: string;
}

const iconMap: Record<string, LucideIcon> = {
  'Security': Shield,
  'Cloud Infrastructure': Cloud,
  'IT & Productivity': Zap,
  'E-commerce & Marketing': ShoppingBag,
  'CRM & Sales': Users,
  'Finance & Accounting': DollarSign,
  'HR & People': Briefcase,
};

export const CategorySection = ({ 
  category, 
  description, 
  services, 
  categorySlug 
}: CategorySectionProps) => {
  const Icon = iconMap[category] || Briefcase;
  
  // Show max 3 services in the grid, rest can be viewed via "View All" link
  const displayedServices = services.slice(0, 3);
  
  return (
    <section className="py-12 border-b last:border-b-0">
      <div className="container mx-auto px-4">
        {/* Category Header */}
        <div className="flex items-start gap-4 mb-8">
          <div className="flex-shrink-0 w-14 h-14 rounded-lg bg-primary/10 flex items-center justify-center">
            <Icon className="h-7 w-7 text-primary" />
          </div>
          <div className="flex-1">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-2">
              {category}
            </h2>
            {description && (
              <p className="text-muted-foreground">
                {description}
              </p>
            )}
          </div>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
          {displayedServices.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>

        {/* View All Link */}
        {services.length > 3 && (
          <div className="text-center">
            <Link 
              to={`/services/${categorySlug}`}
              className="inline-flex items-center gap-2 text-primary hover:text-primary/80 font-medium transition-colors"
            >
              View All {category} →
            </Link>
          </div>
        )}
      </div>
    </section>
  );
};
