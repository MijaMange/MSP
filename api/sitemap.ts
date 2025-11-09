import type { VercelRequest, VercelResponse } from '@vercel/node';
import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = process.env.VITE_SUPABASE_URL || '';
const SUPABASE_KEY = process.env.VITE_SUPABASE_PUBLISHABLE_KEY || '';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  try {
    const host = req.headers.host || 'denverinfra.com';
    const protocol = host.includes('localhost') ? 'http' : 'https';
    const baseUrl = `${protocol}://${host}`;

    // Initialize Supabase client
    const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);

    // Fetch active site for this domain
    const { data: site } = await supabase
      .from('sites')
      .select('id, domain')
      .eq('domain', host)
      .eq('is_active', true)
      .single();

    if (!site) {
      // No active site found for this domain
      res.setHeader('Content-Type', 'application/xml');
      res.status(200).send(`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${baseUrl}/</loc>
    <changefreq>daily</changefreq>
    <priority>1.0</priority>
  </url>
</urlset>`);
      return;
    }

    // Fetch published products for this site
    const { data: products } = await supabase
      .from('products')
      .select('slug, updated_at')
      .eq('site_id', site.id)
      .eq('published', true)
      .order('slug');

    // Build sitemap XML
    const urls = [
      {
        loc: baseUrl + '/',
        changefreq: 'daily',
        priority: '1.0',
      },
      {
        loc: baseUrl + '/services',
        changefreq: 'weekly',
        priority: '0.8',
      },
      {
        loc: baseUrl + '/products',
        changefreq: 'daily',
        priority: '0.9',
      },
      {
        loc: baseUrl + '/contact',
        changefreq: 'monthly',
        priority: '0.7',
      },
    ];

    // Add product pages
    if (products && products.length > 0) {
      products.forEach((product: any) => {
        urls.push({
          loc: `${baseUrl}/products/${product.slug}`,
          changefreq: 'weekly',
          priority: '0.8',
        });
      });
    }

    const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (url) => `  <url>
    <loc>${url.loc}</loc>
    <changefreq>${url.changefreq}</changefreq>
    <priority>${url.priority}</priority>
  </url>`
  )
  .join('\n')}
</urlset>`;

    res.setHeader('Content-Type', 'application/xml');
    res.status(200).send(sitemap);
  } catch (error) {
    console.error('Sitemap generation error:', error);
    res.status(500).json({ error: 'Failed to generate sitemap' });
  }
}
