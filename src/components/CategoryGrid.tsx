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
    href: "/products?category=cloud",
  },
  {
    id: "security",
    title: "Security Solutions",
    description: "Protect your business with enterprise-grade security",
    icon_name: "shield",
    href: "/products?category=security",
  },
  {
    id: "finance",
    title: "Finance & Accounting",
    description: "Streamline financial operations and compliance",
    icon_name: "dollarsign",
    href: "/products?category=finance",
  },
  {
    id: "it-productivity",
    title: "IT & Productivity",
    description: "Empower teams with modern collaboration tools",
    icon_name: "laptop",
    href: "/products?category=it",
  },
  {
    id: "crm-sales",
    title: "CRM & Sales",
    description: "Drive revenue with intelligent customer management",
    icon_name: "users",
    href: "/products?category=crm",
  },
  {
    id: "ecommerce",
    title: "E-commerce & Marketing",
    description: "Grow your digital presence and conversions",
    icon_name: "shoppingcart",
    href: "/products?category=ecommerce",
  },
  {
    id: "hr-people",
    title: "HR & People",
    description: "Build and nurture high-performing teams",
    icon_name: "hearthandshake",
    href: "/products?category=hr",
  },
  {
    id: "view-all",
    title: "View All",
    description: "Explore our complete range of solutions",
    icon_name: "arrowright",
    href: "/products",
  },
];

export const CategoryGrid = () => {
  const { data: siteData } = useSiteContent();
  const { categories: supabaseCategories, loading } = useCategoryGrid(siteData?.site?.id);
  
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
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4 max-w-7xl">
        <h2 className="text-4xl font-bold mb-8 text-center">
          Professional <span className="font-bold text-primary">Solutions</span> for Your Business
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
          {categories.map((category) => {
            const IconComponent = category.icon_name 
              ? iconMap[category.icon_name.toLowerCase().replace(/\s+/g, '')]
              : null;

            return (
              <Link
                key={category.id}
                to={category.href}
                className="group block bg-card/80 backdrop-blur-sm border-2 border-primary/20 hover:border-primary/50 transition-all duration-300 p-6 hover:shadow-xl hover:scale-105"
              >
                <div className="flex items-start gap-4">
                  {IconComponent && (
                    <div className="shrink-0 p-3 bg-primary/10 group-hover:bg-primary/20 transition-colors duration-300">
                      <IconComponent className="w-6 h-6 text-primary" />
                    </div>
                  )}
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold mb-2 group-hover:text-primary transition-colors duration-300">
                      {category.title}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {category.description}
                    </p>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
};
