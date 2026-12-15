# Real 777 Labs — Product Catalogue

A small, single-page-style catalogue website for **Real 777 Labs**, built with React, Vite and TypeScript. It presents five products using real packaging images cropped from the supplied scans.

## Run locally

Requires Node.js 20 or newer.

```bash
npm install
npm run dev
```

Open the local address printed by Vite (usually `http://localhost:5173`).

On Windows PowerShell, if the `npm` shim is blocked by execution policy, use `npm.cmd install` and `npm.cmd run dev`.

## Build

```bash
npm run build
npm run preview
```

`npm run build` type-checks the project and writes the static site to `dist/`.

## What is on the site

- `/` — introduction, all five products in one grid, a short About section and footer.
- `/products/real-pro` — Real / PRO, Testosterone Propionate, 100 mg/ml.
- `/products/real-enan-250` — Real / ENAN 250, Testosterone Enanthate, 250 mg/ml.
- `/products/real-deca` — Real / DECA, Nandrolone Decanoate, 250 mg/ml.
- `/products/real-win` — Real / WIN, Stanozolol, 50 mg/ml.
- `/products/real-equi` — Real / EQUI, Boldenone Undecylenate, 250 mg/ml.
- `/verify` — product verification preview with a code input and an approved preview result.
- Any other address shows the appropriate not-found page.

There is no search, cart, checkout, account system, admin area or contact form. Header navigation collapses into a keyboard-accessible menu button below 768px.

## Edit brand, statement and contact details

Open `src/config/site.ts`.

```ts
export const siteConfig = {
  brandName: 'Real 777 Labs',
  catalogueDescription: 'Explore the Real 777 Labs product catalogue and packaging information.',
  brandAbout: 'Real 777 Labs is a pharmaceutical manufacturing brand based in Canada.',
  madeInCanadaLabel: 'Made in Canada',
  contact: {
    email: '',
    phone: '',
    address: '',
  },
} as const;
```

- `brandAbout` is the single paragraph in the home page About section.
- `madeInCanadaLabel` appears in the footer beside the Canadian flag (`public/images/canada-flag.svg`).
- Contact fields are empty and intentionally hidden. Fill in only real details when available; non-empty values are rendered in the footer. Email is rendered as a `mailto:` link; phone and address are plain text.

## Edit products

Open `src/data/products.ts`. Each entry controls the home page card and the product page:

```ts
{
  slug: 'real-pro',
  tradeName: 'Real / PRO',
  compound: 'Testosterone Propionate',
  concentration: '100 mg/ml',
  packaging: '10 ampoules × 1 ml',
  image: {
    card: '/images/products/real-pro-card.webp',
    cardWidth: 800,
    cardHeight: 668,
    detail: '/images/products/real-pro.webp',
    detailWidth: 1260,
    detailHeight: 1052,
  },
  imageAlt: 'Real / PRO carton and ampoules from the Real 777 Labs packaging.',
}
```

- `slug` becomes the shareable address `/products/<slug>`.
- Cards and the spec table on the product page both read from this one object.
- Adding an object adds a card and a working product page automatically. Product routes are dynamic, so no router changes are needed.
- `alt` text is required for meaningful content images. Product images use `loading="lazy"` on cards and load immediately on the product page.
- Keep product copy factual and derived from legible packaging text. Do not add dosage instructions or claims about effect.

## Replace product images

Images live in `public/images/products/`:

| Product | Card image | Card size | Product-page image | Detail size |
| --- | --- | --- | --- | --- |
| Real / PRO | `real-pro-card.webp` | 800 × 668 | `real-pro.webp` | 1260 × 1052 |
| Real / ENAN 250 | `real-enan-250-card.webp` | 800 × 332 | `real-enan-250.webp` | 1600 × 665 |
| Real / DECA | `real-deca-card.webp` | 800 × 346 | `real-deca.webp` | 1600 × 692 |
| Real / WIN | `real-win-card.webp` | 800 × 604 | `real-win.webp` | 1026 × 775 |
| Real / EQUI | `real-equi-card.webp` | 800 × 268 | `real-equi.webp` | 2240 × 750 |

To replace one, export the new image at a suitable size (no upscaling) and put it at the same path. If the dimensions change, update `cardWidth`/`cardHeight` and `detailWidth`/`detailHeight` in `src/data/products.ts` to match, so the browser reserves the right space and does not stretch the image. The card area uses `object-fit: contain`; originals are never stretched or redrawn.

