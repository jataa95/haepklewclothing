"use client";

import Link from "next/link";
import { useRef } from "react";
import { getProduct, reels } from "@/lib/catalog";
import { site } from "@/lib/site";
import { ReelCard } from "@/components/reels/reel-card";

export function TryOns() {
  const track = useRef<HTMLDivElement>(null);

  function scroll(dir: 1 | -1) {
    const el = track.current;
    if (!el) return;
    const card = el.querySelector("article");
    const step = card ? card.getBoundingClientRect().width + 12 : el.clientWidth * 0.8;
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  }

  return (
    <section className="overflow-hidden bg-ink py-20 text-white md:py-28">
      <div className="gutter mb-10 grid gap-8 md:mb-14 md:grid-cols-[1fr_auto] md:items-end">
        <div>
          <p className="label mb-4 text-on-dark-muted">(Seen on TikTok)</p>
          <h2 className="display text-[clamp(40px,5.5vw,80px)]">
            Straight from
            <br />
            the showroom mirror.
          </h2>
          <p className="mt-5 max-w-[440px] text-[15px] leading-snug text-on-dark-muted">
            Real try-ons, real fittings, no studio. Hover or tap a reel to watch, then shop the exact piece.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <a href={site.socials.tiktok} target="_blank" rel="noopener noreferrer" className="btn border border-white/40 text-white hover:bg-white hover:text-ink">
            Follow @haepklewclothing
          </a>
          <button onClick={() => scroll(-1)} aria-label="Previous reels" className="btn hidden w-12 border border-white/40 px-0 hover:bg-white hover:text-ink md:inline-flex">
            ←
          </button>
          <button onClick={() => scroll(1)} aria-label="Next reels" className="btn hidden w-12 border border-white/40 px-0 hover:bg-white hover:text-ink md:inline-flex">
            →
          </button>
        </div>
      </div>

      <div
        ref={track}
        className="flex snap-x snap-mandatory scroll-px-4 gap-3 overflow-x-auto px-4 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {reels.map((r, i) => (
          <ReelCard key={r.id} reel={r} product={getProduct(r.productSlug)!} index={i} total={reels.length} className="w-[74vw] sm:w-[320px]" />
        ))}
        <Link
          href="/reels"
          className="flex aspect-[9/16] w-[74vw] shrink-0 snap-start flex-col justify-end border border-white/20 p-5 transition-colors hover:bg-white hover:text-ink sm:w-[320px]"
        >
          <span className="label text-current/60">(More)</span>
          <span className="display mt-3 text-[40px]">All reels →</span>
        </Link>
      </div>
    </section>
  );
}
