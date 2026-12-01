# Thaha Enterprises — website

Next.js 15 (App Router) + Tailwind CSS v4. Fully static, with no backend: enquiries go to WhatsApp, and email is the fallback.

## Run locally
```bash
npm install
npm run dev          # http://localhost:3000
```

## Deploy (Vercel)
1. Push this folder to a Git repo and import it in Vercel. If the repo root is the parent folder, set **Root Directory** to `web`.
2. Add the env var `NEXT_PUBLIC_SITE_URL=https://your-domain` (used for canonical URLs, sitemap and structured data).
3. Add the custom domain in Vercel and point DNS at it.

## Where things live
| What | File |
|---|---|
| All page copy, SEO titles, FAQs, testimonials | `src/data/copy.ts` |
| Cobble rate card (from THAHA ENT RATES.xlsx) | `src/data/pricing.ts` |
| Phone, WhatsApp, email, nav, category → photo mapping, project gallery | `src/data/site.ts` |
| Photo registry (paths, sizes, alt text) | `src/data/images.ts` |
| Enhanced photos (WebP) | `public/images/<category>/` |
| Design tokens (colours, fonts, motion) | `src/app/globals.css` |
| Mineral accent per product family and stone swatch colours | `src/data/accents.ts` |
| Pattern Book entries (name, photo, copy) | `src/data/patterns.ts` |
| Pattern line art, strata edge, laying-setts animation | `src/components/stone-art.tsx` |

## Before launch
- Testimonials in `copy.ts` are **samples** (`sample: true`, shown with a "Sample" badge). Replace them with real client quotes, or delete the `<Testimonials />` section in `src/app/page.tsx`.
- Confirm the Kallalli Sira machine-cut, flamed and bush-hammer rates. They are identical to Multi Red in the source sheet.
- Confirm the swatch photos for Multi Red, Kallalli Sira and Magadi Red (`stoneMedia` in `site.ts`).

## Local production check alongside `npm run dev`
```bash
NEXT_DIST_DIR=.next-prod npm run build && NEXT_DIST_DIR=.next-prod npx next start -p 3100
```
