import { Link } from "react-router-dom";
import cloudImg from "@/assets/categories/cloud-infrastructure.jpg";
import securityImg from "@/assets/categories/security.jpg";
import financeImg from "@/assets/categories/finance.jpg";
import itProductivityImg from "@/assets/categories/it-productivity.jpg";
import crmSalesImg from "@/assets/categories/crm-sales.jpg";
import ecommerceImg from "@/assets/categories/ecommerce.jpg";
import hrPeopleImg from "@/assets/categories/hr-people.jpg";

const categories = [
  {
    id: "cloud",
    title: "Cloud & Infrastructure",
    description: "Scale your operations with resilient cloud solutions",
    image: cloudImg,
    href: "/products?category=cloud",
  },
  {
    id: "security",
    title: "Security Solutions",
    description: "Protect your business with enterprise-grade security",
    image: securityImg,
    href: "/products?category=security",
  },
  {
    id: "finance",
    title: "Finance & Accounting",
    description: "Streamline financial operations and compliance",
    image: financeImg,
    href: "/products?category=finance",
  },
  {
    id: "it-productivity",
    title: "IT & Productivity",
    description: "Empower teams with modern collaboration tools",
    image: itProductivityImg,
    href: "/products?category=it",
  },
  {
    id: "crm-sales",
    title: "CRM & Sales",
    description: "Drive revenue with intelligent customer management",
    image: crmSalesImg,
    href: "/products?category=crm",
  },
  {
    id: "ecommerce",
    title: "E-commerce & Marketing",
    description: "Grow your digital presence and conversions",
    image: ecommerceImg,
    href: "/products?category=ecommerce",
  },
  {
    id: "hr-people",
    title: "HR & People",
    description: "Build and nurture high-performing teams",
    image: hrPeopleImg,
    href: "/products?category=hr",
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

        {/* Category Full-Width Boxes */}
        <div className="flex flex-col gap-6">
          {categories.map((category, index) => (
            <Link
              key={category.id}
              to={category.href}
              className="group relative overflow-hidden rounded-lg bg-card border border-border transition-all duration-300 hover:shadow-2xl hover:-translate-y-1 animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex flex-col md:flex-row">
                {/* Image - alternating sides */}
                <div className={`w-full md:w-1/2 aspect-[16/9] md:aspect-auto overflow-hidden ${index % 2 === 0 ? 'md:order-1' : 'md:order-2'}`}>
                  <img
                    src={category.image}
                    alt={category.title}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110 group-hover:rotate-1"
                  />
                </div>

                {/* Content */}
                <div className={`w-full md:w-1/2 p-8 md:p-12 flex flex-col justify-center transition-colors duration-300 ${index % 2 === 0 ? 'md:order-2' : 'md:order-1'}`}>
                  <h3 className="text-2xl md:text-3xl font-bold mb-4 text-foreground group-hover:text-primary transition-colors duration-300">
                    {category.title}
                  </h3>
                  <p className="text-base md:text-lg text-muted-foreground transition-all duration-300 group-hover:text-foreground">
                    {category.description}
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};
