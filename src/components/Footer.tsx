import { Link } from "react-router-dom";
import { Mail, Phone, MapPin, Linkedin, Twitter } from "lucide-react";
import { config } from "@/config";
import { useEffect, useState } from "react";
import { useSiteContent } from "@/lib/site-content";
import { isStoragePath, toPublicUrl } from "@/lib/storage";

type FooterProps = {
  companyInfo?: {
    description?: string;
  };
  quickLinks?: { label: string; href: string }[];
  legalLinks?: { label: string; href: string }[];
  contact?: {
    phone?: string;
    email?: string;
    address?: string;
  };
  social?: {
    linkedin?: string;
    twitter?: string;
  };
  text?: string;
};

export const Footer = ({
  companyInfo,
  quickLinks,
  legalLinks,
  contact,
  social,
  text,
}: FooterProps) => {
  const { data } = useSiteContent();
  const [storedLogoUrl, setStoredLogoUrl] = useState('');
  const [storedTenantName, setStoredTenantName] = useState('');

  useEffect(() => {
    try {
      setStoredLogoUrl(localStorage.getItem('logoUrl') || '');
      setStoredTenantName(localStorage.getItem('tenantName') || '');
    } catch {}
  }, []);

  // Prefer Supabase settings entry for logo
  const [logoFromEntries, setLogoFromEntries] = useState('');
  useEffect(() => {
    if (!data?.site?.id) return;
    import('@/lib/site').then(({ getEntry }) => {
      getEntry(data.site!.id, 'settings', 'default').then((entry) => {
        if (entry?.data && typeof entry.data === 'object' && 'logoUrl' in entry.data) {
          setLogoFromEntries(String((entry.data as any).logoUrl || ''));
        }
      });
    });
  }, [data?.site?.id]);

  // Get footer data from database
  const footerData = data.content.footer as any;
  
  const tenant = data.content.site.brand_name || storedTenantName || footerData?.companyName || config.tenantName;

  const normalize = (p?: string) => {
    if (!p) return p;
    const s = String(p).trim().replace(/^"|"$/g, '');
    if (isStoragePath(s)) return toPublicUrl(s) as string;
    if (s.startsWith('http')) return s;
    return s.startsWith('/') ? s : `/${s}`;
  };

  const logoCandidates = [
    data.content.site.logo_url,
    footerData?.logoUrl,
    logoFromEntries,
    storedLogoUrl,
    config.logoUrl,
  ];
  const logo = normalize(logoCandidates.find((v) => v && String(v).trim() && String(v).trim() !== '""'));
  console.log('🧪 Footer logo', { logoCandidates, logo });

  const desc =
    companyInfo?.description ??
    footerData?.description ??
    "Enterprise-grade IT and cybersecurity solutions for modern businesses.";

  const quick =
    quickLinks ??
    footerData?.quickLinks ??
    [
      { label: "Home", href: "/" },
      { label: "Services", href: "/services" },
      { label: "Contact", href: "/contact" },
    ];

  const legal =
    legalLinks ??
    footerData?.legalLinks ??
    [
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms of Service", href: "/terms" },
    ];

  const contactInfo = {
    phone: contact?.phone ?? footerData?.contactInfo?.phone ?? config.phone,
    email: contact?.email ?? footerData?.contactInfo?.email ?? config.email,
    address: contact?.address ?? footerData?.contactInfo?.address ?? config.address,
  };

  const socialLinks = {
    linkedin: social?.linkedin ?? footerData?.socialLinks?.linkedin ?? config.social.linkedin,
    twitter: social?.twitter ?? footerData?.socialLinks?.twitter ?? config.social.twitter,
  };

  const copyright =
    text ?? footerData?.copyright ?? `© ${new Date().getFullYear()} ${tenant}. All rights reserved.`;

  return (
    <footer className="relative border-t-0 bg-muted/30 before:absolute before:top-0 before:left-0 before:right-0 before:h-[1px] before:bg-gradient-to-r before:from-transparent before:via-teal-400 before:to-transparent before:bg-[length:200%_100%] before:animate-border-pulse">
      <div className="container py-12">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* Company Info */}
          <div>
            <div className="mb-4 flex items-center gap-2">
              {logo ? (
                <img
                  src={logo}
                  alt={`${tenant} logo`}
                  className="h-8 w-8"
                  loading="lazy"
                  decoding="async"
                  onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = 'none'; }}
                />
              ) : (
                <div className="h-8 w-8 rounded bg-primary" />
              )}
              <span className="text-lg font-bold">{tenant}</span>
            </div>
            <p className="text-sm text-muted-foreground">{desc}</p>
          </div>

          {/* Quick Links */}
          <div className="animate-fade-in" style={{ animationDelay: '0.1s' }}>
            <h3 className="mb-4 font-semibold">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              {quick.map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="text-muted-foreground hover:text-primary transition-all duration-200 hover:translate-x-1 inline-block"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div className="animate-fade-in" style={{ animationDelay: '0.2s' }}>
            <h3 className="mb-4 font-semibold">Legal</h3>
            <ul className="space-y-2 text-sm">
              {legal.map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="text-muted-foreground hover:text-primary transition-all duration-200 hover:translate-x-1 inline-block"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="animate-fade-in" style={{ animationDelay: '0.3s' }}>
            <h3 className="mb-4 font-semibold">Contact</h3>
            <ul className="space-y-3 text-sm">
              {contactInfo.phone && (
                <li className="flex items-start gap-2">
                  <Phone size={16} className="mt-0.5 text-primary transition-transform duration-200 group-hover:scale-110" />
                  <a
                    href={`tel:${contactInfo.phone}`}
                    className="text-muted-foreground hover:text-primary transition-colors duration-200 group"
                  >
                    {contactInfo.phone}
                  </a>
                </li>
              )}
              {contactInfo.email && (
                <li className="flex items-start gap-2">
                  <Mail size={16} className="mt-0.5 text-primary transition-transform duration-200 group-hover:scale-110" />
                  <a
                    href={`mailto:${contactInfo.email}`}
                    className="text-muted-foreground hover:text-primary transition-colors duration-200 group"
                  >
                    {contactInfo.email}
                  </a>
                </li>
              )}
              {contactInfo.address && (
                <li className="flex items-start gap-2">
                  <MapPin size={16} className="mt-0.5 text-primary" />
                  <span className="text-muted-foreground">
                    {contactInfo.address}
                  </span>
                </li>
              )}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border/40 pt-8 md:flex-row">
          <p className="text-sm text-muted-foreground">{copyright}</p>
          <div className="flex gap-4">
            {socialLinks.linkedin && (
              <a
                href={socialLinks.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground transition-all duration-300 hover:text-primary hover:scale-110 hover:-translate-y-1 inline-block"
                aria-label="LinkedIn"
              >
                <Linkedin size={20} />
              </a>
            )}
            {socialLinks.twitter && (
              <a
                href={socialLinks.twitter}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground transition-all duration-300 hover:text-primary hover:scale-110 hover:-translate-y-1 inline-block"
                aria-label="Twitter"
              >
                <Twitter size={20} />
              </a>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
};