`public/images/canada-flag.svg` is the Canadian flag from Wikimedia Commons (`Flag of Canada (Pantone).svg`, public domain). It is displayed beside the footer origin label.

## Deploy to Vercel from GitHub

This repository is intended to be imported directly into Vercel:

1. In Vercel, choose **Add New → Project** and import `meysam-nobahar/777`.
2. Use the **Vite** preset (or set Framework Preset to Vite), Build Command `npm run build`, Output Directory `dist`, Install Command `npm install`, Root Directory `./`.
3. Deploy. After that, every push to the production branch creates a new deployment from Git.

`vercel.json` sets the Vite build/output and adds an SPA rewrite so direct visits and refreshes on `/products/real-pro` and other client-side routes return `index.html`. Static files under `/assets`, `/images` and `/favicon.svg` are served normally.

Only the built site and optimized WebP files belong in Git. The original scanned PDFs, `tmp/`, `_work`-style scratch files, `node_modules/` and `dist/` are ignored and were not committed.

## Project structure

```text
index.html                   HTML shell, default title and meta description
vercel.json                  Vercel build settings and SPA rewrite
public/
  favicon.svg                Wordmark favicon (not an official emblem)
  images/canada-flag.svg     Footer flag
  images/products/           Optimized packaging images (WebP)
src/
  main.tsx                   React entry; imports Inter and global CSS
  App.tsx                    Routes, scroll/hash handling, skip link, layout
  styles.css                 Design variables, layout and responsive rules
  config/site.ts             Brand statement, origin label, contact settings
  data/products.ts           All product facts and image metadata
  hooks/useDocumentMeta.ts   Per-page title, description and robots meta
  components/Header.tsx      Desktop navigation and mobile menu
  components/Footer.tsx      Footer links, contact fields, flag and origin
  components/ProductCard.tsx Home page product card
  pages/HomePage.tsx         Hero, product grid and About section
  pages/ProductPage.tsx      Product detail page with packaging image and table
  pages/VerifyPage.tsx       Product verification preview with code input and result state
  pages/NotFoundPage.tsx     Generic 404 page (unknown product slugs use ProductPage's inline not-found state)
README.md                    This file
SOURCE_NOTES.md              PDF references, extracted facts, crop details and ambiguities
```

## Design notes

- Colours and spacing are CSS custom properties at the top of `src/styles.css`. The palette comes from the packaging: white, warm off-white, charcoal, thin neutral borders and restrained gold accents.
- `--color-gold` (`#a8782d`) is decorative. Text and hover states use `--color-gold-strong` (`#8a6428`), which has at least 4.5:1 contrast on the light surfaces. `--color-muted` (`#626262`) is about 6.1:1 on white.
- Type is Inter Variable, self-hosted through `@fontsource-variable/inter`, so no external font request is made.
- There are no entrance animations, sliders, parallax, video, 3D, custom cursor or glass effects. Hover changes are simple colour transitions, and transitions are reduced under `prefers-reduced-motion`.
- Layout was browser-tested at 360, 390, 768 and 1440 px: no horizontal scroll, visible keyboard focus, working mobile menu with Escape-to-close and focus return, all images loaded, direct product and verification URLs and reloads work, and no console errors.

## Verification preview

`/verify` is a front-end interface preview for the planned product-verification service. It accepts any non-empty code and shows the approved visual state so the brand can review the design. It is intentionally marked **Preview mode** on the page and in the result, and the route carries a `noindex` robots tag so it is not presented as a live authenticity check in search results.

The preview does not send or store codes and does not query a product registry. Before this page is used publicly as a real verification service, replace the local submit handler in `src/pages/VerifyPage.tsx` with a server-side lookup against unique codes from the brand, return an unverified state for unknown codes, and remove the preview notices only when that live check is in place. Do not make every code pass in production.

## Content policy for future edits

- Product facts on the site are limited to the trade name, compound name, stated concentration and stated pack format visible on the supplied packaging.
- The About statement (`brandAbout`) and the footer “Made in Canada” label were supplied directly by the client as brand positioning copy. They are kept in `siteConfig` and are not presented as findings from the PDFs.
- The client asked for the medical disclaimer to be removed from the site. If it is ever reinstated, a single setting and footer paragraph is the cleanest place.
- Poster slogans, promotional claims, quality marks, QR codes, batch numbers and expiry dates were deliberately left out of the site copy. See `SOURCE_NOTES.md` for the reasons and for packaging ambiguities to confirm with the brand.
