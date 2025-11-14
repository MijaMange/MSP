import { Link } from "react-router-dom";
import { Cloud, Shield, DollarSign, Laptop, Users, ShoppingCart, HeartHandshake, ArrowRight } from "lucide-react";
import { Particles3D } from "./Particles3D";
import heroTech from "@/assets/hero-tech-animated.jpg";

const categories = [
  {
    id: "cloud",
    title: "Cloud & Infrastructure",
    description: "Scale your operations with resilient cloud solutions",
    icon: Cloud,
    href: "/products?category=cloud",
  },
  {
    id: "security",
    title: "Security Solutions",
    description: "Protect your business with enterprise-grade security",
    icon: Shield,
    href: "/products?category=security",
  },
  {
    id: "finance",
    title: "Finance & Accounting",
    description: "Streamline financial operations and compliance",
    icon: DollarSign,
    href: "/products?category=finance",
  },
  {
    id: "it-productivity",
    title: "IT & Productivity",
    description: "Empower teams with modern collaboration tools",
    icon: Laptop,
    href: "/products?category=it",
  },
  {
    id: "crm-sales",
    title: "CRM & Sales",
    description: "Drive revenue with intelligent customer management",
    icon: Users,
    href: "/products?category=crm",
  },
  {
    id: "ecommerce",
    title: "E-commerce & Marketing",
    description: "Grow your digital presence and conversions",
    icon: ShoppingCart,
    href: "/products?category=ecommerce",
  },
  {
    id: "hr-people",
    title: "HR & People",
    description: "Build and nurture high-performing teams",
    icon: HeartHandshake,
    href: "/products?category=hr",
  },
  {
    id: "view-all",
    title: "View All",
    description: "Explore our complete range of solutions",
    icon: ArrowRight,
    href: "/products",
  },
];

export const CategoryGrid = () => {
  return (
    <section className="py-10 md:py-14 relative overflow-hidden">
      {/* Hero-inspired background */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-blue-900 to-slate-800 opacity-60" />
      <div className="absolute inset-0 bg-cover bg-center opacity-30" style={{ backgroundImage: `url(${heroTech})` }} />
      
      <div className="container relative z-10 px-4 md:px-12 lg:px-24">
        {/* Section Title - vänsterställd som hero */}
        <div className="mb-8 md:mb-12">
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-light tracking-tight text-white leading-tight">
            Professional Solutions for Your Business
          </h2>
        </div>

        {/* Category Cards - kantiga, sammanhängande */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-0 max-w-6xl">
          {categories.map((category) => {
            const categoryColors: Record<string, string> = {
              cloud: 'from-blue-500/20 to-cyan-500/20',
              security: 'from-red-500/20 to-orange-500/20',
              finance: 'from-green-500/20 to-emerald-500/20',
              'it-productivity': 'from-purple-500/20 to-pink-500/20',
              'crm-sales': 'from-yellow-500/20 to-amber-500/20',
              ecommerce: 'from-indigo-500/20 to-blue-500/20',
              'hr-people': 'from-teal-500/20 to-cyan-500/20',
              'view-all': 'from-slate-500/20 to-gray-500/20',
            };
            
            return (
              <Link
                key={category.id}
                to={category.href}
                className="group relative block border border-white/10 transition-all duration-300 hover:scale-105 hover:z-10 hover:shadow-2xl"
              >
                {/* Transparent background med tint */}
                <div className={`absolute inset-0 bg-gradient-to-br ${categoryColors[category.id]} backdrop-blur-sm transition-all duration-300 group-hover:opacity-80`} />
                
                {/* Content */}
                <div className="relative p-8 md:p-10 min-h-[200px] flex flex-col">
                  {/* Badge */}
                  <div className="mb-4">
                    <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-xs font-medium text-white">
                      <category.icon className="w-3 h-3" />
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
