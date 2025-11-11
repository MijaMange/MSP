import type { VercelRequest, VercelResponse } from '@vercel/node';
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.VITE_SUPABASE_URL!;
const supabaseKey = process.env.VITE_SUPABASE_PUBLISHABLE_KEY!;
const supabase = createClient(supabaseUrl, supabaseKey);

export default async function handler(req: VercelRequest, res: VercelResponse) {
  try {
    const host = req.headers.host || 'denverinfra.com';
    const protocol = host.includes('localhost') ? 'http' : 'https';
    const baseUrl = `${protocol}://${host}`;

    // Fetch site by domain
    const { data: site } = await supabase
      .from('sites')
      .select('id')
      .eq('domain', host)
      .maybeSingle();

    if (!site) {
      // Return basic sitemap if no site found
      const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${baseUrl}/</loc>
    <priority>1.0</priority>
  </url>
</urlset>`;
      
      res.setHeader('Content-Type', 'application/xml');
      return res.status(200).send(sitemap);
    }

    // Fetch products from products table
    const { data: products } = await supabase
      .from('products')
      .select('slug')
      .eq('site_id', site.id)
      .eq('published', true);

    const productSlugs = products || [];

    // Build sitemap XML
    const urls = [
      { loc: `${baseUrl}/`, priority: '1.0' },
      { loc: `${baseUrl}/services`, priority: '0.9' },
      { loc: `${baseUrl}/products`, priority: '0.9' },
      { loc: `${baseUrl}/contact`, priority: '0.8' },
      ...productSlugs.map(p => ({
        loc: `${baseUrl}/product/${p.slug}`,
        priority: '0.7',
      })),
    ];

    const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(url => `  <url>
    <loc>${url.loc}</loc>
    <priority>${url.priority}</priority>
  </url>`).join('\n')}
</urlset>`;

    res.setHeader('Content-Type', 'application/xml');
    return res.status(200).send(sitemap);
  } catch (error) {
    console.error('Sitemap error:', error);
    res.setHeader('Content-Type', 'application/xml');
    return res.status(500).send(`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://${req.headers.host || 'denverinfra.com'}/</loc>
    <priority>1.0</priority>
  </url>
</urlset>`);
  }
}
