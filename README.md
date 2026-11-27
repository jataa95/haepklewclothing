# HAEPKLEW Clothing — website

Storefront for [HAEPKLEW Clothing](https://www.tiktok.com/@haepklewclothing), a fashion designer and clothing brand in Surulere, Lagos.
Built with Next.js (App Router, Cache Components), TypeScript and Tailwind CSS v4.

- Architecture and design system: [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md)
- Visual reference screenshots: [`docs/reference/`](docs/reference/)

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

Optional: set `NEXT_PUBLIC_SITE_URL` (e.g. `https://haepklew.com`) for absolute Open Graph URLs.

## What's here (phase 1)

| Route | What it is |
|---|---|
| `/` | Video hero with live Lagos clock, new-in grid, colour rail, TikTok reels, craft story |
| `/shop`, `/shop/[category]` | Catalogue with category tabs (`senator`, `jalabia`, `denim`, `new`) |
| `/p/[slug]?c=colour` | Product page: media grid / mobile carousel, colour swatches, sizes, add to bag, order on WhatsApp |
| `/reels` | Try-on videos linked to products |
| `/made-to-measure?ref=slug` | Measurement request form |
| `/brand`, `/journal`, `/visit`, `/size-guide`, `/delivery` | Content pages |

The bag is stored in `localStorage`. Checkout, the made-to-measure form, the contact form and the newsletter sign-up all compose a
prefilled **WhatsApp** message to the shop; Paystack checkout and a database come in phase 2 (see the architecture doc).

## Where things live

```
app/                  routes
components/           UI (layout/, cart/, product/)
lib/catalog.ts        mock catalogue — mirrors the planned Sanity schema
lib/journal.ts        journal posts
lib/site.ts           phone, address, socials
public/media/         stills and clips cut from the brand's own videos
public/brand/         HW monogram (traced from the profile picture)
```

## Owner to-dos

Search the code for `TODO(owner)`. Main items: real prices (all but the ₦35k jalabia are placeholders), product names and copy,
size chart, delivery fees, opening hours, founder story, a vector logo, and proper product photography (the current images are
frames from TikTok videos, some with watermarks).
