import type { VercelRequest, VercelResponse } from '@vercel/node';

export default function handler(req: VercelRequest, res: VercelResponse) {
  const host = req.headers.host || 'denverinfra.com';
  const protocol = host.includes('localhost') ? 'http' : 'https';
  
  const robotsTxt = `User-agent: *
Allow: /

Sitemap: ${protocol}://${host}/api/sitemap
Host: ${protocol}://${host}
`;

  res.setHeader('Content-Type', 'text/plain');
  res.status(200).send(robotsTxt);
}
