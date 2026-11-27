import type { Metadata } from "next";
import Link from "next/link";
import { getProduct, reels } from "@/lib/catalog";
import { formatNaira } from "@/lib/format";
import { site } from "@/lib/site";
import { InViewVideo } from "@/components/in-view-video";

export const metadata: Metadata = { title: "Reels" };

export default function ReelsPage() {
  return (
    <section className="bg-ink pb-24 text-white">
      <div className="gutter grid gap-6 pt-10 pb-10 md:grid-cols-2 md:pt-16">
        <h1 className="display text-[clamp(52px,7vw,104px)]">Reels</h1>
        <p className="max-w-[440px] text-[16px] leading-snug text-on-dark-muted md:pt-3">
          Try-ons straight from the showroom. Tap a reel to shop the look — and follow us on{" "}
          <a href={site.socials.tiktok} target="_blank" rel="noopener noreferrer" className="text-white underline underline-offset-2">
            TikTok
          </a>{" "}
          for more.
        </p>
      </div>
      <div className="gutter grid grid-cols-1 gap-x-2 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
        {reels.map((r) => {
          const product = getProduct(r.productSlug)!;
          return (
            <article key={r.id}>
              <div className="relative aspect-[4/5] overflow-hidden bg-ink-2">
                <InViewVideo src={r.video.src} poster={r.video.poster} label={r.caption} className="h-full w-full object-cover" />
              </div>
              <p className="mt-3 text-[14px]">{r.caption}</p>
              <Link href={`/p/${product.slug}`} className="label mt-2 inline-flex gap-2 text-on-dark-muted hover:text-white">
                Shop: {product.name} — {formatNaira(product.price)} →
              </Link>
            </article>
          );
        })}
      </div>
    </section>
  );
}
