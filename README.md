# Kakatiya Family Restaurant — Kadapa

Mobile-first static website for **Kakatiya Family Restaurant** (Railway Station Road, Kadapa, Andhra Pradesh), built with Astro, TypeScript, and local self-hosted fonts (`DM Serif Text`, `DM Sans`, `Noto Sans Telugu`).

## Local Development

```bash
npm install
npm run dev
```

The development server starts on `http://localhost:4321/`.

## Production Build

```bash
npm run build
```

This runs TypeScript/Astro validation (`astro check`) followed by `astro build`, outputting static files to `dist/`.

To preview the production build locally:

```bash
npm run preview
```

## Editing Business Details & Menu Items

- **Business configuration (`src/data/business.ts`)**:
  - Holds phone number, Swiggy & Instagram links, Google listing URL, full listed address for owner review, optional confirmed visitor address, nearest landmark, dine-in hours, weekly holiday, entrance photo, gallery items, and WhatsApp toggle.
  - **Google Maps / Directions check**: `https://share.google/sXCXcRIrXK1PyGD1F` resolves to a Google Search Knowledge Graph listing (`kgmid=/g/11zzzf_n2n`), not a direct turn-by-turn Maps URL. The site labels it **"View Google listing"** (and **"Map"** in the mobile bar) until a direct Maps directions URL is confirmed in `BUSINESS.links.googleDirections`, which automatically switches the labels to **"Get Directions"** and **"Directions"**.
  - **WhatsApp**: Integrated on `+91 95505 22214` (`whatsapp.enabled: true`) with pre-filled hospitality enquiry presets in `BUSINESS.whatsapp.presets` (Menu & Prices, Family Seating, Chicken Mandi Portions, Group Orders). Set `enabled: false` to hide WhatsApp links.
- **Menu items & categories (`src/data/menu.ts`)**:
  - Add a dish to `MENU_ITEMS`, set `priceInr` when dine-in prices are confirmed, set `serves` (especially for mandi portions), add optional `teluguName`, or set `available: false` to hide an unavailable item.
  - Dietary filter chips (`All dishes`, `Non-vegetarian`, `Vegetarian`) work out of the box; lightweight text search automatically enables once 20 or more available dishes are listed.
- **Photos (`src/assets/images/`)**:
  - `hero-mandi-desktop.jpg`, `hero-mandi-mobile.jpg`, `dish-guntur-chicken.jpg`, and `dish-natukodi-roast.jpg` are illustrative editorial food previews. Replace them with owner-supplied photography and set `isIllustrative: false` when ready.
  - Add real entrance or gallery photos under `public/images/` or `src/assets/images/` and register them in `BUSINESS.entrancePhoto` / `BUSINESS.gallery`.

## Measurement (Intent Signals)

Call, Map/Listing, and Swiggy links carry `data-track-event` (`call_click`, `map_click`, `swiggy_click`), `data-track-page`, and `data-track-placement`.
- Links are standard `<a>` tags and always work even when JavaScript or analytics is blocked.
- Setting `PUBLIC_GA_ID` in `.env` / Cloudflare Pages environment variables forwards intent events to Google Analytics (`gtag`).
- Note: These measure tap intent only (a call tap does not confirm an answered call; a Swiggy tap does not confirm a completed order).

## GitHub & Cloudflare Pages Deployment

### 1. Push to Your GitHub Repository

Initialize git (if not already done), commit the project including `package-lock.json`, and push to your chosen GitHub repository:

```bash
git init
git add .
git commit -m "Initial Kakatiya Family Restaurant website"
git branch -M main
git remote add origin https://github.com/<your-org-or-user>/<your-repo>.git
git push -u origin main
```

### 2. Connect to Cloudflare Pages

1. Open **Cloudflare Dashboard → Workers & Pages → Create → Pages → Connect to Git**.
2. Select your GitHub repository (`main` branch for production).
3. Use these exact build settings:
   - **Framework preset**: `Astro`
   - **Build command**: `npm run build`
   - **Build output directory**: `dist`
   - **Node.js version**: `20` (configured via `.node-version`)
4. **Environment variables**:
   - **Production**: set `SITE_URL` to your production domain (e.g. `https://kakatiyafamilyrestaurant.com` or your `*.pages.dev` URL) so canonical tags, Open Graph URLs, and `sitemap-index.xml` use the live domain.
   - **Preview**: preview branches (`CF_PAGES_BRANCH !== 'main'`) automatically emit `<meta name="robots" content="noindex, nofollow">` and `Disallow: /` in `robots.txt`.
