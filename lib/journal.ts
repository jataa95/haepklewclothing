/** Draft journal entries. TODO(owner): review and replace copy. */
export type Post = {
  slug: string;
  title: string;
  date: string; // ISO
  readMins: number;
  cover: string;
  excerpt: string;
  body: { heading?: string; text: string }[];
};

export const posts: Post[] = [
  {
    slug: "lace-in-every-colour",
    title: "Lace in Every Colour",
    date: "2026-11-02",
    readMins: 3,
    cover: "/media/products/rail-2.webp",
    excerpt: "One cut, eight shades. How we build a senator set around the colour you actually want to wear.",
    body: [
      { text: "Walk into the Surulere showroom and the first thing you see is the rail: wine, lime, pink, navy, white — the same eyelet senator, in every colour we could find." },
      { heading: "Why one cut", text: "A good senator is about proportion: where the sleeve stops, how the placket sits, how the trouser breaks. Once we got it right, we kept it — and let the lace do the talking." },
      { heading: "Your colour", text: "Don't see your shade? Message us on WhatsApp. If the lace exists, we can sew it." },
    ],
  },
  {
    slug: "behind-the-seams",
    title: "Behind the Seams",
    date: "2026-10-18",
    readMins: 4,
    cover: "/media/video/craft.jpg",
    excerpt: "Every HAEPKLEW piece is cut and sewn in our own workshop. Here's what happens between fabric and fitting.",
    body: [
      { text: "Before a piece reaches the rail it passes through the workshop: pattern, cut, sew, press, tag." },
      { heading: "Made in Surulere", text: "Keeping production in-house means we can alter, adjust and make to measure — and you can come and see it happen." },
    ],
  },
  {
    slug: "how-to-wear-a-jalabia",
    title: "How to Wear a Jalabia",
    date: "2026-09-30",
    readMins: 2,
    cover: "/media/products/mint-2.webp",
    excerpt: "Clean sneakers, a slim watch, and the confidence to let the length do the work.",
    body: [
      { text: "The jalabia is the easiest statement in your wardrobe. Keep everything else quiet." },
      { heading: "Fit", text: "It should skim the floor without pooling. If you're between sizes, size down — or have it made to measure." },
    ],
  },
];

export function getPost(slug: string) {
  return posts.find((p) => p.slug === slug);
}

const dateFmt = new Intl.DateTimeFormat("en-GB", { day: "2-digit", month: "2-digit", year: "numeric", timeZone: "Africa/Lagos" });
export function formatPostDate(iso: string) {
  return dateFmt.format(new Date(iso)).replace(/\//g, ".");
}
