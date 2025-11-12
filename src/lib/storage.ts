// src/lib/storage.ts
export function isStoragePath(path?: string): boolean {
  if (!path) return false;
  const p = String(path).trim().replace(/^"|"$/g, "");
  // Heuristics: contains known public bucket prefix like brand-assets/
  return p.startsWith('brand-assets/') || p.startsWith('/brand-assets/');
}

export function toPublicUrl(path?: string): string | undefined {
  if (!path) return undefined;
  let p = String(path).trim().replace(/^"|"$/g, "");
  if (!p) return undefined;
  if (p.startsWith('http')) return p;
  // Remove any leading slash for storage mapping
  p = p.replace(/^\/+/, '');
  const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string | undefined;
  if (!supabaseUrl) {
    // Fallback to app-relative path if env missing
    return `/${p}`;
  }
  return `${supabaseUrl}/storage/v1/object/public/${p}`;
}
