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
  const isSecurityCategory = category.toLowerCase().includes('security');
  
  // Show max 3 services in the grid, rest can be viewed via "View All" link
  const displayedServices = services.slice(0, 3);
  
  return (
    <section className="py-16 border-b last:border-b-0 bg-background">
      <div className="container mx-auto px-4">
        {/* Category Header */}
        <div className="flex items-start gap-4 mb-12">
          <div className="flex-shrink-0 w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center relative">
            <Icon className="h-8 w-8 text-primary" />
            {isSecurityCategory && (
              <span className="absolute -top-2 -right-2 inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300 whitespace-nowrap shadow-sm">
                Our speciality
              </span>
            )}
          </div>
          <div className="flex-1">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-3">
              {category}
            </h2>
            {description && (
              <p className="text-lg text-muted-foreground">
                {description}
              </p>
            )}
          </div>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-8">
          {displayedServices.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>

        {/* View All Link */}
        {services.length > 3 && (
          <div className="text-center pt-4">
            <Link 
              to={`/services/${categorySlug}`}
              className="inline-flex items-center gap-2 text-primary hover:text-primary/80 font-semibold text-lg transition-colors"
            >
              View All {category} →
            </Link>
          </div>
        )}
      </div>
    </section>
  );
};
