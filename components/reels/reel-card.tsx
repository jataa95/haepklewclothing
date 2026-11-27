"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { Product, Reel } from "@/lib/catalog";
import { formatNaira } from "@/lib/format";

/**
 * TikTok-style vertical reel. Plays on hover where the device can hover; otherwise plays
 * while it is mostly on screen. Muted, no preload until needed.
 */
export function ReelCard({
  reel,
  product,
  index,
  total,
  className = "",
}: {
  reel: Reel;
  product: Product;
  index: number;
  total: number;
  className?: string;
}) {
  const video = useRef<HTMLVideoElement>(null);
  const card = useRef<HTMLElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const el = video.current;
    const root = card.current;
    if (!el || !root) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (window.matchMedia("(hover: hover)").matches) return; // desktop: hover handlers below
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? el.play().catch(() => {}) : el.pause()), { threshold: 0.75 });
    io.observe(root);
    return () => io.disconnect();
  }, []);

  const play = () => video.current?.play().catch(() => {});
  const pause = () => video.current?.pause();
  const n = (i: number) => String(i).padStart(2, "0");

  return (
    <article
      ref={card}
      onMouseEnter={play}
      onMouseLeave={pause}
      onFocus={play}
      onBlur={pause}
      className={`group relative aspect-[9/16] shrink-0 snap-start overflow-hidden bg-ink-2 text-white ${className}`}
    >
      <video
        ref={video}
        src={reel.video.src}
        poster={reel.video.poster}
        muted
        loop
        playsInline
        preload="none"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        aria-label={reel.caption}
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out-soft group-hover:scale-[1.03]"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/50 via-transparent via-35% to-black/90" />

      {/* Top bar */}
      <div className="absolute inset-x-0 top-0 flex items-center justify-between p-3.5">
        <span className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-ink ring-1 ring-white/30">
            <Image src="/brand/hw-white.png" alt="" width={18} height={16} className="h-3.5 w-auto" />
          </span>
          <span className="text-[12px] font-semibold">@haepklewclothing</span>
        </span>
        <span className="font-mono text-[11px] text-white/70">
          {n(index + 1)}/{n(total)}
        </span>
      </div>

      {/* Play hint */}
      <span
        aria-hidden
        className={`pointer-events-none absolute top-1/2 left-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 backdrop-blur-sm transition-opacity duration-300 ${playing ? "opacity-0" : "opacity-100"}`}
      >
        <svg viewBox="0 0 24 24" className="ml-0.5 h-5 w-5 fill-white">
          <path d="M7 4.5v15l13-7.5z" />
        </svg>
      </span>

      {/* Caption + shop the look */}
      <div className="absolute inset-x-0 bottom-0 p-3.5">
        <h3 className="text-[20px] leading-tight tracking-[-0.03em]">{reel.title}</h3>
        <p className="mt-2 line-clamp-3 text-[13px] leading-snug text-white/80">{reel.caption}</p>
        <Link
          href={`/p/${product.slug}`}
          className="mt-3.5 flex items-center gap-3 bg-white p-1.5 pr-3 text-ink transition-colors hover:bg-white/90"
        >
          <span className="relative aspect-[4/5] w-9 shrink-0 overflow-hidden bg-tile">
            <Image src={product.colourways[0].images[0]} alt="" fill sizes="36px" className="object-cover" />
          </span>
          <span className="min-w-0 flex-1">
            <span className="label block truncate">{product.name}</span>
            <span className="text-[12px] text-muted">{formatNaira(product.price)}</span>
          </span>
          <span aria-hidden>→</span>
        </Link>
      </div>
    </article>
  );
}
