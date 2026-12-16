# Pycon Builders website

Static site built with **Astro**, deployed to **Bluehost** via GitHub Actions (FTP) behind **Cloudflare**.
The four pages are ported 1:1 from the design export `Pycon-Builders-Website.zip`.

## Run locally

```bash
npm install
npm run dev       # http://localhost:4321  (keep the terminal open)
npm run build     # outputs static files to dist/
npm run preview   # serve dist/ locally
```

## Pages

| URL | File | What's on it |
| --- | --- | --- |
| `/` | `src/pages/index.astro` | Home |
| `/manufacturing/` | `src/pages/manufacturing.astro` | Block sizes, block calculator, plant, gallery, bulk enquiry |
| `/construction/` | `src/pages/construction.astro` | Architecture & design, PMC, projects, enquiry |
| `/discover-us/` | `src/pages/discover-us.astro` | About, contact, careers + apply form |

## Structure

```
src/
  layouts/BaseLayout.astro   <head>: SEO meta, LocalBusiness schema, GA4; loads site.js
  components/Nav.astro       Header (dropdown + search); `active` prop highlights the menu item
  components/Footer.astro
  pages/                     One file per page (markup kept exactly as designed)
  scripts/site.js            Menu, search, count-up, scroll reveal, lightbox, calculator, tabs, jobs, forms
  styles/site.css            Design CSS: animations, hover effects, mobile rules, self-hosted fonts
  styles/global.css          Tailwind utilities + brand colour tokens (no reset, so the design stays exact)
  assets/images/             Photos + logos (Astro converts to WebP, lazy-loads)
public/
  fonts/                     Inter + Outfit (woff2)
  images/                    SVG drawings, favicon logo, og-image.jpg
```

## Still to do

- **Forms** (`src/scripts/site.js`, see the `TODO` lines): they show a thank-you message but don't send anything yet.
  Connect them to the PHP handler on Bluehost (email + WhatsApp + Salzee webhook) with Cloudflare Turnstile.
- **Site search**: uses the design's built-in page index. Pagefind can replace it if full-text search is wanted.
- **Google Analytics**: set `PUBLIC_GA_ID` (copy `.env.example` to `.env`; add as a GitHub secret for deploys).
- **Mobile**: the design was made for desktop and includes basic phone rules only.

## Deploy (GitHub Actions → Bluehost)

`.github/workflows/deploy.yml` builds on every push to `main` and uploads `dist/` over FTPS.
Add these repository secrets (Settings → Secrets and variables → Actions):

| Secret | Example |
| --- | --- |
| `FTP_SERVER` | `ftp.pyconbuilders.com` |
| `FTP_USERNAME` | your Bluehost FTP user |
| `FTP_PASSWORD` | your Bluehost FTP password |
| `FTP_SERVER_DIR` | `/public_html/` (must end with `/`) |
| `PUBLIC_GA_ID` | `G-XXXXXXXXXX` |
