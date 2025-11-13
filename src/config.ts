// Tenant configuration - edit this file for each MSP deployment
export const config = {
  tenantId: 'denverinfra',
  tenantName: 'Denver Infra',
  tagline: 'Enterprise Technology Solutions',
  primaryColor: 'hsl(210, 100%, 45%)', // Blue - used for accents
  logoUrl: '', // No default logo - will come from API

  // Contact info
  phone: '+1 (303) 555-0100',
  email: 'contact@denverinfra.com',
  address: '1234 Tech Center Drive, Denver, CO 80202',

  // Call-to-action button
  ctaText: 'Get Your Free Security Assessment',
  ctaUrl: '/contact',

  // Social links
  social: {
    linkedin: 'https://linkedin.com/company/secure',
    twitter: 'https://twitter.com/secure',
  },

  // Featured partner logos (✅ now local for reliable loading)
  partnerLogos: [
    { name: 'Microsoft', url: '/partners/microsoft.svg' },
    { name: 'Cisco', url: '/partners/cisco.svg' },
    { name: 'VMware', url: '/partners/vmware.svg' },
    { name: 'AWS', url: '/partners/aws.svg' },
  ],
} as const;
