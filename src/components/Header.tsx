import { Link, useLocation } from "react-router-dom";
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
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const location = useLocation();
  const panelId = useId();

  // Store tenant name and logo in localStorage
  useEffect(() => {
    if (tenantName) {
      try {
        localStorage.setItem('tenantName', tenantName);
      } catch {}
    }
    if (logoUrl) {
      try {
        localStorage.setItem('logoUrl', logoUrl);
      } catch {}
    }
  }, [tenantName, logoUrl]);

  // Retrieve stored values from localStorage
  let selectedDomain = '';
  let storedTenantName = '';
  let storedLogoUrl = '';
  try {
    selectedDomain = (localStorage.getItem('selectedDomain') || '').trim().toLowerCase();
    storedTenantName = localStorage.getItem('tenantName') || '';
    storedLogoUrl = localStorage.getItem('logoUrl') || '';
  } catch {}
  
  const nameToShow = tenantName || storedTenantName || (selectedDomain === 'secure-texas.local' ? config.tenantName : undefined);
  const logoToShow = logoUrl || storedLogoUrl;

  // ✅ Fallbacks (om inget kommer från Supabase)
  const navLinks: NavItem[] =
    nav ?? [
      { to: "/", label: "Home" },
      { to: "/contact", label: "Contact" },
    ];

  const primaryCta: Cta = cta ?? { href: config.ctaUrl, label: "Explore our solutions" };

  const isActive = (path: string) => location.pathname === path;

  return (
    <header className="sticky top-0 z-50 w-full border-b-0 bg-background/80 backdrop-blur-md relative pt-12">
      {/* Top border line - animated */}
      <div className="absolute top-12 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-teal-400 to-transparent bg-[length:200%_100%] animate-border-pulse" />
      
      {/* Bottom border line (along bottom of nav/CTA) - animated */}
      <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-teal-400 to-transparent bg-[length:200%_100%] animate-border-pulse" style={{ animationDelay: '0.5s' }} />
      
      {/* Aurora Borealis Background - Subtle */}
      <div className="absolute inset-0 -z-10 opacity-20 overflow-hidden">
        {/* Main aurora waves */}
        <div className="absolute inset-0 bg-gradient-to-r from-pink-500/30 via-purple-500/35 to-green-500/30 animate-[aurora-wave_12s_ease-in-out_infinite] blur-3xl" />
        <div className="absolute inset-0 bg-gradient-to-l from-yellow-400/25 via-green-400/30 to-pink-400/25 animate-[aurora-wave_18s_ease-in-out_infinite_reverse] blur-3xl" style={{ animationDelay: '-4s' }} />
        
        {/* Dense aurora spots - very subtle */}
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-500/40 rounded-full blur-3xl animate-[aurora-drift_20s_ease-in-out_infinite]" />
        <div className="absolute top-0 right-1/3 w-80 h-80 bg-pink-500/35 rounded-full blur-3xl animate-[aurora-drift_25s_ease-in-out_infinite_reverse]" style={{ animationDelay: '-8s' }} />
      </div>
      <nav className="container flex h-16 items-center justify-between animate-fade-in relative z-10">
        {/* Vertical animated line on the left */}
        <div className="absolute left-0 top-0 bottom-0 w-[1px] bg-gradient-to-b from-transparent via-teal-400 to-transparent bg-[length:100%_200%] animate-border-pulse" style={{ animationDelay: '1s' }} />
        
        <Link to="/" className="flex items-center gap-3 group animate-slide-in-right pl-6 pr-4 h-16" style={{ animationDelay: '0.1s' }}>
          {logoToShow ? (
            <img
              src={logoToShow}
              alt={`${nameToShow || ''} logo`}
              className="h-12 w-12 transition-transform group-hover:scale-110"
              loading="lazy"
              decoding="async"
            />
          ) : (
            <div className="h-12 w-12 rounded bg-primary transition-transform group-hover:scale-110" />
          )}
          {nameToShow && (
            <span className="text-2xl font-bold tracking-tight text-foreground">{nameToShow}</span>
          )}
        </Link>

        {/* 🔍 Search Bar */}
        <div className="hidden md:flex items-center max-w-xs mx-6 relative animate-fade-in" style={{ animationDelay: '0.2s' }}>
          <div className="relative w-full">
            	<input
              type="search"
              placeholder="Search"
              className="w-full pl-4 pr-10 py-2 text-sm bg-muted/50 dark:bg-muted/40 border border-border dark:border-foreground/30 rounded-full text-foreground placeholder-muted-foreground dark:ring-1 dark:ring-foreground/15 focus:outline-none focus:ring-2 focus:ring-ring focus:bg-background transition-all duration-200"
              aria-label="Search"
              onFocus={() => setIsSearchFocused(true)}
              onBlur={() => setTimeout(() => setIsSearchFocused(false), 200)}
            />
            <Search className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          </div>
          
          {/* Search Dropdown */}
          {isSearchFocused && (
            <div className="absolute top-full left-0 right-0 mt-2 bg-card border border-border rounded-2xl shadow-lg p-6 z-50 animate-fade-in">
              <div className="space-y-4">
                <h3 className="text-xs font-medium text-muted-foreground uppercase tracking-wide">Quick Links</h3>
                <ul className="space-y-3">
                  <li>
                    <Link to="/products/cloud" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors group">
                      <span className="text-muted-foreground group-hover:text-foreground transition-colors">→</span>
                      Cloud & Infrastructure
                    </Link>
                  </li>
                  <li>
                    <Link to="/products/security" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors group">
                      <span className="text-muted-foreground group-hover:text-foreground transition-colors">→</span>
                      Security Solutions
                    </Link>
                  </li>
                  <li>
                    <Link to="/faq/general" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors group">
                      <span className="text-muted-foreground group-hover:text-foreground transition-colors">→</span>
                      FAQ & Support
                    </Link>
                  </li>
                  <li>
                    <Link to="/contact" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors group">
                      <span className="text-muted-foreground group-hover:text-foreground transition-colors">→</span>
                      Contact Us
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          )}
        </div>


        {/* 🌐 Desktop Navigation */}
        <div className="hidden items-center md:flex gap-1 animate-slide-in-right" style={{ animationDelay: '0.3s' }}>
          {/* Home Link */}
          {navLinks.map((link) => link.to === "/" && (
            <Link
              key={link.to}
              to={link.to}
              className={`text-sm font-medium transition-all duration-200 px-4 hover:-translate-y-0.5 relative group ${
                isActive(link.to) ? "text-foreground font-semibold" : "text-muted-foreground hover:text-foreground"
              }`}
              aria-current={isActive(link.to) ? "page" : undefined}
            >
              {link.label}
              <span className="absolute top-[-1px] left-1/2 -translate-x-1/2 w-[60%] h-[1px] bg-gradient-to-r from-teal-400 via-cyan-400 to-teal-400 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-center"></span>
            </Link>
          ))}
          
          <span className="text-muted-foreground px-1">/</span>
          
          {/* Products Dropdown */}
          <NavigationMenu>
            <NavigationMenuList>
              <NavigationMenuItem>
                <NavigationMenuTrigger className="text-sm font-medium text-muted-foreground hover:text-foreground bg-transparent hover:bg-transparent data-[state=open]:bg-transparent transition-all duration-200 hover:-translate-y-0.5 relative group">
                  <Link to="/products" className="flex items-center">
                    Products
                  </Link>
                  <span className="absolute top-[-1px] left-1/2 -translate-x-1/2 w-[60%] h-[1px] bg-gradient-to-r from-teal-400 via-cyan-400 to-teal-400 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-center"></span>
                </NavigationMenuTrigger>
                <NavigationMenuContent className="w-full border border-border bg-background shadow-lg z-[80]">
                  <div className="py-8 px-8">
                    <div className="grid grid-cols-4 gap-8 max-w-4xl">
                      <div>
                        <h3 className="text-sm font-bold bg-gradient-to-r from-teal-400 via-cyan-400 to-teal-400 bg-clip-text text-transparent mb-6 border-b-2 border-teal-400/50 pb-2">All Products</h3>
                        <Link to="/products" className="block text-sm text-muted-foreground hover:text-foreground transition-colors">
                          View all →
                        </Link>
                      </div>
                      <div>
                        <h3 className="text-sm font-bold bg-gradient-to-r from-teal-400 via-cyan-400 to-teal-400 bg-clip-text text-transparent mb-6 border-b-2 border-teal-400/50 pb-2">Cloud & Security</h3>
                        <ul className="space-y-3">
                          <li>
                            <Link to="/products/cloud" className="block text-sm text-muted-foreground hover:text-foreground transition-colors">
                              Cloud & Infrastructure
                            </Link>
                          </li>
                          <li>
                            <Link to="/products/security" className="block text-sm text-muted-foreground hover:text-foreground transition-colors">
                              Security Solutions
                            </Link>
                          </li>
                        </ul>
                      </div>
                      <div>
                        <h3 className="text-sm font-bold bg-gradient-to-r from-teal-400 via-cyan-400 to-teal-400 bg-clip-text text-transparent mb-6 border-b-2 border-teal-400/50 pb-2">Business</h3>
                        <ul className="space-y-3">
                          <li>
                            <Link to="/products/finance" className="block text-sm text-muted-foreground hover:text-foreground transition-colors">
                              Finance & Accounting
                            </Link>
                          </li>
                          <li>
                            <Link to="/products/crm" className="block text-sm text-muted-foreground hover:text-foreground transition-colors">
                              CRM & Sales
                            </Link>
                          </li>
                          <li>
                            <Link to="/products/ecommerce" className="block text-sm text-muted-foreground hover:text-foreground transition-colors">
                              E-commerce & Marketing
                            </Link>
                          </li>
                        </ul>
                      </div>
                      <div>
                        <h3 className="text-sm font-bold bg-gradient-to-r from-teal-400 via-cyan-400 to-teal-400 bg-clip-text text-transparent mb-6 border-b-2 border-teal-400/50 pb-2">Operations</h3>
                        <ul className="space-y-3">
                          <li>
                            <Link to="/products/it" className="block text-sm text-muted-foreground hover:text-foreground transition-colors">
                              IT & Productivity
                            </Link>
                          </li>
                          <li>
                            <Link to="/products/hr" className="block text-sm text-muted-foreground hover:text-foreground transition-colors">
                              HR & People
                            </Link>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </NavigationMenuContent>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>

          <span className="text-muted-foreground px-1">/</span>

          {/* FAQ Dropdown */}
          <NavigationMenu>
            <NavigationMenuList>
              <NavigationMenuItem>
                <NavigationMenuTrigger className="text-sm font-medium text-muted-foreground hover:text-foreground bg-transparent hover:bg-transparent data-[state=open]:bg-transparent transition-all duration-200 hover:-translate-y-0.5 relative group">
                  FAQ
                  <span className="absolute top-[-1px] left-1/2 -translate-x-1/2 w-[60%] h-[1px] bg-gradient-to-r from-teal-400 via-cyan-400 to-teal-400 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-center"></span>
                </NavigationMenuTrigger>
                <NavigationMenuContent className="w-full border border-border bg-background shadow-lg z-[80]">
                  <div className="py-8 px-8">
                    <div className="grid grid-cols-3 gap-8 max-w-3xl">
                      <div>
                        <h3 className="text-sm font-bold bg-gradient-to-r from-teal-400 via-cyan-400 to-teal-400 bg-clip-text text-transparent mb-6 border-b-2 border-teal-400/50 pb-2">General</h3>
                        <ul className="space-y-3">
                          <li>
                            <Link to="/faq/general" className="block text-sm text-muted-foreground hover:text-foreground transition-colors">
                              General Questions
                            </Link>
                          </li>
                          <li>
                            <Link to="/faq/pricing" className="block text-sm text-muted-foreground hover:text-foreground transition-colors">
                              Pricing & Billing
                            </Link>
                          </li>
                          <li>
                            <Link to="/faq/onboarding" className="block text-sm text-muted-foreground hover:text-foreground transition-colors">
                              Onboarding & Implementation
                            </Link>
                          </li>
                        </ul>
                      </div>
                      <div>
                        <h3 className="text-sm font-bold bg-gradient-to-r from-teal-400 via-cyan-400 to-teal-400 bg-clip-text text-transparent mb-6 border-b-2 border-teal-400/50 pb-2">Technical</h3>
                        <ul className="space-y-3">
                          <li>
                            <Link to="/faq/security" className="block text-sm text-muted-foreground hover:text-foreground transition-colors">
                              Security & Compliance
                            </Link>
                          </li>
                          <li>
                            <Link to="/faq/support" className="block text-sm text-muted-foreground hover:text-foreground transition-colors">
                              Support & SLA
                            </Link>
                          </li>
                          <li>
                            <Link to="/faq/technical" className="block text-sm text-muted-foreground hover:text-foreground transition-colors">
                              Technical Requirements
                            </Link>
                          </li>
                        </ul>
                      </div>
                      <div>
                        <h3 className="text-sm font-bold bg-gradient-to-r from-teal-400 via-cyan-400 to-teal-400 bg-clip-text text-transparent mb-6 border-b-2 border-teal-400/50 pb-2">By Product</h3>
                        <ul className="space-y-3">
                          <li>
                            <Link to="/faq/products/cloud" className="block text-sm text-muted-foreground hover:text-foreground transition-colors">
                              Cloud & Infrastructure
                            </Link>
                          </li>
                          <li>
                            <Link to="/faq/products/security" className="block text-sm text-muted-foreground hover:text-foreground transition-colors">
                              Security Solutions
                            </Link>
                          </li>
                          <li>
                            <Link to="/faq/products/finance" className="block text-sm text-muted-foreground hover:text-foreground transition-colors">
                              Finance & Accounting
                            </Link>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </NavigationMenuContent>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>

          <span className="text-muted-foreground px-1">/</span>

          {/* Contact Dropdown */}
          <NavigationMenu>
            <NavigationMenuList>
              <NavigationMenuItem>
                <NavigationMenuTrigger className="text-sm font-medium text-muted-foreground hover:text-foreground bg-transparent hover:bg-transparent data-[state=open]:bg-transparent transition-all duration-200 hover:-translate-y-0.5 relative group">
                  Contact
                  <span className="absolute top-[-1px] left-1/2 -translate-x-1/2 w-[60%] h-[1px] bg-gradient-to-r from-teal-400 via-cyan-400 to-teal-400 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-center"></span>
                </NavigationMenuTrigger>
                <NavigationMenuContent className="w-full border border-border bg-background shadow-lg z-[80]">
                  <div className="py-8 px-8">
                    <div className="grid grid-cols-3 gap-8 max-w-3xl">
                      <div>
                        <h3 className="text-sm font-bold bg-gradient-to-r from-teal-400 via-cyan-400 to-teal-400 bg-clip-text text-transparent mb-6 border-b-2 border-teal-400/50 pb-2">Get in Touch</h3>
                        <ul className="space-y-3">
                          <li>
                            <Link to="/contact" className="block text-sm text-muted-foreground hover:text-foreground transition-colors">
                              Contact us
                            </Link>
                          </li>
                          <li>
                            <Link to="/contact/support" className="block text-sm text-muted-foreground hover:text-foreground transition-colors">
                              Support information
                            </Link>
                          </li>
                        </ul>
                      </div>
                      <div>
                        <h3 className="text-sm font-bold bg-gradient-to-r from-teal-400 via-cyan-400 to-teal-400 bg-clip-text text-transparent mb-6 border-b-2 border-teal-400/50 pb-2">Business</h3>
                        <ul className="space-y-3">
                          <li>
                            <Link to="/contact/sales" className="block text-sm text-muted-foreground hover:text-foreground transition-colors">
                              Sales inquiries
                            </Link>
                          </li>
                          <li>
                            <Link to="/contact/partners" className="block text-sm text-muted-foreground hover:text-foreground transition-colors">
                              Partner inquiries
                            </Link>
                          </li>
                        </ul>
                      </div>
                      <div>
                        <h3 className="text-sm font-bold bg-gradient-to-r from-teal-400 via-cyan-400 to-teal-400 bg-clip-text text-transparent mb-6 border-b-2 border-teal-400/50 pb-2">Locations</h3>
                        <ul className="space-y-3">
                          <li>
                            <Link to="/contact/locations" className="block text-sm text-muted-foreground hover:text-foreground transition-colors">
                              Our locations
                            </Link>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </NavigationMenuContent>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>

          {/* Vertical animated line on the right of CTA */}
          <div className="absolute right-0 top-0 bottom-0 w-[1px] bg-gradient-to-b from-transparent via-primary to-transparent bg-[length:100%_200%] animate-border-pulse" style={{ animationDelay: '1.5s' }} />
          
          <Link 
            to={primaryCta.href}
            className="h-16 flex items-center justify-center px-8 bg-gradient-to-r from-teal-400 via-cyan-400 to-teal-400 bg-[length:200%_100%] text-gray-900 font-semibold text-sm hover:bg-[position:100%_0] transition-all duration-500 animate-scale-in shadow-lg hover:shadow-teal-400/50"
            style={{ animationDelay: '0.4s' }}
          >
            {primaryCta.label}
          </Link>
        </div>

        {/* 📱 Mobile Menu Button */}
        <button
          onClick={() => setIsMenuOpen((v) => !v)}
          className="md:hidden text-muted-foreground hover:text-foreground transition-colors"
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
          className="border-t border-border bg-background md:hidden animate-fade-in"
        >
          <div className="container flex flex-col gap-4 py-4">
            {/* Home Link */}
            {navLinks.map((link) => link.to === "/" && (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setIsMenuOpen(false)}
                className={`text-sm font-medium transition-colors ${
                  isActive(link.to) ? "text-foreground" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {link.label}
              </Link>
            ))}
            
            {/* Mobile Products Section */}
            <div className="space-y-2">
              <div className="text-sm font-medium text-foreground px-2">Products</div>
              <div className="pl-4 space-y-2">
                <Link to="/products" onClick={() => setIsMenuOpen(false)} className="block text-sm font-semibold text-foreground hover:text-foreground">
                  All Products
                </Link>
                <Link to="/products/cloud" onClick={() => setIsMenuOpen(false)} className="block text-sm text-muted-foreground hover:text-foreground">
                  Cloud & Infrastructure
                </Link>
                <Link to="/products/security" onClick={() => setIsMenuOpen(false)} className="block text-sm text-muted-foreground hover:text-foreground">
                  Security Solutions
                </Link>
                <Link to="/products/finance" onClick={() => setIsMenuOpen(false)} className="block text-sm text-muted-foreground hover:text-foreground">
                  Finance & Accounting
                </Link>
                <Link to="/products/it" onClick={() => setIsMenuOpen(false)} className="block text-sm text-muted-foreground hover:text-foreground">
                  IT & Productivity
                </Link>
                <Link to="/products/crm" onClick={() => setIsMenuOpen(false)} className="block text-sm text-muted-foreground hover:text-foreground">
                  CRM & Sales
                </Link>
                <Link to="/products/ecommerce" onClick={() => setIsMenuOpen(false)} className="block text-sm text-muted-foreground hover:text-foreground">
                  E-commerce & Marketing
                </Link>
                <Link to="/products/hr" onClick={() => setIsMenuOpen(false)} className="block text-sm text-gray-600 hover:text-gray-900">
                  HR & People
                </Link>
              </div>
            </div>

            {/* Mobile FAQ Section */}
            <div className="space-y-2">
              <div className="text-sm font-medium text-gray-900 px-2">FAQ</div>
              <div className="pl-4 space-y-2">
                <Link to="/faq/general" onClick={() => setIsMenuOpen(false)} className="block text-sm text-gray-600 hover:text-gray-900">
                  General Questions
                </Link>
                <Link to="/faq/pricing" onClick={() => setIsMenuOpen(false)} className="block text-sm text-gray-600 hover:text-gray-900">
                  Pricing & Billing
                </Link>
                <Link to="/faq/onboarding" onClick={() => setIsMenuOpen(false)} className="block text-sm text-gray-600 hover:text-gray-900">
                  Onboarding & Implementation
                </Link>
                <Link to="/faq/security" onClick={() => setIsMenuOpen(false)} className="block text-sm text-gray-600 hover:text-gray-900">
                  Security & Compliance
                </Link>
                <Link to="/faq/support" onClick={() => setIsMenuOpen(false)} className="block text-sm text-gray-600 hover:text-gray-900">
                  Support & SLA
                </Link>
                <Link to="/faq/technical" onClick={() => setIsMenuOpen(false)} className="block text-sm text-gray-600 hover:text-gray-900">
                  Technical Requirements
                </Link>
                <div className="pt-2">
                  <div className="text-xs font-semibold text-gray-900 px-2 mb-1">Product Category FAQs</div>
                  <div className="pl-4 space-y-1">
                    <Link to="/faq/products/cloud" onClick={() => setIsMenuOpen(false)} className="block text-sm text-gray-600 hover:text-gray-900">
                      Cloud & Infrastructure
                    </Link>
                    <Link to="/faq/products/security" onClick={() => setIsMenuOpen(false)} className="block text-sm text-gray-600 hover:text-gray-900">
                      Security Solutions
                    </Link>
                    <Link to="/faq/products/finance" onClick={() => setIsMenuOpen(false)} className="block text-sm text-gray-600 hover:text-gray-900">
                      Finance & Accounting
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            {/* Mobile Contact Section */}
            <div className="space-y-2">
              <div className="text-sm font-medium text-gray-900 px-2">Contact</div>
              <div className="pl-4 space-y-2">
                <Link to="/contact" onClick={() => setIsMenuOpen(false)} className="block text-sm text-gray-600 hover:text-gray-900">
                  Contact us
                </Link>
                <Link to="/contact/support" onClick={() => setIsMenuOpen(false)} className="block text-sm text-gray-600 hover:text-gray-900">
                  Support information
                </Link>
                <Link to="/contact/sales" onClick={() => setIsMenuOpen(false)} className="block text-sm text-gray-600 hover:text-gray-900">
                  Sales inquiries
                </Link>
                <Link to="/contact/partners" onClick={() => setIsMenuOpen(false)} className="block text-sm text-gray-600 hover:text-gray-900">
                  Partner inquiries
                </Link>
                <Link to="/contact/locations" onClick={() => setIsMenuOpen(false)} className="block text-sm text-gray-600 hover:text-gray-900">
                  Our locations
                </Link>
              </div>
            </div>

            <Button asChild className="w-full mt-2 bg-gray-900/75 text-white hover:bg-gray-900/90">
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
