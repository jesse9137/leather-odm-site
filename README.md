# ATELIER VÉRA — Leather Bag ODM Static Website (Astro + Cloudflare Pages)

A minimalist European-American luxury ("Quiet Luxury") B2B leather handbag ODM & Private Label static website built with **Astro 5**, **Tailwind CSS v4**, native **i18n (EN / DE / FR)**, and technical SEO best practices.

## Key Features
- **Pure Static HTML (`output: 'static'`)**: Zero runtime overhead, instant global TTFB on Cloudflare Pages CDN.
- **Native Multi-Language SEO (`en`, `de`, `fr`)**:
  - Clean localized URLs: `/` (English default), `/de/...` (German), `/fr/...` (French).
  - Automatic `canonical`, `hreflang` (`en-US`, `de-DE`, `fr-FR`, `x-default`), Open Graph, `sitemap-index.xml`, and JSON-LD (`Organization`, `WebSite`, `Product`, `FAQPage`).
- **Image Optimization**: Uses `astro:assets` (`<Image />`) to automatically compress & serve responsive WebP assets.
- **Zero-Backend Inquiry Ready**: Supports **Web3Forms** (free), **Cloudflare Pages Functions + Resend** (`functions/api/inquiry.ts`), or automatic `mailto:` fallback, plus a floating **WhatsApp** quick-inquiry button.

## Local Development (Requires Node.js >= 20)
If you use `nvm`:
```bash
nvm use 22
npm install
npm run dev
```

Build static production output (`dist/`):
```bash
npm run build
npm run preview
```

## Quick Customization Guide
1. **Brand & Contact Details**: Edit `src/data/site.ts` (brand name, email, WhatsApp number, domain, certifications, MOQ metrics).
2. **Production Domain**: Update `site` in `astro.config.mjs` and `Sitemap` URL in `public/robots.txt`.
3. **Products & Images**: Edit `src/data/products.ts` and replace/add images in `src/assets/images/`.
4. **Add Another Language (e.g. Spanish `es`)**:
   - Add `'es'` to `locales` in `astro.config.mjs` and `LOCALES` in `src/i18n/config.ts`.
   - Add `es` translations in `src/i18n/translations.ts` and product copy in `src/data/products.ts`.

## Free Deployment on Cloudflare Pages
1. Push this directory to a GitHub / GitLab repository.
2. Log in to **Cloudflare Dashboard → Workers & Pages → Create → Pages → Connect to Git**.
3. Configure build settings:
   - **Framework preset**: `Astro`
   - **Build command**: `npm run build`
   - **Build output directory**: `dist`
   - **Environment variable**: `NODE_VERSION = 22` (also auto-detected via `.nvmrc`)
4. Click **Save and Deploy** — you get free global CDN, free SSL, and unlimited bandwidth.
5. *(Optional)* Enable direct form emails via Cloudflare Pages Function (`functions/api/inquiry.ts`):
   - Add `RESEND_API_KEY` and `INQUIRY_TO_EMAIL` in **Cloudflare Pages → Settings → Environment Variables**, OR paste a free `web3FormsAccessKey` in `src/data/site.ts`.
