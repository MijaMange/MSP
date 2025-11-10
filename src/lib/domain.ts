// src/lib/domain.ts
/**
 * Domain resolver for single-domain production deployment.
 * In preview: auto-maps to Denver Infra (site_id: 369ea937-2da2-4735-b32c-a09bd514a6da)
 * In production: uses actual hostname
 */

const ENABLE_SWITCHER = import.meta.env.VITE_ENABLE_SWITCHER === 'true';
const ALLOW_QUERY_DOMAIN = import.meta.env.VITE_ALLOW_QUERY_DOMAIN === 'true';

// Denver Infra site_id for preview environments
export const DENVER_INFRA_SITE_ID = '369ea937-2da2-4735-b32c-a09bd514a6da';

/**
 * Check if we're on a preview/dev environment
 */
export function isPreviewEnvironment(): boolean {
  if (typeof window === 'undefined') return true; // SSR default to preview
  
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
 * In production: ALWAYS returns window.location.hostname
 * In preview: Allows ?domain= override OR returns null (to use site_id directly)
 */
export function getActiveDomain(): string | null {
  if (typeof window === 'undefined') {
    return null;
  }

  const hostname = window.location.hostname;
  const isPreview = isPreviewEnvironment();

  // In preview: allow ?domain= override if flag is enabled
  if (isPreview && ALLOW_QUERY_DOMAIN) {
    const params = new URLSearchParams(window.location.search);
    const queryDomain = params.get('domain');
    if (queryDomain) {
      return queryDomain;
    }
  }

  // In preview without ?domain=: return null (use site_id directly)
  if (isPreview) {
    return null;
  }

  // Production: always use actual hostname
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

  return isPreviewEnvironment();
}
