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

Next.js App Router + TypeScript + clean CSS (`app/globals.css`). No database, no env vars, no paid services required.
