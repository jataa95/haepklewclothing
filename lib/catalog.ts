/**
 * Mock catalogue — the shape mirrors the Sanity schema planned in docs/ARCHITECTURE.md §5.
 * Media is cut from HAEPKLEW's own TikTok/IG try-on videos.
 *
 * TODO(owner): every price except the jalabia (₦35k, quoted in their video) is a placeholder.
 * TODO(owner): product names and copy are drafts.
 */

export type CategorySlug = "senator" | "jalabia" | "denim";

export type Category = {
  slug: CategorySlug;
  name: string;
  blurb: string;
};

export type Colourway = {
  id: string;
  name: string;
  hex: string;
  images: string[];
  video?: { src: string; poster: string };
  soldOut?: boolean;
};

export type Product = {
  slug: string;
  name: string;
  category: CategorySlug;
  price: number;
  isNew?: boolean;
  /** Sold as top + trouser. */
  isSet?: boolean;
  madeToMeasure?: boolean;
  sizes: string[];
  description: string;
  fabric: string;
  fit: string;
  colourways: Colourway[];
};

export const categories: Category[] = [
  {
    slug: "senator",
    name: "Senator & Lace",
    blurb: "Eyelet and patterned lace sets — one cut, every colour.",
  },
  {
    slug: "jalabia",
    name: "Jalabia",
    blurb: "Full-length kaftans with tassel detail, available in all colours.",
  },
  {
    slug: "denim",
    name: "Denim",
    blurb: "Baggy, studded, built in the Surulere workshop.",
  },
];

const ADULT = ["S", "M", "L", "XL", "XXL"];
const p = (f: string) => `/media/products/${f}.webp`;
const v = (f: string) => ({ src: `/media/video/${f}.mp4`, poster: `/media/video/${f}.jpg` });

export const products: Product[] = [
  {
    slug: "eyelet-lace-senator-set",
    name: "Eyelet Lace Senator Set",
    category: "senator",
    price: 65000,
    isNew: true,
    isSet: true,
    madeToMeasure: true,
    sizes: ADULT,
    description:
      "Our signature eyelet lace senator: three-quarter sleeves, a clean round neck with placket, and matching trousers. The lace that makes every fit look expensive.",
    fabric: "Cotton eyelet (broderie) lace, lined. Hand wash cold or dry clean.",
    fit: "Relaxed, straight cut. Top falls mid-thigh. Model is 1.78m wearing L.",
    colourways: [
      { id: "lime", name: "Lime", hex: "#C9D52B", images: [p("lime-1"), p("lime-2"), p("lime-3"), p("rail-2")], video: v("lime") },
      { id: "orange", name: "Orange", hex: "#F0661C", images: [p("orange-1"), p("orange-3"), p("orange-2")], video: v("orange") },
      { id: "pink", name: "Pink", hex: "#F0A3BF", images: [p("pink-1"), p("rail-3")] },
      { id: "white", name: "White", hex: "#F3F1EC", images: [p("white-1")] },
      { id: "black", name: "Black", hex: "#1B1B1B", images: [p("black-1")] },
    ],
  },
  {
    slug: "sequin-eyelet-senator",
    name: "Sequin Eyelet Senator",
    category: "senator",
    price: 70000,
    isSet: true,
    madeToMeasure: true,
    sizes: ADULT,
    description:
      "Eyelet lace scattered with tonal sequins that catch the light — made for owambe and evening.",
    fabric: "Sequinned cotton eyelet lace. Dry clean only.",
    fit: "Relaxed, straight cut with three-quarter sleeves.",
    colourways: [
      { id: "navy", name: "Navy", hex: "#252A47", images: [p("navy-1"), p("rail-1")] },
      { id: "teal", name: "Teal", hex: "#5FA597", images: [p("teal-1")] },
    ],
  },
  {
    slug: "patterned-lace-senator-set",
    name: "Patterned Lace Senator Set",
    category: "senator",
    price: 75000,
    isSet: true,
    madeToMeasure: true,
    sizes: ADULT,
    description:
      "A denser geometric lace with bands of pattern through the body and sleeve. Styled with a fila cap.",
    fabric: "Patterned cotton lace, lined. Dry clean recommended.",
    fit: "Relaxed fit, three-quarter sleeves, straight trousers.",
    colourways: [
      { id: "wine", name: "Wine", hex: "#7C1E2D", images: [p("wine-1"), p("wine-2"), p("wine-3")], video: v("wine") },
    ],
  },
  {
    slug: "kaftan-jalabia",
    name: "Kaftan Jalabia",
    category: "jalabia",
    price: 35000,
    madeToMeasure: true,
    sizes: ADULT,
    description:
      "A full-length jalabia with a round collar, long sleeves and a matching tassel. Available in all colours — ask on WhatsApp for any shade.",
    fabric: "Soft cashmere-feel suiting. Machine wash cold, hang dry.",
    fit: "Loose, floor-skimming length. Order your usual size.",
    colourways: [
      { id: "mint", name: "Mint", hex: "#A6D3C3", images: [p("mint-1"), p("mint-2"), p("mint-3")], video: v("mint") },
      { id: "sky", name: "Sky Blue", hex: "#9DC2EA", images: [p("sky-1"), p("sky-2")] },
    ],
  },
  {
    slug: "studded-denim-jorts",
    name: "Studded Denim Jorts",
    category: "denim",
    price: 30000,
    isNew: true,
    sizes: ["30", "32", "34", "36", "38"],
    description:
      "Extra-baggy black denim jorts finished with silver studs down each side seam and the HW monogram on the pocket.",
    fabric: "Heavyweight 100% cotton denim with metal studs. Wash inside out, cold.",
    fit: "Baggy, drops below the knee. Sized by waist (inches).",
    colourways: [
      { id: "black", name: "Washed Black", hex: "#222222", images: [p("denim-1"), p("denim-2"), p("denim-3")], video: v("denim") },
    ],
  },
];

