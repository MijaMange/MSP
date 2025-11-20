import { Link } from "react-router-dom";
import { Cloud, Shield, DollarSign, Laptop, Users, ShoppingCart, HeartHandshake, ArrowRight, LucideIcon } from "lucide-react";
import { Particles3D } from "./Particles3D";
import heroTech from "@/assets/hero-tech-animated.jpg";
import { useSiteContent } from "@/lib/site-content";
import { useCategoryGrid } from "@/hooks/useCategoryGrid";

// Icon mapping
const iconMap: Record<string, LucideIcon> = {
  cloud: Cloud,
  shield: Shield,
  dollarsign: DollarSign,
  laptop: Laptop,
  users: Users,
  shoppingcart: ShoppingCart,
  hearthandshake: HeartHandshake,
  arrowright: ArrowRight,
};

// Fallback categories if Supabase doesn't have data
const fallbackCategories = [
  {
    id: "cloud",
    title: "Cloud & Infrastructure",
    description: "Scale your operations with resilient cloud solutions",
    icon_name: "cloud",
    href: "/services?category=cloud",
  },
  {
    id: "security",
    title: "Security Solutions",
    description: "Protect your business with enterprise-grade security",
    icon_name: "shield",
    href: "/services?category=security",
  },
  {
    id: "finance",
    title: "Finance & Accounting",
    description: "Streamline financial operations and compliance",
    icon_name: "dollarsign",
    href: "/services?category=finance",
  },
  {
    id: "it-productivity",
    title: "IT & Productivity",
    description: "Empower teams with modern collaboration tools",
    icon_name: "laptop",
    href: "/services?category=it",
  },
  {
    id: "crm-sales",
    title: "CRM & Sales",
    description: "Drive revenue with intelligent customer management",
    icon_name: "users",
    href: "/services?category=crm",
  },
  {
    id: "ecommerce",
    title: "E-commerce & Marketing",
    description: "Grow your digital presence and conversions",
    icon_name: "shoppingcart",
    href: "/services?category=ecommerce",
  },
  {
    id: "hr-people",
    title: "HR & People",
    description: "Build and nurture high-performing teams",
    icon_name: "hearthandshake",
    href: "/services?category=hr",
  },
  {
    id: "view-all",
    title: "View All",
    description: "Explore our complete range of solutions",
    icon_name: "arrowright",
    href: "/services",
  },
];

export const CategoryGrid = ({ siteId }: { siteId?: string }) => {
  const { data: siteData } = useSiteContent();
  const effectiveSiteId = siteId || siteData?.site?.id;
  const { categories: supabaseCategories, loading } = useCategoryGrid(effectiveSiteId);
  
  // Use Supabase categories if available, otherwise use fallback
  const categories = supabaseCategories.length > 0 ? supabaseCategories : fallbackCategories;

  if (loading) {
    return (
      <section className="py-10 md:py-14 relative overflow-hidden">
        <div className="container relative z-10 px-4 md:px-12 lg:px-24">
          <p className="text-white">Loading categories...</p>
        </div>
      </section>
    );
  }

  return (
    <section className="py-10 md:py-14 relative overflow-hidden bg-gradient-to-br from-sky-50 via-cyan-50 to-teal-50">
      {/* Subtle overlay */}
      <div className="absolute inset-0 bg-white/40 backdrop-blur-sm" />
      
      <div className="container relative z-10">
        {/* Section Title */}
        <div className="mb-8 md:mb-12 text-center max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-tight mb-4 text-foreground">
            Enterprise SaaS & IT Solutions Designed for Growing Businesses
          </h2>
          <p className="text-base md:text-lg text-muted-foreground">
            Explore secure, scalable and modern tools that help mid-sized companies thrive.
          </p>
        </div>

        {/* Category Cards - centered content, not title */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-0 max-w-6xl mx-auto">
          {categories.map((category) => {
            const IconComponent = category.icon_name ? iconMap[category.icon_name.toLowerCase()] || ArrowRight : ArrowRight;
            
            // Create the proper href with category slug
            const categoryHref = category.id === "view-all" 
              ? "/services" 
              : `/services/${category.id}`;
            
            const cardColors: Record<string, string> = {
              cloud: 'bg-gradient-to-br from-white to-cyan-50/50',
              security: 'bg-gradient-to-br from-white to-slate-50/50',
              finance: 'bg-gradient-to-br from-white to-teal-50/50',
              'it-productivity': 'bg-gradient-to-br from-white to-blue-50/50',
              'crm-sales': 'bg-gradient-to-br from-white to-cyan-50/50',
              ecommerce: 'bg-gradient-to-br from-white to-teal-50/50',
              'hr-people': 'bg-gradient-to-br from-white to-slate-50/50',
              'view-all': 'bg-gradient-to-br from-white to-primary/5',
            };
            
            return (
              <Link
                key={category.id}
                to={categoryHref}
                className="group relative block border border-border/20 transition-all duration-300 hover:scale-105 hover:z-10 hover:shadow-2xl hover:border-primary/30 rounded-lg overflow-hidden"
              >
                {/* Clean white/light background */}
                <div className={`absolute inset-0 ${cardColors[category.id] || 'bg-white'} transition-all duration-300`} />
                
                {/* Content */}
                <div className="relative p-8 md:p-10 min-h-[200px] flex flex-col">
                  {/* Badge */}
                  <div className="mb-4 flex flex-wrap gap-2">
                    <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 backdrop-blur-sm border border-primary/20 text-xs font-medium text-primary">
                      <IconComponent className="w-3 h-3" />
                      {category.id === 'view-all' ? 'All Solutions' : category.id.replace('-', ' & ').toUpperCase()}
                    </span>
                    {category.id === 'security' && (
                      <span className="inline-flex items-center px-3 py-1 rounded-full bg-emerald-100 border border-emerald-300 text-xs font-medium text-emerald-700">
                        Our specialty
                      </span>
                    )}
                  </div>
                  
                  <h3 className="text-2xl md:text-3xl font-bold mb-3 text-foreground transition-all duration-300 group-hover:translate-x-1 group-hover:text-primary">
                    {category.title}
                  </h3>
                  <p className="text-base text-muted-foreground transition-all duration-300 group-hover:text-foreground">
                    {category.description}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
};
