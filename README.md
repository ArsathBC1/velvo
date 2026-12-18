# VELVO — Luxury Made-to-Order Sofas

A premium, animation-rich portfolio & catalogue site for the VELVO sofa brand.
**Not e-commerce** — browse collections, view the portfolio, and send enquiries for
ready or fully-custom designs. Built for direct-to-customer sales in India.

## Tech stack
- **React 18 + Vite + TypeScript**
- **Tailwind CSS** (warm-beige design system in `tailwind.config.js`)
- **Framer Motion** + **GSAP ScrollTrigger** + **Lenis** smooth scroll
- **Firebase** Auth (admin login) + Firestore (content & enquiries)
- **Cloudinary** for all images/videos (unsigned upload from admin; URLs in Firestore)
- Fully responsive, mobile-first, `prefers-reduced-motion` respected throughout

## Getting started
```bash
npm install
cp .env.example .env.local   # fill in real keys when ready
npm run dev
```
The site runs immediately on **mock content** (`src/data/mock.ts`) with Unsplash
placeholder imagery — no Firebase or Cloudinary needed to preview it.

## Build
```bash
npm run build && npm run preview
```

## Connecting the backend (when ready)
1. **Firebase** — create a project, enable Email/Password auth and Firestore. Paste the
   web config into `.env.local` (`VITE_FIREBASE_*`). Deploy `firestore.rules`.
   Add your admin UID as a doc in the `admins` collection.
2. **Cloudinary** — create an **unsigned upload preset**, set `VITE_CLOUDINARY_CLOUD_NAME`
   and `VITE_CLOUDINARY_UPLOAD_PRESET`. Uploads then go straight from the admin panel.
3. `src/data/types.ts` mirrors the Firestore schema, so swapping mock reads for live
   Firestore queries is a drop-in change per collection.

## Deploy to Vercel
The repo includes [`vercel.json`](vercel.json) with SPA rewrites (so deep links like
`/admin/products` and `/collections/l-shape/velvet-luna` don't 404 on refresh),
long-term asset caching, security headers, and `noindex` on `/admin`.

**Steps**
1. Push the repo to GitHub/GitLab/Bitbucket.
2. In Vercel → **Add New → Project** → import the repo. Framework, build command
   (`npm run build`) and output dir (`dist`) are picked up from `vercel.json` — no changes needed.
3. **Project → Settings → Environment Variables**: add the same keys as `.env.example`
   (for Production, Preview and Development):
   - `VITE_FIREBASE_API_KEY`, `VITE_FIREBASE_AUTH_DOMAIN`, `VITE_FIREBASE_PROJECT_ID`,
     `VITE_FIREBASE_STORAGE_BUCKET`, `VITE_FIREBASE_MESSAGING_SENDER_ID`, `VITE_FIREBASE_APP_ID`
   - `VITE_CLOUDINARY_CLOUD_NAME`, `VITE_CLOUDINARY_UPLOAD_PRESET`
   - `VITE_WHATSAPP_NUMBER`, `VITE_CONTACT_PHONE`, `VITE_CONTACT_EMAIL`
   - (optional) `VITE_GA_MEASUREMENT_ID`, `VITE_META_PIXEL_ID`
   > Vite inlines `VITE_*` vars at build time, so **redeploy after changing any env var**.
   > Without these the live site runs on mock content + demo admin (localStorage).
4. **Deploy.** Add your custom domain under Settings → Domains.
5. In Firebase Auth → **Settings → Authorized domains**, add your Vercel domain(s) so admin
   login works in production.

CLI alternative: `npm i -g vercel` → `vercel` (preview) → `vercel --prod`.

## Project status (phased build)
**Phase 1 — done (this delivery):**
- Full project scaffold, warm-beige design system, fonts, grain texture
- Firebase + Cloudinary wiring (env-gated, safe placeholders)
- Lenis + GSAP + Framer Motion setup, reduced-motion handling
- Preloader (sofa-outline draw), custom cursor, magnetic buttons, page-transition
  curtain, floating WhatsApp button, animated counters, before/after slider
- **Complete animated HOME page** (hero slider, brand intro, pinned horizontal
  featured collections, categories, how-it-works, craftsmanship, portfolio + counters,
  fabric library, testimonials, Instagram marquee, enquiry CTA)
- Routing + SEO (`react-helmet-async`, schema.org LocalBusiness) with placeholder
  pages for every remaining route

**Next phases (planned):** Collections + filters · Product/Design detail with fabric
switcher · Customize configurator · Portfolio masonry · Catalogue flipbook ·
About · Contact/Enquiry form (→ Firestore) · full no-code Admin panel.

## Structure
```
src/
  components/  home/ (page sections) · layout/ · ui/ (reusable primitives)
  data/        types.ts (schema) · mock.ts (placeholder content)
  hooks/       useSmoothScroll · useReducedMotion
  lib/         firebase.ts · cloudinary.ts
  pages/       Home · Placeholder
```
