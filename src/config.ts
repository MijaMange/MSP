// Tenant configuration - edit this file for each MSP deployment
export const config = {
  tenantId: 'stronglink-texas',
  tenantName: 'Stronglink.ai Texas',
  tagline: 'Enterprise-Grade IT & Cybersecurity Solutions',
  primaryColor: 'hsl(210, 100%, 45%)', // Blue - used for accents
  logoUrl: '/partners/stronglink-logo.png',

  // Contact info
  phone: '+1 (555) 123-4567',
  email: 'contact@stronglink.ai',
  address: '123 Tech Boulevard, Suite 500, Austin, TX 78701',

  // Call-to-action button
  ctaText: 'Get Your Free Security Assessment',
  ctaUrl: '/contact',

  // Social links
  social: {
    linkedin: 'https://linkedin.com/company/stronglink',
    twitter: 'https://twitter.com/stronglink',
  },

  // Featured partner logos (✅ now local for reliable loading)
  partnerLogos: [
    { name: 'Microsoft', url: '/partners/microsoft.svg' },
    { name: 'Cisco', url: '/partners/cisco.svg' },
    { name: 'VMware', url: '/partners/vmware.svg' },
    { name: 'AWS', url: '/partners/aws.svg' },
  ],
} as const;
