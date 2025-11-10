# Production Checklist för Single-Domain Launch

## ✅ Genomförda åtgärder

### 1. Single-Domain Hardening
- [x] `src/lib/domain.ts` implementerad med env-flaggor
  - `VITE_ENABLE_SWITCHER` kontrollerar dev-verktyg
  - `VITE_ALLOW_QUERY_DOMAIN` kontrollerar ?domain= query parameter
  - Production: både satta till `false`
  - Development: både satta till `true`
- [x] Dev-verktyg (AdminSitePicker, FloatingTools, TestBadge) styrs via `shouldShowDevTools()`
- [x] Site-data laddas endast från `window.location.hostname` + `is_active=true`

### 2. Environment Configuration
- [x] `.env` uppdaterad för development:
  ```
  VITE_ENABLE_SWITCHER=true
  VITE_ALLOW_QUERY_DOMAIN=true
  VITE_DEFAULT_DOMAIN_DEV=denverinfra.com
  ```
- [x] `.env.production` uppdaterad för production:
  ```
  VITE_ENABLE_SWITCHER=false
  VITE_ALLOW_QUERY_DOMAIN=false
  ```

### 3. Bannerkarusell från Supabase
- [x] Ny hook: `src/hooks/usePromoSlides.ts`
  - Hämtar från `entries` där `slug LIKE 'home-%'`
  - Stödjer ordering via `data.order`
  - Genererar varierade CTA-labels för att undvika duplikat
  - Fallback till Stronglink-banner om inga slides finns
- [x] `src/components/BannerCarousel.tsx` uppdaterad
  - Använder `usePromoSlides` istället för `useBannerSettings`
  - Renderar headline, subline, CTA från Supabase data
  - Stödjer custom image, alt-text per slide

### 4. SEO Endpoints
- [x] `api/robots.ts` - domänspecifik robots.txt
  - Läser `req.headers.host`
  - Pekar på `/api/sitemap` för sitemap
- [x] `api/sitemap.ts` - domänspecifik sitemap
  - Hämtar active site via hostname
  - Listar endast URLs för aktuell site (/, /products/{slug})
- [x] `vercel.json` konfigurerad:
  - X-Robots-Tag: noindex för *.vercel.app
  - Rewrites för /robots.txt → /api/robots
  - Rewrites för /sitemap.xml → /api/sitemap

### 5. Produktsida SEO
- [x] `src/pages/ProductPage.tsx` implementerad med:
  - Dynamic meta-tags från `products` table
  - Canonical URL: `https://{site.domain}/products/{slug}`
  - Open Graph tags (og:title, og:description, og:url, og:type)
  - Twitter Card meta tags
  - JSON-LD Product schema med brand och aggregateRating

### 6. Content Management
- [x] Produkter hämtas från `entries` där `kind='product'`
- [x] Hero-content kan hämtas från `entries` där `kind='hero'`
- [x] CTA-sections kan hämtas från `entries` där `kind='cta'`
- [x] Header Products dropdown fylls dynamiskt från featured products
- [x] CornerDock ersätter FloatingTools för dev-verktyg

## 📋 Databas Schema Requirements

### Promo Slides (entries med slug 'home-*')
För bannerkarusellen behövs entries med följande struktur:

```sql
-- Exempel: slug='home-stronglink', site_id={your-site-id}
-- data (JSONB):
{
  "image": "/stronglink-banner-medium.png",
  "alt": "Stronglink AI email security",
  "headline": "Protect Your Business Emails with Stronglink",
  "subline": "99.9% phishing detection for SMBs",
  "cta": {
    "href": "/products/stronglink",
    "label": "See Our Products"
  },
  "order": 1
}
```

**OBS:** Systemet söker efter entries där `slug LIKE 'home-%'` (utan att filtrera på `kind` eftersom 'promo' inte finns i entry_kind enum ännu).

### Products (kind='product')
```sql
{
  "name": "Product Name",
  "slug": "product-slug",
  "description": "Short description",
  "long_description": "<p>HTML content</p>",
  "category": "Category Name",
  "features": ["Feature 1", "Feature 2"],
  "faq": [
    {
      "question": "Question?",
      "answer": "Answer text"
    }
  ],
  "meta_title": "SEO Title",
  "meta_description": "SEO Description",
  "og_title": "OG Title",
  "og_description": "OG Description",
  "canonical_url": "https://domain.com/products/slug",
  "cta_text": "Get Started",
  "cta_url": "/contact"
}
```

## 🚀 Pre-Launch Verification

### Local/Preview Testing
- [ ] Verifiera att site-switcher INTE syns i preview utan dev-verktyg
- [ ] Testa att `?domain=` ignoreras i production build
- [ ] Kontrollera att bannerkarusell visar Stronglink + andra partners från entries
- [ ] Verifiera produktsidor renderar korrekt SEO/meta
- [ ] Testa `/api/robots` returnerar korrekt robots.txt
- [ ] Testa `/api/sitemap` returnerar domänspecifik sitemap
- [ ] Kontrollera att X-Robots-Tag: noindex sätts för *.vercel.app

### Production Deployment
- [ ] Säkerställ att `.env.production` används i build
- [ ] Verifiera att inga dev-verktyg visas
- [ ] Testa att site-data endast laddas från aktuell hostname
- [ ] Kontrollera att alla SEO-meta är korrekta
- [ ] Verifiera Google Search Console kan läsa sitemap
- [ ] Testa att robots.txt är korrekt för varje domän

## 🗂️ SQL Script för att populera promo slides

```sql
-- Lägg till promo slides för en site
-- Ersätt {SITE_ID} med din faktiska site_id

-- Stronglink (alltid först)
INSERT INTO entries (site_id, slug, kind, data)
VALUES (
  '{SITE_ID}',
  'home-stronglink',
  'settings', -- Använd 'settings' tills 'promo' läggs till i enum
  '{
    "image": "/stronglink-banner-medium.png",
    "alt": "Stronglink AI email security for your business",
    "headline": "Protect Your Business Emails with Stronglink",
    "subline": "99.9% phishing detection for SMBs",
    "cta": {
      "href": "/products/stronglink",
      "label": "See Our Products"
    },
    "order": 1
  }'::jsonb
);

-- AWS
INSERT INTO entries (site_id, slug, kind, data)
VALUES (
  '{SITE_ID}',
  'home-aws',
  'settings',
  '{
    "image": "/aws-banner-medium.png",
    "alt": "AWS cloud infrastructure",
    "headline": "Scalable Cloud Infrastructure with AWS",
    "subline": "Enterprise-grade cloud solutions",
    "cta": {
      "href": "/products/aws",
      "label": "Learn More"
    },
    "order": 2
  }'::jsonb
);

-- Add more promo slides as needed...
```

## 📝 Notes

**VIKTIGT**: Ingen publicering ska ske automatiskt. Detta är endast kodändringar för preview/test.

När du är redo att deploya till produktion:
1. Verifiera att alla entries finns i Supabase för target site
2. Sätt rätt env-variabler i Vercel
3. Testa i preview-environment först
4. Deploy till produktion via Lovable Publish-knappen

## 🔧 Future Improvements
- [ ] Lägg till 'promo' i `entry_kind` enum i Supabase
- [ ] Skapa migrations för att migrera befintliga banner settings
- [ ] Lägg till admin UI för att hantera promo slides

