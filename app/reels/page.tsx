import type { Metadata } from "next";
import { getProduct, reels } from "@/lib/catalog";
import { site } from "@/lib/site";
import { ReelCard } from "@/components/reels/reel-card";

export const metadata: Metadata = { title: "Reels" };

export default function ReelsPage() {
  return (
    <section className="bg-ink pb-24 text-white">
      <div className="gutter grid gap-6 pt-10 pb-12 md:grid-cols-2 md:pt-16">
        <div>
          <p className="label mb-4 text-on-dark-muted">(Seen on TikTok)</p>
          <h1 className="display text-[clamp(52px,7vw,104px)]">Reels</h1>
        </div>
        <p className="max-w-[440px] text-[16px] leading-snug text-on-dark-muted md:self-end">
          Try-ons and fittings straight from the showroom mirror. Watch a reel, then shop the exact piece — and follow{" "}
          <a href={site.socials.tiktok} target="_blank" rel="noopener noreferrer" className="text-white underline underline-offset-2">
            @haepklewclothing
          </a>{" "}
          for new drops.
        </p>
      </div>
      <div className="gutter grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {reels.map((r, i) => (
          <ReelCard key={r.id} reel={r} product={getProduct(r.productSlug)!} index={i} total={reels.length} className="w-full" />
        ))}
      </div>
    </section>
  );
}
