# HAEPKLEW Clothing — Website Architecture

Status: **v2**. Based on the brand's own media (Drive `Hp` folder) and the visual reference [fossil-template.framer.website](https://fossil-template.framer.website/) (§11). Reference screenshots are in `docs/reference/`.

---

## 1. What the source material tells us

**Brand**
- **HAEPKLEW Clothing**, a fashion designer and clothing brand. Showroom and workshop on Ogunlana Drive, Surulere, Lagos.
- Socials: TikTok `@haepklewclothing` (≈3.8k followers, 136k likes, top videos at 216k and 130k views); Instagram `@haepklew`.
- Orders are taken over **WhatsApp** (`wa.me/message/RB2RINO7WDIIA1`, 0903 397 2749).
- Identity: a white brush-script **"HW" monogram** on black, with a condensed serif **HAEPKLEW** wordmark. Hang-tags are black and shopping bags are black with the white monogram. The palette is monochrome, and the colour comes from the clothes.

**Product range (from the videos and the IG bio)**
| Line | What we saw | Key attributes |
|---|---|---|
| **Lace / eyelet senator sets** (the hero line) | Same cut in white, black, lime, pink, wine, navy, orange. Top and trouser sold as a set. Shown with a fila cap. | One style in **many colourways**; sizes; set vs top only |
| **Jalabia / kaftan** | Mint, sky-blue and purple, with a tassel. Overlay: *"Jalabias are available in all colors – 35k"* | Colourway; length; price in ₦ |
| **Denim** | Black baggy jorts and jeans with studded side seams | Waist and length; fit |
| **Streetwear** | Pink hoodie, tracksuits, cargo pants, joggers, jean jackets | Size; colour |
| **Basics** | Round-neck tees, sweater vests | Size; colour |
| **Custom / made-to-measure** | Sewing-machine "Part 1" process videos; the JIDEX repost *"I'm the one that sew it"* | Measurements, fabric, deadline |

**How the content works (this shapes the UX)**
1. **Vertical try-on video** is the main sales asset: mirror selfies in the showroom (arched mirror, grey sofa, red cushion).
2. **Colourway rails** are pitched like a menu: "this lace, in every colour".
3. **Process and craft videos** build trust because they show the clothes being sewn in-house.
4. **Social proof** comes from creator reposts (JIDEX) and view counts.
5. **Price + "DM / WhatsApp to order"** is how people buy today. The site must keep that path and add proper checkout.

## 2. Architecture goals
1. **Mobile-first and video-first.** The audience comes from TikTok and IG on phones over Nigerian mobile data, so performance matters: LCP under 2.5 s on 4G.
2. **Colourway-centric catalogue.** A product is a *style*, and each colourway has its own media and stock.
3. **Two ways to buy:** card, transfer or USSD checkout in ₦ through Paystack, **or** a one-tap WhatsApp order with the cart prefilled.
4. **Made-to-measure is a first-class flow**, not just a contact form.
5. **The owner can run it without a developer:** upload a reel, add a colour, change a price.

## 3. Stack

| Concern | Choice | Why |
|---|---|---|
| Framework | **Next.js (App Router) + TypeScript** | SSR/ISR for SEO and speed, server actions, image optimisation |
| Styling | **Tailwind CSS** + a small token layer | Tokens defined in §11 (from the Fossil reference) |
| CMS / catalogue | **Sanity** | Hosted studio the owner edits on a phone; good with media; free tier is enough |
| Media | **Cloudinary** (images + short video, `f_auto,q_auto`, HLS) | Vertical reels at adaptive bitrate with auto posters, cheaper than Mux at this scale |
| Payments | **Paystack** (inline checkout + webhook) | Standard in Nigeria: cards, bank transfer, USSD |
| Orders / customers DB | **Supabase Postgres** (via Drizzle) | Transactional data stays out of the CMS; includes auth for "my orders" |
| Email / SMS | Resend (email) + Termii (SMS, NG) | Order confirmations |
| WhatsApp | Deep links first (`wa.me` with prefilled text); WhatsApp Cloud API later | Zero cost now, room to grow |
| Hosting | **Vercel** | Edge CDN, ISR, preview deploys per PR |
| Analytics | Vercel Analytics + Meta/TikTok pixels | Measure social → site → purchase |