export function getCategory(slug: string) {
  return categories.find((c) => c.slug === slug);
}

export function getProduct(slug: string) {
  return products.find((p) => p.slug === slug);
}

export function productsIn(category?: CategorySlug) {
  return category ? products.filter((p) => p.category === category) : products;
}

export function newProducts() {
  return products.filter((p) => p.isNew);
}

export function related(product: Product, limit = 3) {
  const same = products.filter((p) => p.category === product.category && p.slug !== product.slug);
  const others = products.filter((p) => p.category !== product.category);
  return [...same, ...others].slice(0, limit);
}

export type Reel = {
  id: string;
  video: { src: string; poster: string };
  /** Short hook shown large on the card. */
  title: string;
  caption: string;
  productSlug: string;
};

const r = (f: string) => ({ src: `/media/video/reel-${f}.mp4`, poster: `/media/video/reel-${f}.jpg` });

export const reels: Reel[] = [
  {
    id: "pov",
    video: r("pov"),
    title: "POV: you found the fit",
    caption: "One eyelet senator, every colour on the rail — the lace that makes every fit look expensive.",
    productSlug: "eyelet-lace-senator-set",
  },
  {
    id: "denim",
    video: r("denim"),
    title: "“Na you sow am?”",
    caption: "Yes — we did. @JIDEX in our studded baggy jorts, cut and sewn in the Surulere workshop.",
    productSlug: "studded-denim-jorts",
  },
  {
    id: "lime",
    video: r("lime"),
    title: "Loud colour, clean cut",
    caption: "Lime eyelet senator with the fila to match. Proof you don't need a print to stand out.",
    productSlug: "eyelet-lace-senator-set",
  },
  {
    id: "orange",
    video: r("orange"),
    title: "Fitting day",
    caption: "Straight off the rail and into the mirror — orange eyelet, adjusted in the showroom while he waited.",
    productSlug: "eyelet-lace-senator-set",
  },
  {
    id: "mint",
    video: r("mint"),
    title: "Jalabia, any colour",
    caption: "Mint today, your colour tomorrow. Full length, soft drape, finished with a matching tassel.",
    productSlug: "kaftan-jalabia",
  },
  {
    id: "sky",
    video: r("sky"),
    title: "Fresh off the machine",
    caption: "Sky-blue jalabia, pressed, tasselled and packed for delivery. Every order leaves the workshop like this.",
    productSlug: "kaftan-jalabia",
  },
];
