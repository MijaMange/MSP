// Tenant configuration - edit this file for each MSP deployment
export const config = {
  tenantId: 'secure-texas',
  tenantName: 'Secure Texas',
  tagline: 'Enterprise-Grade IT & Cybersecurity Solutions',
  primaryColor: 'hsl(210, 100%, 45%)', // Blue - used for accents
  logoUrl: '', // No default logo - will come from API

  // Contact info
  phone: '+1 (555) 123-4567',
  email: 'contact@secure-texas.local',
  address: '123 Tech Boulevard, Suite 500, Austin, TX 78701',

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
