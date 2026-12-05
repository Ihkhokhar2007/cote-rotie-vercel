# Côte Rôtie — Vercel Website (Demo for Pitch)

Proper multi-page Next.js website for **Côte Rôtie, Clifton Karachi** — built to host on **Vercel**.
Scope: Website + WhatsApp/Call buttons only. No booking system. No Foodpanda claim.

## Routes (real pages, no hash navigation)

| Route | Page |
|---|---|
| `/` | Home — hero, story, signature dishes, reservation CTA |
| `/menu` | Menu with category filters (data in `lib/menu.ts`) |
| `/gallery` | Photo grid + lightbox (illustrative sample imagery) |
| `/reviews` | 4.3 rating, 2,316 reviews, summarized guest themes |
| `/visit` | Address, hours, directions, Call / WhatsApp |

## How to update content (WordPress-like)

- **Menu dishes & prices:** edit `lib/menu.ts` — one file updates the whole site.
- **Phone, hours, address, social links:** edit `lib/site.ts`.
- **Photos:** replace URLs in `lib/site.ts` (`galleryImages`, `heroImage`) with the restaurant's own photos after they agree.

> Prices in this demo are **indicative** (third-party listing). Confirm final prices with the restaurant before going live.
> WhatsApp availability on +92 316 2882880 is **unverified** — confirm the number has WhatsApp at pitch time.
> Gallery photos are **illustrative sample imagery** — replace with real Côte Rôtie photos on the live site.


## v2 updates (2026-12-05) — after live-site feedback

- **Logo + favicon (v3, real logo):** Restaurant's real logo from Instagram — `public/logo-mark.png` (CR monogram, header), `public/logo-full.png` (full logo, footer card), `public/logo-full.jpg` (original source), `public/favicon.ico`, `app/icon.png`, `app/apple-icon.png`, `public/apple-touch-icon.png`, `public/icon-192.png`, `public/icon-512.png`, `public/og-image.jpg` (1200×630, real logo + hero photo).
- **Proper website feel:** page transitions (`app/template.tsx`), loading skeletons on every route, active nav highlighting, header shadow on scroll, scroll-reveal animations (respects reduced-motion), back-to-top button.
- **Reservation helper (WhatsApp only):** date/time/guests/seating picker on Home + Visit that composes the WhatsApp message. No backend, no booking system.
- **Reviews:** animated rating breakdown bars + auto-playing themes carousel (pause on hover).
- **Menu:** live search + category filters + result count.
- **Images fixed:** `next/image` with sizes/quality 80/blur placeholders, hero priority, lazy below-fold; gallery lightbox has prev/next, keyboard support, and **View full image ↗** opening the original image in a new tab (no download attribute anywhere).
- **Fonts:** self-hosted Playfair Display + Inter via `next/font/local` (`app/fonts/`) — optimized, no layout shift, no external font request.
- **SEO + Schema:** Restaurant JSON-LD (`lib/schema.ts`), per-page canonical + Open Graph/Twitter, `app/sitemap.ts`, `app/robots.ts`, `app/manifest.ts`, social icons + profile cards (Instagram, Facebook, Google Maps).

## v3 update (2026-12-05) — real logo

- Real Côte Rôtie logo (downloaded by Faizan from Instagram) replaces the generated logo everywhere: header CR mark, footer full logo on white card, favicon set, OG image, schema logo, brand red accent `#c1272d` matched to logo.
- **Re-upload v3:** extract `cote-rotie-vercel-FLAT-v3-2026-12-05.zip`, upload ALL contents to GitHub repo **Ihkhokhar2007/cote-rotie-vercel** replacing existing files, Vercel auto-deploys. **Hard-refresh** (Ctrl+Shift+R / clear site data on phone) to see the new favicon — browsers cache favicons aggressively.

## Re-upload v2 (Faizan — you upload, Vercel auto-deploys)

1. Download `cote-rotie-vercel-FLAT-v2-2026-12-05.zip` and extract it. `package.json` must be at the top level (flat — do NOT upload a nested folder or the zip itself).
2. Open your GitHub repo **Ihkhokhar2007/cote-rotie-vercel** → **Add file → Upload files** → drag ALL extracted files/folders (`app`, `components`, `lib`, `public`, `package.json`, etc.) → **Commit changes**. Existing files are replaced.
3. Vercel auto-deploys on push. Wait for the deployment to finish, then open your live URL on your phone.
4. **Set the site URL:** Vercel → Project → Settings → Environment Variables → add `NEXT_PUBLIC_SITE_URL` = your live URL (e.g. `https://cote-rotie-vercel.vercel.app`, no trailing slash) → Redeploy. This fixes canonical/OG/sitemap URLs. Update it again if you add a custom domain.
5. Phone-test: `/`, `/menu`, `/gallery`, `/reviews`, `/visit` + Call + WhatsApp buttons + favicon in browser tab.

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

Next.js App Router + TypeScript + clean CSS (`app/globals.css`). No database, no paid services required. One optional env var: `NEXT_PUBLIC_SITE_URL` (see v2 steps above).