## 4. System diagram

```
 TikTok / IG ──► haepklew.com (Next.js on Vercel)
                    │  ISR pages ◄──── Sanity (products, colourways, reels, pages)
                    │  media     ◄──── Cloudinary (images, vertical video)
                    │
                    ├── Cart (cookie + server action)
                    │     ├─► Paystack checkout ──webhook──► /api/paystack/webhook
                    │     │                                    └─► Supabase: orders, payments
                    │     └─► "Order on WhatsApp" (wa.me prefilled with cart)
                    │
                    └── Made-to-measure form ─► Supabase: custom_requests ─► WhatsApp/email alert to owner
```

## 5. Domain model

**Sanity (content):**
- `category`: Senator & Lace · Jalabia · Denim · Streetwear · Basics
- `product` (one style): name, slug, category, description, fabric/care, base price (₦), size chart ref, `isSet` (top + trouser), `madeToMeasureAvailable`, `colourways[]`, tags (New, Bestseller, Eid/Sallah, Owambe)
- `colourway`: name, swatch hex, images[], `tryOnVideo` (Cloudinary), price override, SKU per size, `inStock`
- `reel`: vertical video, caption, `featuredProducts[]` (for "shop this look"), source link (TikTok/IG), view-count badge
- `sizeChart`, `lookbook`, `testimonial` (creator repost), `siteSettings` (WhatsApp number, address, hours, delivery fees by zone)

**Supabase (transactions):**
- `orders` (id, ref, status: pending→paid→in_production→ready→shipped/picked_up, channel: web|whatsapp, delivery_zone, totals)
- `order_items` (product_slug, colourway, size, qty, unit_price, set_or_top)
- `payments` (paystack_ref, amount, status, raw webhook)
- `customers` (phone-first, email optional), `measurements` (saved profiles)
- `custom_requests` (style ref/photo, measurements, fabric, deadline, budget, status)

Stock lives in Sanity per colourway/size for v1, since volume is low. It moves to Postgres if they ever need oversell protection.

## 6. Site map and key pages

```
/                       Home: hero reel, "Lace in every colour" rail, categories, reels wall, craft strip, WhatsApp CTA
/shop                   All products, filters: category, colour, size, price
/shop/[category]        e.g. /shop/jalabia
/p/[slug]?c=[colour]    Product page (below)
/reels                  TikTok-style vertical feed; each reel links to its products
/made-to-measure        How it works + measurement wizard
/lookbook               Editorial galleries
/about                  The workshop and story (process videos)
/visit                  Surulere showroom, map, hours
/cart  /checkout  /order/[ref]
/size-guide  /delivery-returns  /contact
```

**Product page (the most important page)**
- Media gallery with the **try-on video first**, then photos. Swipe on mobile.
- **Colour swatches** swap the media, price and stock without reloading, and update `?c=`.
- Size selector + size guide sheet, and a set vs top-only toggle where it applies.
- `Add to bag` (Paystack path) **and** `Order on WhatsApp` (prefilled: product, colour, size, link).
- "Want it made to your measurements?" → `/made-to-measure?ref=slug`
- "Seen on TikTok" reel strip and "Complete the look" (cap, trousers).

## 7. Code layout

```
app/
  (store)/page.tsx, shop/, p/[slug]/, reels/, made-to-measure/, cart/, checkout/, order/[ref]/
  api/paystack/webhook/route.ts
  api/revalidate/route.ts          # Sanity webhook → on-demand ISR
components/
  ui/                              # tokens, Button, Sheet, Swatch, Price(₦)
  product/ ColourwayPicker, MediaGallery, TryOnVideo, SizeSelector, WhatsAppOrder
  reels/ ReelFeed, ReelCard
  layout/ Header, Footer, MobileNav, WhatsAppFab
lib/
  sanity/ (client, queries.ts, types)    cloudinary.ts    paystack.ts
  db/ (drizzle schema, queries)          cart.ts          whatsapp.ts (message builder)
  format.ts (₦ formatting, en-NG)
sanity/ (studio schemas)
docs/
```

