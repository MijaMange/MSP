// src/lib/domain.ts
/**
 * Domain resolver for single-domain production deployment.
 * Controls which domain is active and whether query-based switching is allowed.
 */

const ENABLE_SWITCHER = import.meta.env.VITE_ENABLE_SWITCHER === 'true';
const ALLOW_QUERY_DOMAIN = import.meta.env.VITE_ALLOW_QUERY_DOMAIN === 'true';
const DEFAULT_DOMAIN_DEV = import.meta.env.VITE_DEFAULT_DOMAIN_DEV || 'secure-texas.local';

/**
 * Returns the active domain for the current request.
 * In production: ALWAYS returns window.location.hostname
 * In dev/preview: Allows ?domain= override ONLY if on allowed hosts and flag is enabled
 */
export function getActiveDomain(): string {
  if (typeof window === 'undefined') {
    return DEFAULT_DOMAIN_DEV;
  }

  const hostname = window.location.hostname;

  // Check if we're on a development/preview environment
  const isDevEnvironment = 
    hostname.includes('localhost') ||
    hostname.includes('lovable.app') ||
    hostname.includes('lovable.dev') ||
    hostname.includes('vercel.app');

  // Only allow query parameter override in dev environments with flag enabled
  if (isDevEnvironment && ALLOW_QUERY_DOMAIN) {
    const params = new URLSearchParams(window.location.search);
    const queryDomain = params.get('domain');
    if (queryDomain) {
      return queryDomain;
    }
  }

  // Production: always use actual hostname
  return hostname;
}

/**
 * Returns whether dev tools should be visible.
 * Only visible in dev environments with switcher enabled.
 */
export function shouldShowDevTools(): boolean {
  if (typeof window === 'undefined') {
    return false;
  }

  if (!ENABLE_SWITCHER) {
    return false;
  }

  const hostname = window.location.hostname;
  return (
    hostname.includes('localhost') ||
    hostname.includes('lovable.app') ||
    hostname.includes('lovable.dev') ||
    hostname.includes('vercel.app')
  );
}
