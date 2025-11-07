import { Link } from "react-router-dom";
import { Cloud, Shield, DollarSign, Laptop, Users, ShoppingCart, HeartHandshake, ArrowRight } from "lucide-react";
import { Particles3D } from "./Particles3D";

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
    <section className="py-24 bg-black transition-colors duration-500 relative overflow-hidden">
      {/* 3D Particles Background */}
      <Particles3D />
      
      <div className="container relative z-10">
        {/* Section Intro */}
        <div className="max-w-2xl mx-auto mb-16 text-center">
          <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-teal-400 via-cyan-400 to-teal-400 bg-[length:200%_auto] animate-[shimmer_3s_linear_infinite] bg-clip-text text-transparent">
            Explore Solution Areas
          </h2>
          <p className="text-lg text-muted-foreground">
            Enterprise solutions designed to modernize your operations.
          </p>
        </div>

        {/* Category Boxes - 2 per row, vägg i vägg - max width container */}
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2">
          {categories.map((category, index) => (
            <Link
              key={category.id}
              to={category.href}
              className="group relative block w-full border-r border-b border-border transform-gpu will-change-transform transition-all duration-300 ease-out hover:scale-105 hover:shadow-xl hover:z-20 h-32 md:h-40"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="relative h-full transform-gpu will-change-transform transition-transform duration-300 ease-out group-hover:scale-110 z-0">
                {/* Keep background the same on hover */}
                <div className="absolute inset-0 bg-black transition-all duration-300 overflow-hidden z-0" />
                
                {/* Hover orbiting comet with tail */}
                <svg className="absolute inset-0 z-20 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300" width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden>
                  {/* bright comet head */}
                  <rect x="1" y="1" width="98" height="98" fill="none" stroke="white" strokeWidth="2" strokeDasharray="8 300" className="animate-dash" />
                  {/* mid glow */}
                  <rect x="1" y="1" width="98" height="98" fill="none" stroke="white" strokeOpacity="0.5" strokeWidth="8" strokeDasharray="20 300" className="animate-dash" style={{ filter: 'blur(4px)' }} />
                  {/* soft trailing glow */}
                  <rect x="1" y="1" width="98" height="98" fill="none" stroke="white" strokeOpacity="0.2" strokeWidth="14" strokeDasharray="35 300" className="animate-dash" style={{ filter: 'blur(10px)' }} />
                </svg>
                
                {/* Vertical divider on right side */}
                <div className="absolute top-0 right-0 w-[1px] h-full bg-muted-foreground/20" />
                
                {/* Animated bottom border */}
                <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-gradient-to-r from-purple-500 via-pink-500 to-purple-500 animate-pulse" style={{ animationDuration: '3s' }} />
                
                {/* Content overlay */}
                <div className="relative z-10 h-full flex items-center justify-between px-8 md:px-12">
                  {/* Text */}
                  <div className="flex-1">
                    <h3 className="text-xl md:text-2xl font-bold mb-1 bg-gradient-to-r from-blue-600 via-purple-600 to-blue-600 bg-[length:200%_auto] animate-[shimmer_3s_linear_infinite] bg-clip-text text-transparent">
                      {category.title}
                    </h3>
                    <p className="text-sm md:text-base text-muted-foreground">
                      {category.description}
                    </p>
                  </div>
                  
                  {/* Icon */}
                  <div className="ml-6">
                    <category.icon 
                      className="w-16 h-16 md:w-20 md:h-20 text-foreground/70 transition-all duration-500 group-hover:scale-110 group-hover:rotate-12 group-hover:text-foreground" 
                      strokeWidth={1.5}
                    />
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
        </div>
      </div>
    </section>
  );
};