## 8. Non-functional requirements
- **Performance:** lazy-load video with a poster, play only in view, muted autoplay; AVIF/WebP images; aim for under 150 KB of JS on first load.
- **SEO:** Product + Offer JSON-LD in NGN, LocalBusiness schema (Surulere), OG images per colourway.
- **Accessibility:** colour swatches have text labels, video controls work, WCAG AA contrast on the monochrome theme.
- **Security:** verify the Paystack webhook signature (HMAC SHA512), confirm amounts on the server, never trust prices sent by the client.
- **Ops:** preview deploys, Sanity webhook → revalidate, owner alert on WhatsApp or email for each paid order.

## 9. Phases
1. **MVP:** catalogue + colourways + PDP + WhatsApp ordering + reels + showroom page.
2. **Commerce:** cart, Paystack checkout, orders DB, confirmations, delivery zones.
3. **Made-to-measure:** measurement wizard, saved profiles, request tracking.
4. **Growth:** pixels, discount codes, wishlist, WhatsApp Cloud API notifications.

## 10. Open questions for the owner
- Price list per line (₦), and whether sets can be split into top or trouser only?
- Delivery: Lagos zones and fees, interstate, international (diaspora)?
- Do they have stock levels, or is everything made to order?
- Domain name, plus a business email for transactional mail?
- Original high-res logo files (vector)? So far we only have screenshots.

## 11. Design system (from the Fossil reference)

The reference is a monochrome, editorial streetwear store: white pages, a near-black footer, grey product tiles, tiny uppercase labels, oversized tight display type and a giant wordmark at the bottom. It suits HAEPKLEW because the brand is already black and white, and here too the colour comes from the clothes.

> We take the **design language** (layout, type scale, rhythm, interactions). Fossil is a paid Framer template, so its images, copy and code are not reused.

### Tokens
| Token | Value | Use |
|---|---|---|
| `--bg` | `#FFFFFF` | Page |
| `--ink` | `#111111` | Text, footer bg, primary buttons |
| `--ink-2` | `#1C1C1C` | Input/button on dark |
| `--tile` | `#EFEFEF` | Product image background, inputs |
| `--muted` | `#8A8A8A` | Inactive filters, dates |
| `--line` | `#E5E5E5` | Header rule, accordion dividers |
| `--on-dark-muted` | `#CCCCCC` | Footer column labels |
| Radius | `0` (images, tiles); `4px` (buttons, inputs) | |
| Gutter | `16px` (both mobile and desktop); grid gap `8px` | |

