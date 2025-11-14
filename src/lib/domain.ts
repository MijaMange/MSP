// src/lib/domain.ts
/**
 * Domain resolver respecting actual Supabase schema.
 * Preview: allows ?domain= override, defaults to denverinfra.com
 * Production: uses actual hostname
 */

const ENABLE_SWITCHER = import.meta.env.VITE_ENABLE_SWITCHER === 'true';
const ALLOW_QUERY_DOMAIN = import.meta.env.VITE_ALLOW_QUERY_DOMAIN !== 'false';
const FALLBACK_DOMAIN = (import.meta.env.VITE_DEFAULT_DOMAIN_DEV as string) || 'denverinfra.com';

/**
 * Check if we're on a preview/dev environment
 */
function isPreviewHost(): boolean {
  if (typeof window === 'undefined') return false;
  
  const hostname = window.location.hostname;
  return (
    hostname.includes('localhost') ||
    hostname.includes('lovable.app') ||
    hostname.includes('lovable.dev') ||
    hostname.includes('lovableproject.com') ||
    hostname.includes('vercel.app') ||
    hostname.includes('127.0.0.1')
  );
}

/**
 * Returns the active domain for the current request.
 * Preview: allows ?domain= override, defaults to denverinfra.com
 * Production: always uses window.location.hostname
 */
export function getActiveDomain(): string {
  if (typeof window === 'undefined') {
    return FALLBACK_DOMAIN;
  }

  const hostname = window.location.hostname;
  const isPreview = isPreviewHost();

  // In preview environments (lovable*, vercel, localhost), prefer explicit domain hints
  if (isPreview) {
    // 1) URL override when allowed
    if (ALLOW_QUERY_DOMAIN) {
      const params = new URLSearchParams(window.location.search);
      const queryDomain = params.get('domain');
      if (queryDomain && queryDomain.trim()) {
        return queryDomain.trim();
      }
    }
    // 2) Persisted selection
    try {
      const persisted = localStorage.getItem('selectedDomain');
      if (persisted && persisted.trim()) return persisted.trim();
    } catch {}
    // 3) Fallback to configured default
    return FALLBACK_DOMAIN;
  }

  // Production custom domains
  return hostname;
}

/**
 * Returns whether dev tools should be visible.
 * Only visible in preview environments with switcher enabled.
 */
export function shouldShowDevTools(): boolean {
  if (!ENABLE_SWITCHER) {
    return false;
  }

  return isPreviewHost();
}
