import { Link, useLocation, useNavigate } from "react-router-dom";
import { Menu, X, ChevronDown, Search } from "lucide-react";
import { useId, useState, useEffect } from "react";
import { config } from "@/config";
import { Button } from "@/components/ui/button";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import { useServices } from "@/hooks/useServices";
import { useSiteContent } from "@/lib/site-content";
import { isStoragePath, toPublicUrl } from "@/lib/storage";

type NavItem = { to: string; label: string };
type Cta = { href: string; label: string };

type HeaderProps = {
  nav?: NavItem[];
  cta?: Cta;
  logoUrl?: string;
  tenantName?: string;
};

export const Header = ({ nav, cta, logoUrl, tenantName }: HeaderProps) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const panelId = useId();

  const { data: siteData } = useSiteContent();
  // Get ALL services for dropdown (not just featured)
  const { services: allServices, loading: servicesLoading } = useServices({
    siteId: siteData?.site?.id,
  });

  // Logo from Supabase entries + localStorage fallbacks (match Footer)
  const [logoFromEntries, setLogoFromEntries] = useState("");
  const [storedLogoUrl, setStoredLogoUrl] = useState("");
  const [storedTenantName, setStoredTenantName] = useState("");

  useEffect(() => {
    try {
      setStoredLogoUrl(localStorage.getItem("logoUrl") || "");
      setStoredTenantName(localStorage.getItem("tenantName") || "");
    } catch {}
  }, []);

  useEffect(() => {
    if (!siteData?.site?.id) return;
    import("@/lib/site").then(({ getEntry }) => {
      getEntry(siteData.site.id, "settings", "default").then((entry) => {
        if (entry?.data && typeof entry.data === "object" && "logoUrl" in entry.data) {
          setLogoFromEntries(String((entry.data as any).logoUrl || ""));
        }
      });
    });
  }, [siteData?.site?.id]);

  const normalize = (p?: string) => {
    if (!p) return p;
    const s = String(p).trim().replace(/^"|"$/g, "");
    if (isStoragePath(s)) return toPublicUrl(s) as string;
    if (s.startsWith("http")) return s;
    return s.startsWith("/") ? s : `/${s}`;
  };
  // Extract ALL unique categories from services
  const categories = Array.from(new Set(allServices.map((s) => s.category).filter(Boolean))).sort();

  // Filter services based on search query
  const filteredServices = searchQuery.trim()
    ? allServices
        .filter((service) => {
          const query = searchQuery.toLowerCase();
          return (
            service.name.toLowerCase().includes(query) ||
            service.category?.toLowerCase().includes(query) ||
            service.product_subheading?.toLowerCase().includes(query)
          );
        })
        .slice(0, 5)
    : [];

  // Use content from Supabase
  const headerData = siteData?.content?.header as any;
  const brandName =
    headerData?.brandName || siteData?.content?.site?.brand_name || storedTenantName || tenantName || config.tenantName;

  const rawLogo = [
    siteData?.content?.site?.logo_url,
    logoFromEntries,
    headerData?.logoUrl,
    storedLogoUrl,
    logoUrl,
  ].find((v) => v && String(v).trim() && String(v).trim() !== '""');

  const logoImage = normalize(rawLogo) || "";
  console.log("🧪 Header logo", {
    rawLogo,
    logoImage,
    siteLogo: siteData?.content?.site?.logo_url,
    fromEntries: logoFromEntries,
    headerLogo: headerData?.logoUrl,
    storedLogoUrl,
    propLogo: logoUrl,
  });

  // Brand override for denverinfra.com
  const displayBrandName = siteData?.site?.domain === "denverinfra.com" ? "DenverInfra" : brandName;

  const navLinks: NavItem[] = nav ?? [
    { to: "/", label: "Home" },
    { to: "/contact", label: "Contact" },
  ];

  // Avoid duplicates: remove home and services from the generic list (we render them separately)
  const navFiltered: NavItem[] = (navLinks || []).filter((l) => {
    const path = (l.to || "").toLowerCase();
    const label = (l.label || "").toLowerCase();
    return path !== "/" && !/^\/services?\b/.test(path) && label !== "services";
  });

  const primaryCta: Cta = cta ?? { href: "/services", label: "Explore our solutions" };

  const isActive = (path: string) => location.pathname === path;

  return (
    <header className="sticky top-0 z-50 w-full border-b-0 bg-background/80 backdrop-blur-md relative">
      {/* Top border line - animated */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-teal-400 to-transparent bg-[length:200%_100%] animate-border-pulse" />

      {/* Bottom border line (along bottom of nav/CTA) - animated */}
      <div
        className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-teal-400 to-transparent bg-[length:200%_100%] animate-border-pulse"
        style={{ animationDelay: "0.5s" }}
      />

      {/* Aurora Borealis Background - Subtle */}
      <div className="absolute inset-0 -z-10 opacity-20 overflow-hidden">
        {/* Main aurora waves */}
        <div className="absolute inset-0 bg-gradient-to-r from-pink-500/30 via-purple-500/35 to-green-500/30 animate-[aurora-wave_12s_ease-in-out_infinite] blur-3xl" />
        <div
          className="absolute inset-0 bg-gradient-to-l from-yellow-400/25 via-green-400/30 to-pink-400/25 animate-[aurora-wave_18s_ease-in-out_infinite_reverse] blur-3xl"
          style={{ animationDelay: "-4s" }}
        />

        {/* Dense aurora spots - very subtle */}
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-500/40 rounded-full blur-3xl animate-[aurora-drift_20s_ease-in-out_infinite]" />
        <div
          className="absolute top-0 right-1/3 w-80 h-80 bg-pink-500/35 rounded-full blur-3xl animate-[aurora-drift_25s_ease-in-out_infinite_reverse]"
          style={{ animationDelay: "-8s" }}
        />
      </div>
      <nav className="container flex h-24 items-center justify-between animate-fade-in relative z-10">
        {/* Logo + Brand Name + Nav Links */}
        <div className="flex items-center gap-8">
          {logoImage?.includes('stronglink') ? (
            <a
              href="https://stronglink.ai"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 group animate-slide-in-right h-24"
              style={{ animationDelay: "0.1s" }}
            >
              <img
                key={logoImage}
                src={logoImage}
                alt={`${brandName || ""} logo`}
                className="block h-5 w-auto max-w-[200px] object-contain transition-transform group-hover:scale-105"
                loading="eager"
                decoding="async"
                onLoad={() => console.log("✅ Header logo loaded", { src: logoImage })}
                onError={(e) => {
                  console.error("❌ Header logo failed to load", { src: logoImage });
                  (e.currentTarget as HTMLImageElement).style.display = "block";
                }}
              />
              {displayBrandName && (
                <span className="text-2xl font-bold tracking-tight text-foreground font-heading">
                  {displayBrandName}
                  {siteData?.site?.domain === "denverinfra.com" && (
                    <sup className="ml-0.5 text-[8px] align-super text-muted-foreground">TM</sup>
                  )}
                </span>
              )}
            </a>
          ) : (
            <Link
              to="/"
              className="flex items-center gap-3 group animate-slide-in-right h-24"
              style={{ animationDelay: "0.1s" }}
            >
              <img
                key={logoImage}
                src={logoImage}
                alt={`${brandName || ""} logo`}
                className="block h-5 w-auto max-w-[200px] object-contain transition-transform group-hover:scale-105"
                loading="eager"
                decoding="async"
                onLoad={() => console.log("✅ Header logo loaded", { src: logoImage })}
                onError={(e) => {
                  console.error("❌ Header logo failed to load", { src: logoImage });
                  (e.currentTarget as HTMLImageElement).style.display = "block";
                }}
              />
              {displayBrandName && (
                <span className="text-2xl font-bold tracking-tight text-foreground font-heading">
                  {displayBrandName}
                  {siteData?.site?.domain === "denverinfra.com" && (
                    <sup className="ml-0.5 text-[8px] align-super text-muted-foreground">TM</sup>
                  )}
                </span>
              )}
            </Link>
          )}
        </div>

        {/* Right Side - Search + CTA */}
        <div className="flex items-center gap-4">
          {/* 🔍 Search Bar */}
          <div
            className="hidden lg:flex items-center max-w-xs relative animate-fade-in"
            style={{ animationDelay: "0.2s" }}
          >
            <div className="relative w-full">
              <input
                type="search"
                placeholder="Search services..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-4 pr-10 py-2 text-sm bg-muted/50 dark:bg-muted/40 border border-border dark:border-foreground/30 rounded-full text-foreground placeholder-muted-foreground dark:ring-1 dark:ring-foreground/15 focus:outline-none focus:ring-2 focus:ring-ring focus:bg-background transition-all duration-200"
                aria-label="Search services"
                onFocus={() => setIsSearchFocused(true)}
                onBlur={() => setTimeout(() => setIsSearchFocused(false), 200)}
              />
              <Search className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            </div>

            {/* Search Dropdown */}
            {isSearchFocused && (
              <div className="absolute top-full left-0 right-0 mt-2 bg-card border border-border rounded-2xl shadow-lg p-6 z-50 animate-fade-in max-h-96 overflow-y-auto">
                {searchQuery.trim() ? (
                  filteredServices.length > 0 ? (
                    <div className="space-y-2">
                      <h3 className="text-xs font-medium text-muted-foreground uppercase tracking-wide mb-3">
                        Services
                      </h3>
                      {filteredServices.map((service) => (
                        <Link
                          key={service.slug}
                          to={`/service/${service.slug}`}
                          className="flex items-start gap-3 p-3 rounded-lg hover:bg-muted/50 transition-colors group"
                          onMouseDown={(e) => {
                            e.preventDefault();
                            navigate(`/service/${service.slug}`);
                            setIsSearchFocused(false);
                            setSearchQuery("");
                          }}
                        >
                          <div className="flex-1">
                            <div className="font-medium text-sm text-foreground group-hover:text-primary transition-colors">
                              {service.name}
                            </div>
                            {service.category && (
                              <div className="text-xs text-muted-foreground mt-1">{service.category}</div>
                            )}
                          </div>
                          <span className="text-muted-foreground group-hover:text-primary transition-colors">→</span>
                        </Link>
                      ))}
                    </div>
                  ) : (
                    <div className="text-sm text-muted-foreground text-center py-4">
                      No services found for "{searchQuery}"
                    </div>
                  )
                ) : (
                  <div className="space-y-4">
                    <h3 className="text-xs font-medium text-muted-foreground uppercase tracking-wide">Categories</h3>
                    <ul className="space-y-3">
                      {categories.map((category) => {
                        const categorySlug = category
                          .toLowerCase()
                          .replace(/\s+&\s+/g, "-")
                          .replace(/\s+/g, "-");
                        return (
                          <li key={category}>
                            <Link
                              to={`/services/${categorySlug}`}
                              className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors group"
                              onMouseDown={(e) => {
                                e.preventDefault();
                                navigate(`/services/${categorySlug}`);
                                setIsSearchFocused(false);
                              }}
                            >
                              <span className="text-muted-foreground group-hover:text-foreground transition-colors">
                                →
                              </span>
                              {category}
                            </Link>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                )}
              </div>
            )}
          </div>
          {/* Desktop Navigation - hidden below md (tablet) */}
          <div className="hidden lg:flex items-center gap-0 flex-1 justify-center">
            {/* Home Link */}
            {navLinks.map(
              (link) =>
                link.to === "/" && (
                  <a
                    key={link.to}
                    href={link.to}
                    className={`text-sm font-heading font-normal transition-all duration-200 px-4 hover:-translate-y-0.5 relative group ${
                      isActive(link.to) ? "text-foreground" : "text-muted-foreground hover:text-foreground"
                    }`}
                    aria-current={isActive(link.to) ? "page" : undefined}
                  >
                    {link.label}
                    <span className="absolute top-[-1px] left-1/2 -translate-x-1/2 w-[60%] h-[1px] bg-gradient-to-r from-teal-400 via-cyan-400 to-teal-400 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-center"></span>
                  </a>
                ),
            )}

            <span className="text-muted-foreground px-1">|</span>

            {/* Services Link + Dropdown */}
            <NavigationMenu>
              <NavigationMenuList>
                <NavigationMenuItem>
                  <NavigationMenuTrigger className="text-sm font-heading font-normal text-muted-foreground hover:text-foreground bg-transparent hover:bg-transparent data-[state=open]:bg-transparent transition-all duration-200 hover:-translate-y-0.5 relative group px-4 [&>svg]:hidden">
                    <a
                      href="/services"
                      className="relative"
                      onClick={(e) => {
                        e.stopPropagation();
                        window.location.href = "/services";
                      }}
                    >
                      Services
                      <span className="absolute top-[-1px] left-1/2 -translate-x-1/2 w-[60%] h-[1px] bg-gradient-to-r from-teal-400 via-cyan-400 to-teal-400 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-center"></span>
                    </a>
                  </NavigationMenuTrigger>
                  <NavigationMenuContent className="w-full border border-border bg-background shadow-lg z-[80]">
                    <div
                      className="py-4 md:py-8 px-4 md:px-8 max-h-[500px] md:max-h-[600px] overflow-y-auto"
                      onMouseDown={(e) => e.stopPropagation()}
                    >
                      {servicesLoading ? (
                        <p className="text-sm text-muted-foreground">Loading services...</p>
                      ) : (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6 lg:gap-8 max-w-6xl">
                          <div className="bg-gradient-to-br from-teal-400/10 to-cyan-400/10 p-4 md:p-6 rounded-lg border border-teal-400/20">
                            <h3 className="text-xs md:text-sm font-bold bg-gradient-to-r from-teal-400 via-cyan-400 to-teal-400 bg-clip-text text-transparent mb-3 md:mb-4">
                              All Services
                            </h3>
                            <Link
                              to="/services"
                              className="inline-flex items-center gap-2 text-xs md:text-sm text-muted-foreground hover:text-foreground transition-colors group"
                            >
                              View all services
                              <span className="group-hover:translate-x-1 transition-transform">→</span>
                            </Link>
                          </div>

                          {categories.map((category) => {
                            const categorySlug = category
                              .toLowerCase()
                              .replace(/\s+&\s+/g, "-")
                              .replace(/\s+/g, "-");
                            return (
                              <div key={category} className="space-y-2 md:space-y-4">
                                <Link
                                  to={`/services/${categorySlug}`}
                                  className="block text-xs md:text-sm font-bold bg-gradient-to-r from-teal-400 via-cyan-400 to-teal-400 bg-clip-text text-transparent border-b-2 border-teal-400/30 pb-2 hover:border-teal-400/60 transition-colors"
                                >
                                  {category}
                                </Link>
                                <ul className="space-y-2">
                                  {allServices
                                    .filter((p) => p.category === category)
                                    .slice(0, 4)
                                    .map((service) => {
                                      const isSecurityService = category.toLowerCase().includes('security');
                                      return (
                                        <li key={service.id}>
                                          <Link
                                            to={`/service/${service.slug}`}
                                            className="block text-sm text-muted-foreground hover:text-foreground transition-colors hover:translate-x-1 transform duration-200 flex items-center gap-2"
                                          >
                                            {service.name}
                                            {isSecurityService && (
                                              <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-medium bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300 whitespace-nowrap">
                                                Our speciality
                                              </span>
                                            )}
                                          </Link>
                                        </li>
                                      );
                                    })}
                                </ul>
                              </div>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  </NavigationMenuContent>
                </NavigationMenuItem>
              </NavigationMenuList>
            </NavigationMenu>

            <span className="text-muted-foreground px-1">|</span>

            {/* About Link */}
            <a
              href="/about"
              className={`text-sm font-heading font-normal transition-all duration-200 px-4 hover:-translate-y-0.5 relative group ${
                isActive("/about") ? "text-foreground" : "text-muted-foreground hover:text-foreground"
              }`}
              aria-current={isActive("/about") ? "page" : undefined}
            >
              About
              <span className="absolute top-[-1px] left-1/2 -translate-x-1/2 w-[60%] h-[1px] bg-gradient-to-r from-teal-400 via-cyan-400 to-teal-400 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-center"></span>
            </a>

            <span className="text-muted-foreground px-1">|</span>

            <NavigationMenu className="relative">
              <NavigationMenuList>
                <NavigationMenuItem>
                  <NavigationMenuTrigger className="text-sm font-heading font-normal text-muted-foreground hover:text-foreground bg-transparent hover:bg-transparent data-[state=open]:bg-transparent transition-all duration-200 hover:-translate-y-0.5 relative group px-4 [&>svg]:hidden">
                    <a
                      href="/contact"
                      className="relative"
                      onClick={(e) => {
                        e.stopPropagation();
                        window.location.href = "/contact";
                      }}
                    >
                      Contact
                      <span className="absolute top-[-1px] left-1/2 -translate-x-1/2 w-[60%] h-[1px] bg-gradient-to-r from-teal-400 via-cyan-400 to-teal-400 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-center"></span>
                    </a>
                  </NavigationMenuTrigger>
                  <NavigationMenuContent className="absolute left-1/2 -translate-x-1/2 mt-2 w-auto border border-border bg-background shadow-lg z-[80]">
                    <div className="py-6 px-6">
                      <div className="w-48">
                        <h3 className="text-sm font-bold bg-gradient-to-r from-teal-400 via-cyan-400 to-teal-400 bg-clip-text text-transparent mb-4 border-b-2 border-teal-400/50 pb-2">
                          Get in Touch
                        </h3>
                        <ul className="space-y-3">
                          <li>
                            <Link
                              to="/contact"
                              className="block text-sm text-muted-foreground hover:text-foreground transition-colors"
                            >
                              Contact us
                            </Link>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </NavigationMenuContent>
                </NavigationMenuItem>
              </NavigationMenuList>
            </NavigationMenu>
          </div>

          {/* CTA Button - Desktop */}
          <Link
            to={primaryCta.href}
            className="hidden lg:flex h-20 items-center justify-center px-8 bg-gradient-to-r from-teal-400 via-cyan-400 to-teal-400 bg-[length:200%_100%] text-gray-900 font-semibold text-sm hover:bg-[position:100%_0] transition-all duration-500 animate-scale-in shadow-lg hover:shadow-teal-400/50"
            style={{ animationDelay: "0.4s" }}
          >
            {primaryCta.label}
          </Link>
        </div>

        {/* 📱 Mobile/Tablet Menu Button */}
        <button
          onClick={() => setIsMobileMenuOpen((v) => !v)}
          className="lg:hidden text-muted-foreground hover:text-foreground transition-colors"
          aria-label="Toggle menu"
          aria-expanded={isMobileMenuOpen}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* 📱 Mobile/Tablet Navigation Panel */}
      {isMobileMenuOpen && (
        <div className="border-t border-border bg-background lg:hidden animate-fade-in">
          <div className="container flex flex-col gap-4 py-4">
            {/* Home Link */}
            <Link
              to="/"
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-sm font-normal text-muted-foreground hover:text-foreground transition-colors"
            >
              Home
            </Link>

            {/* Mobile Services Section */}
            <div className="space-y-2">
              <div className="text-sm font-medium text-foreground">Services</div>
              <div className="pl-4 space-y-2">
                {categories.map((category) => {
                  const categorySlug = category
                    .toLowerCase()
                    .replace(/\s+&\s+/g, "-")
                    .replace(/\s+/g, "-");
                  return (
                    <Link
                      key={category}
                      to={`/services/${categorySlug}`}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="block text-sm font-normal text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {category}
                    </Link>
                  );
                })}
                <Link
                  to="/services"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block text-sm font-normal text-primary hover:text-primary/80 transition-colors"
                >
                  View All Services →
                </Link>
              </div>
            </div>

            {/* Contact Link */}
            <Link
              to="/contact"
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-sm font-normal text-muted-foreground hover:text-foreground transition-colors"
            >
              Contact
            </Link>

            {/* Mobile CTA */}
            <Link
              to={primaryCta.href}
              onClick={() => setIsMobileMenuOpen(false)}
              className="mt-4 px-6 py-3 bg-gradient-to-r from-teal-400 via-cyan-400 to-teal-400 text-gray-900 font-semibold text-sm text-center rounded-md hover:shadow-lg transition-all"
            >
              {primaryCta.label}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};
