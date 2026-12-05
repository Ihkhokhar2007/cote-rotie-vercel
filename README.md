# Côte Rôtie — Vercel Website (Demo for Pitch)

Proper multi-page Next.js website for **Côte Rôtie, Clifton Karachi** — built to host on **Vercel**.
Scope: Website + Call/WhatsApp only. No booking system. No Foodpanda claim.

## Routes (real pages, no hash navigation)

| Route | Page |
|---|---|
| `/` | Home — hero, story, signatures, seasonal menus & screenings, reservation CTA |
| `/menu` | Menu with search + category filters (data in `lib/menu.ts`) |
| `/gallery` | Grouped photo grid + lightbox (Côte Rôtie's own Google listing photos) |
| `/reviews` | Real 4.3 rating, 2,316 reviews, breakdown, what guests mention |
| `/visit` | Address, hours, directions, Call / WhatsApp |

## How to update content (WordPress-like)

- **Menu dishes & prices:** edit `lib/menu.ts` — one file updates the whole site.
- **Phone, hours, address, social + Google links:** edit `lib/site.ts`.
- **Photos:** self-hosted JPGs in `public/images/` — replace the files with the restaurant's own photos (same filenames) after they agree.

> Menu prices are transcribed from Côte Rôtie's printed menu (Lunch menu dated 29th December 2025 + Beverages page) photographed on their Google listing. Still confirm with the restaurant before paid go-live, as menus change.
> WhatsApp availability on +92 316 2882880 is **unverified** — the restaurant takes reservations by phone (per their Instagram bio), so Call is the primary CTA. Confirm WhatsApp at pitch time.
> Gallery photos are Côte Rôtie's own photos from its Google Business Profile / Maps listing (terrace, interior, food, brunch, printed menu). Swap in higher-resolution originals from the restaurant after they agree.

## v5 (2026-12-05) — Faizan's direct guide

- **Real photos only:** all 20 site photos are Côte Rôtie's own Google listing photos, self-hosted JPG in `public/images/` (terrace-day/night, interior-bicycle/counter, banquet, brick-lantern, steak-plate, shrimp-pasta, pizza, fish-chips, tacos, french-burger, grilled-rice, salad, french-toast, brunch-coffee, napkin, menu-page). Old stock images deleted. No AVIF (`unoptimized: true`), right-click opens the .jpg.
- **Real menu + prices:** `lib/menu.ts` transcribed from the restaurant's printed menu photos (Lunch 29 Dec 2025 + Beverages). Categories: Starters, Salads, Sandwiches, Tartines, Mains, Pasta, Sides, Beverages, Coffee & Tea, Juices & Shakes, Breads. Menu note now quotes their printed footer (prices exclusive of SST, 10% service charge on groups of 4+).
- **Brand fonts:** Playfair Display headings + **Montserrat** body/nav/kickers (spaced uppercase like the logo text), self-hosted in `app/fonts/`. Swap fonts by replacing files + the two `localFont` blocks in `app/layout.tsx`; CSS only uses `--font-display` / `--font-body`. (Faizan may name 2–3 preferred fonts later.)
- **Theme from logo artwork:** white, logo red `#c1272d`, charcoal/black, grey. Header white + red `logo.png`; footer black/charcoal with logo on a white card (cleanly visible).
- **Email icon only:** no email address text anywhere visible. Footer left = contact icons (Call, Email, Map), footer right (Contact column) = social icons (Instagram, Facebook, WhatsApp). Email stays in schema JSON-LD only.
- **Sections 5–8 per page:** Home has 8 (Hero, Who We Are, Signatures, Weekend Brunch, Seasonal & Screenings, Gallery preview, Reviews summary, Visit/Reserve). Menu 5, Gallery grouped (Terrace/Interior/Food/Brunch & Details), Reviews 5, Visit 5+.
- **No demo/sample/indicative/illustrative text** anywhere on the visible site.
- **Re-upload v5:** upload ALL contents of `cote-rotie-vercel-FLAT-v5-2026-12-05.zip` to repo **Ihkhokhar2007/cote-rotie-vercel** replacing files (delete old stock images in `public/images/` in the repo — hero.jpg, terrace.jpg, evening.jpg, steak-frites.jpg, prawn-linguine.jpg, brunch.jpg, dessert.jpg — and `app/fonts/inter-var.woff2`). Vercel auto-deploys. Hard-refresh for new favicon/images.

## v4 redesign (2026-12-05) — after Faizan rejected v3 as AI-generic

- **Editorial redesign matched to their branding:** white/cream background, deep logo red `#c1272d`, charcoal text, thin gold rules, uppercase letterspaced kickers (like the spaced "CÔTE RÔTIE" in their logo), serif headings, generous whitespace, menu-style dotted price leaders. No card-grid/gradient AI look.
- **Images self-hosted:** all photos are JPG files in `public/images/` (hero, terrace, steak-frites, prawn-linguine, french-burger, evening, pizza, brunch, dessert). `next.config.ts` serves them unoptimized — no format transcoding, right-click "Open image" opens the `.jpg` directly. Note: the old remote terrace photo URL had started returning 404; it was replaced with a verified garden-terrace photo.
- **Logo simplified to `public/logo.png`:** the real CR monogram on white; header background is white so it blends cleanly. Footer shows it on a white card with the letterspaced name.
- **Favicon redone clean:** CR mark centered on a solid white square with generous padding — `public/favicon.ico` (16/32/48/64), `public/icon-192.png`, `public/icon-512.png`, `public/apple-touch-icon.png`, `app/icon.png`, `app/apple-icon.png`.
- **No hover lift animations:** every `translateY` hover effect removed from buttons, cards, icons, and back-to-top. Hover = color change only.
- **Social icons rebuilt:** consistent 24px stroke icons (Instagram, Facebook, WhatsApp, Phone, MapPin) in top bar, footer, and Visit profile cards.
- **Footer rebuilt:** Explore / Contact / Opening Hours columns + social icon row, correct links, no raw URLs as link text.
- **Reviews fixed:** carousel/testimonials removed. Real rating 4.3, 2,316 reviews, verified breakdown (5★ 1,311 / 4★ 599 / 3★ 224 / 2★ 75 / 1★ 107), "What guests mention" themes in our own words, CTAs to the Google profile. No fake names or quotes.
- **Call is the primary CTA everywhere** (their bio says "Call 03162882880" for reservations): header, hero, sticky bar, reservation helper, menu/reviews/visit CTAs. WhatsApp is secondary.
- **Exact Google links (provided by Faizan):** Maps `https://maps.app.goo.gl/rjENZim2C9j1Zfp6A`, Google Business Profile `https://share.google/KQYKjp1yQm1ntiz4M` — used in `lib/site.ts` (`mapsUrl`, `googleProfile`), footer, Visit, Reviews, and schema (`sameAs` + `hasMap`). No search-query Maps links anywhere.
- **Schema updated:** logo `/logo.png`, verified geo coordinates (24.8333201, 67.0362212), `sameAs` includes Instagram, Facebook, Maps, and Google profile.
- **New home section:** "Seasonal menus & live screenings" — based on the restaurant's own Instagram posts (seasonal/festive menus, match screenings). No invented dates or prices.
- **Re-upload v4:** extract `cote-rotie-vercel-FLAT-v4-2026-12-05.zip`, upload ALL contents to GitHub repo **Ihkhokhar2007/cote-rotie-vercel** replacing existing files (delete old `public/logo-mark.png`, `public/logo-full.png`, `public/logo-full.jpg`, and `components/ReviewsCarousel.tsx` in the repo if present), Vercel auto-deploys. **Hard-refresh** (Ctrl+Shift+R / clear site data on phone) to see the new favicon and images.

## v2/v3 history (2026-12-05)

- v2: page transitions, loading skeletons, active nav, scroll reveal, reservation helper, menu search, self-hosted fonts (Playfair + Inter via `next/font/local`), SEO + Restaurant JSON-LD schema, sitemap/robots/manifest.
- v3: real logo from Instagram replaced the generated logo; brand red matched to logo.

## Re-upload (Faizan — you upload, Vercel auto-deploys)

1. Download the latest FLAT zip and extract it. `package.json` must be at the top level (flat — do NOT upload a nested folder or the zip itself).
2. Open your GitHub repo **Ihkhokhar2007/cote-rotie-vercel** → **Add file → Upload files** → drag ALL extracted files/folders (`app`, `components`, `lib`, `public`, `package.json`, etc.) → **Commit changes**. Existing files are replaced.
3. Vercel auto-deploys on push. Wait for the deployment to finish, then open your live URL on your phone.
4. **Set the site URL:** Vercel → Project → Settings → Environment Variables → add `NEXT_PUBLIC_SITE_URL` = your live URL (e.g. `https://cote-rotie-vercel.vercel.app`, no trailing slash) → Redeploy. This fixes canonical/OG/sitemap URLs. Update it again if you add a custom domain.
5. Phone-test: `/`, `/menu`, `/gallery`, `/reviews`, `/visit` + Call + WhatsApp buttons + favicon in browser tab + right-click an image (must open the .jpg).

## Run locally (optional)

```bash
npm install
npm run dev
# open http://localhost:3000
```

## Deploy to Vercel — Method A: GitHub + Vercel (recommended)

1. Create a free account at [github.com](https://github.com) and [vercel.com](https://vercel.com) (sign up with GitHub).
2. Push this folder to a new GitHub repository:
   ```bash
   git init
   git add .
   git commit -m "Cote Rotie website"
   git branch -M main
   git remote add origin https://github.com/YOUR-USERNAME/cote-rotie-vercel.git
   git push -u origin main
   ```
3. In Vercel: **Add New → Project → Import** your `cote-rotie-vercel` repository.
4. Framework preset: **Next.js** (auto-detected). No environment variables needed. Click **Deploy**.
5. Vercel gives you a live link like `cote-rotie-vercel.vercel.app` — this is your pitch link.

Every future `git push` auto-deploys the update.

## Deploy to Vercel — Method B: Vercel CLI

```bash
npm install -g vercel
vercel login
vercel --prod
```

Follow the prompts (link to a new project, accept defaults). No env vars needed.

## Custom domain later (paid client)

1. Buy the domain (e.g. from Hostinger or any registrar).
2. Vercel project → **Settings → Domains → Add** your domain.
3. Add the DNS records Vercel shows at your registrar. Done — HTTPS is automatic.

## Packages reminder (for Faizan)

- **Package A — Vercel PKR 25,000:** this custom site, updates through you.
- **Package B — WordPress PKR 40,000:** only if client insists on self-editing (rebuild in WordPress, Hostinger separate).
- Pitch price: quote PKR 35,000, close at PKR 25,000, floor PKR 20,000. 50% advance before paid build.

## Tech

Next.js App Router + TypeScript + clean CSS (`app/globals.css`). No database, no paid services required. One optional env var: `NEXT_PUBLIC_SITE_URL` (see re-upload steps above).
