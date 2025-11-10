# Single-Domain Launch Readiness - Implementation Summary

## Översikt
Projektet har gjorts "single-domain safe" för produktion med komplett datadriven content från Supabase och en banner-engine.

## Genomförda ändringar

### 1. Domain-säkerhet ✅
- **src/lib/domain.ts**: `getActiveDomain()` returnerar alltid `window.location.hostname` i produktion
- **shouldShowDevTools()**: Döljer dev-verktyg baserat på env-flaggor och hostname
- **.env.production**: 
  ```
  VITE_ENABLE_SWITCHER=false
  VITE_ALLOW_QUERY_DOMAIN=false
  VITE_DEFAULT_DOMAIN_DEV=denverinfra.com
  ```

### 2. Hooks för produktdata ✅
- **src/hooks/useProducts.ts**: Hämtar produkter från `entries` (kind='product')
- **src/hooks/useProductBanners.ts**: Banner-engine med fallback till Stronglink
- **src/hooks/useUniqueCopy.ts**: Genererar unika texter per region/kategori
- **src/hooks/useBannerSettings.ts**: Hämtar banner-konfiguration från Supabase

### 3. Content Generator ✅
- **src/lib/contentGenerator.ts**: 
  - `generateUniqueCopy()`: Skapar unika headlines/beskrivningar
  - `generateProductSchema()`: JSON-LD Product schema för SEO
  - `extractRegionFromDomain()`: Mappar domän till region

### 4. Komponenter uppdaterade ✅
- **BannerCarousel.tsx**: Ny komponent som visar Stronglink först + tillåtna banners från Supabase
- **ProductPage.tsx**: Komplett produktsida med SEO, meta-tags, canonical, JSON-LD
- **Hero.tsx**: Stödjer product-banners via useProductBanners
- **ServiceCard.tsx**: Fungerar med både Product och Service
- **CTASection.tsx**: Använder product CTA-data
- **Products.tsx**: Hämtar från Supabase istället för hårdkodad data
- **Header.tsx**: Products dropdown hämtas dynamiskt från featured products

### 5. Routing ✅
- **src/App.tsx**: Lagt till `/products/:slug` route för ProductPage

### 6. SEO & Robots ✅
- **api/robots.ts**: Dynamisk robots.txt per hostname
- **api/sitemap.ts**: Dynamisk XML sitemap med produkter
- **vercel.json**: X-Robots-Tag noindex för *.vercel.app
- **ProductPage**: Helmet med meta-tags, canonical, JSON-LD

### 7. Index/Startsida ✅
- Använder BannerCarousel istället för hårdkodade partner-logotyper
- Hämtar featured products från Supabase
- Passar hero-banner till första featured produkten

## Banner-engine implementation

### Hur det fungerar:
1. **Stronglink alltid först**: Stronglink-banner visas alltid som första banner
2. **Datadriven konfiguration**: Hämtas från `entries` där:
   - `kind = 'settings'`
   - `slug = 'banners'`
   - `data = { "allow": [...], "limit": 6, "shuffle": true }`
3. **Fallback**: Om ingen konfiguration finns, används DEFAULT_SETTINGS

### Tillgängliga banners i /public:
- stronglink-banner-medium.png (alltid först)
- aws-banner-medium.png
- hubspot-banner-medium.png
- microsoft-365-banner-medium.png
- salesforce-banner-medium.png
- google-cloud-banner-medium.png
- monday-banner-medium.png
- mailchimp-banner-medium.png
- shopify-banner-medium.png
- slack-banner-medium.png
- zoho-banner-medium.png
- expensify-banner-medium.png
- dropbox-banner-medium.png
- workday-banner-medium.png
- microsoft-azure-banner-medium.png
- google-workspace-banner-medium.png
- bamboohr-banner-medium.png

### Exempel banner-settings entry för Supabase:
```json
{
  "allow": [
    "aws", "hubspot", "microsoft-365", "salesforce", "google-cloud",
    "mailchimp", "slack", "dropbox", "monday", "zoho"
  ],
  "limit": 6,
  "shuffle": true
}
```

## Produktdata-mappning från Supabase

Produkter läses från `entries` där `kind='product'` och mappas till:
- name (product_name)
- description (hero_subheadline)
- long_description (product_long_description)
- features (array)
- bullet_points (product_highlights)
- faq (product_faq - array av {question, answer})
- meta_title (product_meta_title)
- meta_description (product_meta_description)
- og_title/og_description
- cta_text/cta_url

## Acceptanskriterier - Checklista

- [x] `getActiveDomain()` returnerar hostname i prod (ingen query-param)
- [x] Dev-verktyg döljs automatiskt i produktion
- [x] Produkter hämtas från Supabase entries
- [x] Banner-carousel visar Stronglink först + tillåtna banners
- [x] ProductPage har korrekt SEO (title, meta, canonical, JSON-LD)
- [x] Header Products dropdown hämtas från Supabase
- [x] /api/sitemap och /api/robots är host-specifika
- [x] Inga hårdkodade referenser till andra MSP-domäner
- [x] Preview på *.vercel.app har X-Robots-Tag: noindex
- [x] Startsidan använder BannerCarousel

## Nästa steg (för användaren)

### 1. Lägg till banner-bilder i /public:
Ladda upp banners enligt namnkonventionen `{product-slug}-banner-medium.png`

### 2. Skapa banner-settings i Supabase:
```sql
INSERT INTO entries (site_id, kind, slug, data)
VALUES (
  '{site_id}',
  'settings',
  'banners',
  '{"allow": ["aws", "hubspot", "salesforce"], "limit": 6, "shuffle": true}'::jsonb
);
```

### 3. Lägg till produktdata:
Skapa entries med `kind='product'` enligt Excel-filen

### 4. Testa i preview:
Verifiera att allt fungerar på *.lovable.app

### 5. Deploy när redo:
Klicka **INTE** på deploy nu - detta är endast för preview

## Teknisk stack
- React + TypeScript
- Supabase för backend (entries-tabell)
- React Helmet för SEO
- Vercel för hosting
- Dynamic routing med react-router-dom

## Säkerhetsaspekter
- RLS policies måste vara konfigurerade för entries-tabellen
- Env-flaggor styr dev-tools visibility
- Robots noindex på preview-domäner
- Canonical URLs för SEO
