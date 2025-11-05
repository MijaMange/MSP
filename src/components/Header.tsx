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

  // Fallback tenant name based on preview domain selection
  let selectedDomain = '';
  try {
    selectedDomain = (localStorage.getItem('selectedDomain') || '').trim().toLowerCase();
  } catch {}
  const nameToShow = tenantName || (selectedDomain === 'secure-texas.local' ? config.tenantName : undefined);

  // ✅ Fallbacks (om inget kommer från Supabase)
  const navLinks: NavItem[] =
    nav ?? [
      { to: "/", label: "Home" },
      { to: "/services", label: "Services" },
      { to: "/contact", label: "Contact" },
    ];

  const primaryCta: Cta = cta ?? { href: config.ctaUrl, label: config.ctaText };

  const isActive = (path: string) => location.pathname === path;

  return (
    <header className="sticky top-0 z-50 w-full border-b border-gray-200 bg-white/80 backdrop-blur-md" style={{ backgroundColor: 'rgba(255, 255, 255, 0.8)' }}>
      <nav className="container flex h-20 items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          {logoUrl ? (
            <img
              src={logoUrl}
              alt={`${tenantName || ''} logo`}
              className="h-8 w-8 transition-transform group-hover:scale-110"
              loading="lazy"
              decoding="async"
            />
          ) : (
            <div className="h-8 w-8 bg-black transition-transform group-hover:scale-110" />
          )}
          {nameToShow && (
            <span className="text-xl font-bold tracking-tight text-gray-900 group-hover:text-gray-700 transition-colors">
              {nameToShow}
            </span>
          )}
        </Link>

        {/* 🌐 Desktop Navigation */}
        <div className="hidden items-center gap-6 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={`text-sm font-medium transition-colors ${
                isActive(link.to) ? "text-gray-900" : "text-gray-600 hover:text-gray-900"
              }`}
              aria-current={isActive(link.to) ? "page" : undefined}
            >
              {link.label}
            </Link>
          ))}
          <Button
            asChild
            className="ml-2 bg-gray-900 text-white hover:bg-gray-800 shadow-sm transition-all duration-200"
          >
            <Link to={primaryCta.href}>{primaryCta.label}</Link>
          </Button>
        </div>

        {/* 📱 Mobile Menu Button */}
        <button
          onClick={() => setIsMenuOpen((v) => !v)}
          className="md:hidden text-gray-600 hover:text-gray-900 transition-colors"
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
          className="border-t border-gray-200 bg-white md:hidden animate-fade-in"
          style={{ backgroundColor: '#ffffff' }}
        >
          <div className="container flex flex-col gap-4 py-4">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setIsMenuOpen(false)}
                className={`text-sm font-medium transition-colors ${
                  isActive(link.to) ? "text-gray-900" : "text-gray-600 hover:text-gray-900"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Button asChild className="w-full mt-2 bg-gray-900 text-white hover:bg-gray-800">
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