### Type
| Role | Reference | Ours | Size / tracking |
|---|---|---|---|
| Giant wordmark (footer) | Satoshi 700 | **Geist 600** for now (Satoshi isn't on npm/Google Fonts; can be self-hosted later) | `clamp(96px, 14vw, 200px)`, -0.01em |
| Page display ("Shop", "Our Brand") | Satoshi/Geist 500 | Geist 600 | `clamp(48px, 6vw, 88px)`, -0.03em |
| Product title (PDP) | Geist 500 | Geist 500 | 22px, -0.02em |
| UI / body | Geist 500 | **Geist** (`next/font`) | 14px, -0.02em |
| Micro labels | Geist 600 caps | Geist 600 uppercase | 11.2px, e.g. `(CUSTOMER CARE)`, `NEW`, `BOTTOMS` |
| Clock / numerals | PT Mono | **Geist Mono** | 11px |

**Signature device:** labels in parentheses, e.g. `(Meet the Founder)`, `(Based) Surulere, Lagos`, `(Eyelet lace)`. Use it consistently.

### Components (mapped to HAEPKLEW)
- **Header:** fixed, white, 1px bottom rule. Left: `Shop · Brand · Journal · Contact`; centre: the **HW monogram + HAEPKLEW** wordmark; right: `Account`, `CART (0)` with a mono numeral. Hovering or clicking **Shop** opens a full-width dropdown with the category list (Senator & Lace, Jalabia, Denim, Streetwear, Basics, New). Mobile: logo left, `CART (0)` and a hamburger right.
- **Home hero:** full-bleed, viewport-height, dark-graded **looping try-on video** (muted, poster first), with a live clock pinned bottom-centre: `LAGOS: 18:49:10` (WAT). Below it we add what the reference home lacks: a "Lace in every colour" rail, featured grid, reels strip and newsletter band.
- **Welcome modal:** split image + form, shown once per visitor after a delay. HAEPKLEW variant: *"Join the list, 10% off your first order"* with **email or WhatsApp number**.
- **Filter bar:** right-aligned text tabs (`All Senator Jalabia Denim Streetwear New`), active `--ink`, inactive `--muted`. Mobile: horizontal scroll.
- **Product card:** a `--tile` image at 4:5, with a `NEW` badge top-left (white chip, 11px caps). On hover it **swaps to the on-model image or a muted video preview**, and a quick-add pill appears bottom-right (`ADD +` or `OUT OF STOCK`). Below the image: name in caps on the left, price on the right (`₦35,000.00`). Grid: 3 columns on desktop, 2 on tablet, 1 on mobile (the reference uses 1; we use **2 on mobile** for a catalogue with many colours).
- **Product page:** breadcrumb (`HOME / JALABIA`). Left two-thirds: a **2-column media grid** of product shots, on-model shots, try-on video and a fabric close-up. Right third, **sticky**: title, price, then *(our addition)* **colour swatches** and size, then `Add to bag` (ink) + `Order on WhatsApp` (outline; this takes the slot Shop Pay has in the reference). Then accordions: `DESCRIPTION`, `SIZE & FIT`, `MADE TO MEASURE`, `DELIVERY & RETURNS`. Below: "More Jalabia" in a 3-up grid. On mobile the media becomes a carousel with arrows and dots.
- **Newsletter band:** "Get in on the News" over a dark full-bleed image, with the input and `JOIN` on the right.
- **Footer:** `--ink` background. Newsletter on the left. Columns `(CUSTOMER CARE)` (Account, Visit the showroom, FAQ, Size guide), `(NAVIGATE)`, `(OTHER)` (Privacy, Delivery). Then the **giant "haepklew." wordmark**, with `SURULERE, LAGOS` and `©2026` bottom-right.
- **Brand page:** big title. A founder image and text under the `(Meet the Founder)` label. A centred huge `(Based) Surulere, Lagos`. A craft section with a 2-column intro and an image collage with parenthesised captions (`(Eyelet lace)`, `(Sewn in-house)`), using the sewing-machine footage.
- **Journal:** `(Featured)`: one large card + two small, then a 3-column grid with title, arrow and mono date. The article page has the content in a `--tile` card with an author sidebar. We use it for drops, styling guides (Eid/Sallah, owambe) and behind-the-seams posts.
- **Contact / Visit:** split layout with a form on the left (underlined inputs, caps labels) and a full-height showroom photo on the right. Then `(LOCATION)` Ogunlana Drive, Surulere and `(PHONE / WHATSAPP)`.
- **Cart:** a right slide-over drawer that follows the same minimal style.

### Motion
Short and quiet, which matches the reference: 200–300 ms ease-out fades, an image crossfade on card hover, a slide-down Shop menu, and an accordion height transition. Respect `prefers-reduced-motion`. Video only plays when it is in view.

### Additions the reference doesn't have but HAEPKLEW needs
1. Colour swatches on cards (small dots) and on the product page.
2. A WhatsApp CTA on the product page, the cart, and as a floating action button on mobile.
3. A `/reels` vertical feed, plus a reels strip on the home page.
4. A made-to-measure accordion and wizard.
5. Prices in ₦ formatted for `en-NG`.

## 12. Status
- **Phase 1 scaffold done:** every page in §6 runs on mock data (`lib/catalog.ts`), with WhatsApp ordering and a localStorage bag.
- **Next:** move the catalogue into Sanity and media into Cloudinary; then Paystack checkout, the orders database and confirmations (phase 2).
