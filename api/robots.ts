import type { VercelRequest, VercelResponse } from '@vercel/node';

export const config = { runtime: 'nodejs20.x' };

export default function handler(req: VercelRequest, res: VercelResponse) {
  const host = req.headers.host || 'denverinfra.com';
  const protocol = host.includes('localhost') ? 'http' : 'https';
  
  // Check if preview/dev environment
  const isPreview = host.includes('localhost') || 
                    host.includes('lovable.app') || 
                    host.includes('lovable.dev') ||
                    host.includes('lovableproject.com') ||
                    host.includes('vercel.app');
  
  if (isPreview) {
    // Preview: noindex
    res.setHeader('X-Robots-Tag', 'noindex');
  }
  
  const robotsTxt = `User-agent: *
Allow: /

Sitemap: ${protocol}://${host}/api/sitemap
Host: ${protocol}://${host}
`;

  res.setHeader('Content-Type', 'text/plain');
  res.status(200).send(robotsTxt);
}
