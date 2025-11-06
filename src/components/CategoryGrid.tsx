import { Link } from "react-router-dom";
import { Cloud, Shield, DollarSign, Laptop, Users, ShoppingCart, HeartHandshake, ArrowRight } from "lucide-react";

const categories = [
  {
    id: "cloud",
    title: "Cloud & Infrastructure",
    description: "Scale your operations with resilient cloud solutions",
    icon: Cloud,
    gradient: "from-blue-500 via-cyan-500 to-blue-600",
    href: "/products?category=cloud",
  },
  {
    id: "security",
    title: "Security Solutions",
    description: "Protect your business with enterprise-grade security",
    icon: Shield,
    gradient: "from-indigo-500 via-purple-500 to-indigo-600",
    href: "/products?category=security",
  },
  {
    id: "finance",
    title: "Finance & Accounting",
    description: "Streamline financial operations and compliance",
    icon: DollarSign,
    gradient: "from-green-500 via-emerald-500 to-green-600",
    href: "/products?category=finance",
  },
  {
    id: "it-productivity",
    title: "IT & Productivity",
    description: "Empower teams with modern collaboration tools",
    icon: Laptop,
    gradient: "from-violet-500 via-purple-500 to-violet-600",
    href: "/products?category=it",
  },
  {
    id: "crm-sales",
    title: "CRM & Sales",
    description: "Drive revenue with intelligent customer management",
    icon: Users,
    gradient: "from-orange-500 via-amber-500 to-orange-600",
    href: "/products?category=crm",
  },
  {
    id: "ecommerce",
    title: "E-commerce & Marketing",
    description: "Grow your digital presence and conversions",
    icon: ShoppingCart,
    gradient: "from-pink-500 via-rose-500 to-pink-600",
    href: "/products?category=ecommerce",
  },
  {
    id: "hr-people",
    title: "HR & People",
    description: "Build and nurture high-performing teams",
    icon: HeartHandshake,
    gradient: "from-teal-500 via-cyan-500 to-teal-600",
    href: "/products?category=hr",
  },
  {
    id: "view-all",
    title: "View All",
    description: "Explore our complete range of solutions",
    icon: ArrowRight,
    gradient: "from-slate-600 via-slate-700 to-slate-800",
    href: "/products",
  },
];

export const CategoryGrid = () => {
  return (
    <section className="py-24 bg-background transition-colors duration-500">
      <div className="container">
        {/* Section Intro */}
        <div className="max-w-2xl mx-auto mb-16 text-center">
          <h2 className="text-4xl font-bold mb-4 text-foreground">
            Explore Solution Areas
          </h2>
          <p className="text-lg text-muted-foreground">
            Enterprise solutions designed to modernize your operations.
          </p>
        </div>

        {/* Category Boxes - 2 per row */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {categories.map((category, index) => (
            <Link
              key={category.id}
              to={category.href}
              className="group relative overflow-hidden rounded-lg border border-border transition-all duration-300 hover:shadow-2xl hover:-translate-y-1 animate-fade-in h-32 md:h-40"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Animated gradient background */}
              <div className={`absolute inset-0 bg-gradient-to-br ${category.gradient} animate-[shimmer_3s_ease-in-out_infinite]`}>
                <div className="absolute inset-0 bg-gradient-to-br from-transparent via-white/10 to-transparent animate-[shimmer_3s_ease-in-out_infinite]" />
              </div>
              
              {/* Content overlay */}
              <div className="relative h-full flex items-center justify-between px-8 md:px-12">
                {/* Text */}
                <div className="flex-1">
                  <h3 className="text-xl md:text-2xl font-bold mb-1 text-white drop-shadow-lg">
                    {category.title}
                  </h3>
                  <p className="text-sm md:text-base text-white/90 drop-shadow">
                    {category.description}
                  </p>
                </div>
                
                {/* Icon */}
                <div className="ml-6">
                  <category.icon 
                    className="w-16 h-16 md:w-20 md:h-20 text-white/80 transition-all duration-500 group-hover:scale-110 group-hover:rotate-12" 
                    strokeWidth={1.5}
                  />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};
