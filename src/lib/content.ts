// src/lib/content.ts
export type LoadedSite = {
  site: { id: string; domain: string };
  content: any; // header, footer, hero, settings, theme, ...
};

const API_BASE = 'https://express-js-on-vercel-lovat-nine.vercel.app';

export async function loadContent(domain: string): Promise<LoadedSite> {
  const url = `${API_BASE}/api/content?domain=${encodeURIComponent(domain)}`;
  const res = await fetch(url, { cache: 'no-store' });
  if (!res.ok) throw new Error('Failed to load content');
  return res.json();
}
