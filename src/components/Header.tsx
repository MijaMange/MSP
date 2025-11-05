import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { useId, useState } from "react";
import { config } from "@/config";
import { Button } from "@/components/ui/button";

type NavItem = { to: string; label: string };
type Cta = { href: string; label: string };

type HeaderProps = {
  nav?: NavItem[];          // Från Supabase (header.nav)
  cta?: Cta;                // Från Supabase (header.cta)
  logoUrl?: string;         // Från Supabase (header.logoUrl)
  tenantName?: string;      // Från Supabase (header.brandName)
};

export const Header = ({
  nav,
  cta,
  logoUrl,
  tenantName,
}: HeaderProps) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  const panelId = useId();

  // ✅ Fallbacks (om inget kommer från Supabase)
  const navLinks: NavItem[] =
    nav ?? [
      { to: "/", label: "Home" },
      { to: "/services", label: "Services" },
      { to: "/contact", label: "Contact" },
    ];

  const primaryCta: Cta = cta ?? { href: config.ctaUrl, label: config.ctaText };
  const brandLogo = logoUrl ?? config.logoUrl;
  const brandName = tenantName ?? config.tenantName;

  const isActive = (path: string) => location.pathname === path;

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/80 text-foreground backdrop-blur-md">
      <nav className="container flex h-16 items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <img
            src={brandLogo}
            alt={`${brandName} logo`}
            className="h-8 w-8 transition-transform group-hover:scale-110"
            loading="lazy"
            decoding="async"
            onError={(e) => {
              const img = e.currentTarget as HTMLImageElement;
              const tried = img.getAttribute("data-fallback") || "";
              if (!tried) {
                img.setAttribute("data-fallback", "1");
                img.src = config.logoUrl; // fallback to tenant config logo
              } else if (tried === "1") {
                img.setAttribute("data-fallback", "2");
                img.src = "/stronglink-logo.svg"; // final CDN/public fallback
              } else {
                // stop further errors
                img.onerror = null;
              }
            }}
          />
          <span className="text-xl font-bold tracking-tight group-hover:text-primary transition-colors">
            {brandName}
          </span>
        </Link>

        {/* 🌐 Desktop Navigation */}
        <div className="hidden items-center gap-6 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={`text-sm font-medium transition-colors hover:text-primary ${
                isActive(link.to) ? "text-primary" : "text-muted-foreground"
              }`}
              aria-current={isActive(link.to) ? "page" : undefined}
            >
              {link.label}
            </Link>
          ))}
          <Button
            asChild
            className="ml-2 bg-primary text-primary-foreground hover:bg-primary/90 shadow-md hover:shadow-lg transition-all duration-300"
          >
            <Link to={primaryCta.href}>{primaryCta.label}</Link>
          </Button>
        </div>

        {/* 📱 Mobile Menu Button */}
        <button
          onClick={() => setIsMenuOpen((v) => !v)}
          className="md:hidden text-muted-foreground hover:text-primary transition-colors"
          aria-label="Toggle menu"
          aria-expanded={isMenuOpen}
          aria-controls={panelId}
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* 📱 Mobile Navigation Panel */}
      {isMenuOpen && (
        <div
          id={panelId}
          className="border-t border-border/40 bg-background/95 md:hidden animate-fade-in"
        >
          <div className="container flex flex-col gap-4 py-4">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setIsMenuOpen(false)}
                className={`text-sm font-medium transition-colors hover:text-primary ${
                  isActive(link.to) ? "text-primary" : "text-muted-foreground"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Button asChild className="w-full mt-2 bg-primary text-primary-foreground">
              <Link to={primaryCta.href} onClick={() => setIsMenuOpen(false)}>
                {primaryCta.label}
              </Link>
            </Button>
          </div>
        </div>
      )}
    </header>
  );
};
