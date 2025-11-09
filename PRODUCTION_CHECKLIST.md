# Production Deployment Checklist

This checklist ensures the application is ready for single-domain production deployment.

## ✅ Environment Configuration
- [ ] `.env.production` created with production flags
  - [ ] `VITE_ENABLE_SWITCHER=false`
  - [ ] `VITE_ALLOW_QUERY_DOMAIN=false`
  - [ ] `VITE_DEFAULT_DOMAIN_DEV` set to production domain
- [ ] Supabase credentials verified in production environment

## ✅ Domain Resolution
- [ ] `src/lib/domain.ts` created
  - [ ] `getActiveDomain()` returns `window.location.hostname` in production
  - [ ] Query parameter `?domain=` disabled in production
  - [ ] Only allows dev tools on localhost/lovable/vercel hosts

## ✅ Content Loading
- [ ] `src/lib/site-content.tsx` updated to use `getActiveDomain()`
- [ ] No fallback to other domains on 404
- [ ] Error handling shows appropriate message for inactive sites

## ✅ Dev Tools Hidden
- [ ] `AdminSitePicker` respects `shouldShowDevTools()`
- [ ] `CornerDock` conditionally renders dev components
- [ ] `FloatingTools` conditionally renders dev components
- [ ] No "Switch site" UI visible in production

## ✅ SEO Configuration
- [ ] `vercel.json` created with security headers
- [ ] Preview deployments (`*.vercel.app`) have `X-Robots-Tag: noindex`
- [ ] `/api/robots.ts` endpoint created
  - [ ] Returns domain-specific robots.txt
  - [ ] Points to correct sitemap URL
- [ ] `/api/sitemap.ts` endpoint created
  - [ ] Fetches site by hostname
  - [ ] Only includes published products
  - [ ] Generates valid XML sitemap
- [ ] Static `public/robots.txt` removed (if exists)

## ✅ Product Pages
- [ ] Canonical URLs use site domain (no query params)
- [ ] Meta titles/descriptions from product data
- [ ] JSON-LD schema added for products
- [ ] Internal links use relative paths

## ✅ Database & RLS
- [ ] RLS policies verified:
  - [ ] `sites`: `is_active = true`
  - [ ] `products`: `published = true`
- [ ] No destructive database changes made
- [ ] All queries filter by active domain

## ✅ Code Cleanup
- [ ] No references to other domains in code
- [ ] No "Switch site" text in UI
- [ ] No `?domain=` parameters in links
- [ ] No hardcoded domain lists visible to end users

## ✅ Testing on Production Domain
When deployed to YOUR-PROD-DOMAIN.COM:
- [ ] No dev tools/switcher visible
- [ ] `getActiveDomain()` returns correct hostname
- [ ] Data loads only for this domain and `is_active=true`
- [ ] `https://YOUR-PROD-DOMAIN.COM/api/sitemap` returns correct URLs
- [ ] `https://YOUR-PROD-DOMAIN.COM/robots.txt` points to sitemap
- [ ] No hardcoded references to other domains in HTML source

## ✅ Testing on Preview (*.vercel.app)
- [ ] `X-Robots-Tag: noindex` header present
- [ ] Dev tools still work (if flags enabled)
- [ ] No production data leakage

## 🚀 Deployment Notes
- **DO NOT** deploy yet - create PR for review
- **DO NOT** change Vercel project settings manually
- Review all changes in PR before merging to production
- Test on staging environment first if available

## 📝 Additional Notes
- Multi-tenant architecture preserved for future expansion
- Single domain enforced via environment variables
- Easy to re-enable multi-tenant by flipping flags
- SEO fully optimized for single domain deployment
