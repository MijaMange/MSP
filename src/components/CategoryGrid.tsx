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
    <section className="py-10 md:py-14 relative overflow-hidden bg-white">
      {/* Hero-inspired background with teal tones */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-800 via-teal-900 to-slate-900 opacity-70" />
      <div className="absolute inset-0 bg-cover bg-center opacity-25" style={{ backgroundImage: `url(${heroTech})` }} />
      
      <div className="container relative z-10">
        {/* Section Title - vänsterställd som hero */}
        <div className="mb-8 md:mb-12">
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-light tracking-tight text-white leading-tight">
            Professional <span className="font-bold">Solutions</span> for Your Business
          </h2>
        </div>

        {/* Category Cards - centered content, not title */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-0 max-w-6xl mx-auto">
          {categories.map((category) => {
            const IconComponent = category.icon_name ? iconMap[category.icon_name.toLowerCase()] || ArrowRight : ArrowRight;
            
            // Create the proper href with category slug
            const categoryHref = category.id === "view-all" 
              ? "/services" 
              : `/services/${category.id}`;
            
            const categoryColors: Record<string, string> = {
              cloud: 'from-cyan-600/25 to-teal-600/25',
              security: 'from-slate-600/25 to-slate-500/25',
              finance: 'from-teal-600/25 to-emerald-600/25',
              'it-productivity': 'from-blue-600/25 to-cyan-600/25',
              'crm-sales': 'from-cyan-700/25 to-teal-700/25',
              ecommerce: 'from-teal-500/25 to-cyan-500/25',
              'hr-people': 'from-slate-500/25 to-cyan-600/25',
              'view-all': 'from-cyan-800/25 to-teal-800/25',
            };
            
            return (
              <Link
                key={category.id}
                to={categoryHref}
                className="group relative block border border-white/10 transition-all duration-300 hover:scale-105 hover:z-10 hover:shadow-2xl"
              >
                {/* Transparent background with teal tint */}
                <div className={`absolute inset-0 bg-gradient-to-br ${categoryColors[category.id] || 'from-cyan-600/25 to-teal-600/25'} backdrop-blur-sm transition-all duration-300 group-hover:opacity-80`} />
                
                {/* Content */}
                <div className="relative p-8 md:p-10 min-h-[200px] flex flex-col">
                  {/* Badge */}
                  <div className="mb-4">
                    <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-xs font-medium text-white">
                      <IconComponent className="w-3 h-3" />
                      {category.id === 'view-all' ? 'All Solutions' : category.id.replace('-', ' & ').toUpperCase()}
                    </span>
                  </div>
                  
                  <h3 className="text-2xl md:text-3xl font-bold mb-3 text-white transition-all duration-300 group-hover:translate-x-1">
                    {category.title}
                  </h3>
                  <p className="text-base text-white/80 transition-all duration-300 group-hover:text-white">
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
