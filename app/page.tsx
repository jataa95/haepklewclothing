import Image from "next/image";
import Link from "next/link";
import { getProduct, products, reels } from "@/lib/catalog";
import { LagosClock } from "@/components/lagos-clock";
import { InViewVideo } from "@/components/in-view-video";
import { ProductCard } from "@/components/product/product-card";
import { NewsletterBand } from "@/components/newsletter-band";

export default function Home() {
  const signature = getProduct("eyelet-lace-senator-set")!;
  const colourRail = [
    ...signature.colourways.map((c) => ({ slug: signature.slug, colour: c })),
    ...products
      .filter((p) => p.category === "senator" && p.slug !== signature.slug)
      .flatMap((p) => p.colourways.map((c) => ({ slug: p.slug, colour: c }))),
  ];

  return (
    <>
      {/* Hero */}
      <section className="relative isolate h-[calc(100svh-60px)] min-h-[520px] overflow-hidden bg-ink text-white">
        <video
          src="/media/video/hero.mp4"
          poster="/media/video/hero.jpg"
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 -z-10 h-full w-full object-cover opacity-70"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/70 via-black/10 to-black/20" />
        <div className="gutter flex h-full flex-col justify-end pb-16 md:pb-20">
          <p className="label mb-4">(New season) Eyelet lace</p>
          <h1 className="display max-w-[11ch] text-[clamp(48px,8.5vw,132px)]">Lace in every colour.</h1>
          <div className="mt-8 flex flex-wrap gap-2">
            <Link href="/shop/senator" className="btn bg-white text-ink hover:bg-white/85">
              Shop Senator & Lace
            </Link>
            <Link href="/made-to-measure" className="btn border border-white/60 text-white hover:bg-white hover:text-ink">
              Made to measure
            </Link>
          </div>
        </div>
        <LagosClock className="absolute bottom-5 left-1/2 -translate-x-1/2 text-white/70" />
      </section>

      {/* New in */}
      <section className="py-16 md:py-24">
        <div className="gutter mb-8 flex items-end justify-between">
          <h2 className="text-[26px] tracking-[-0.03em]">New in</h2>
          <Link href="/shop" className="label hover:opacity-60">
            View all →
          </Link>
        </div>
        <div className="gutter grid grid-cols-2 gap-x-2 gap-y-10 lg:grid-cols-3">
          {products.slice(0, 3).map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      </section>

      {/* Colour rail */}
      <section className="border-t border-line py-16 md:py-24">
        <div className="gutter mb-8 grid gap-4 md:grid-cols-2">
          <h2 className="display text-[clamp(40px,5vw,72px)]">
            One cut.
            <br />
            Every colour.
          </h2>
          <p className="max-w-[420px] text-[16px] leading-snug md:justify-self-end md:pt-2">
            Our senator sets come in {colourRail.length}+ shades of lace — and if yours isn&apos;t here, we&apos;ll sew it.
          </p>
        </div>
        <div className="flex snap-x gap-2 overflow-x-auto px-4 pb-2 [scrollbar-width:thin]">
          {colourRail.map(({ slug, colour }) => (
            <Link key={`${slug}-${colour.id}`} href={`/p/${slug}?c=${colour.id}`} className="group w-[56vw] shrink-0 snap-start sm:w-[300px]">
              <div className="relative aspect-[4/5] overflow-hidden bg-tile">
                <Image src={colour.images[0]} alt={`${colour.name} lace`} fill sizes="300px" className="object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
              </div>
              <p className="label mt-2.5 flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full ring-1 ring-black/10" style={{ background: colour.hex }} />
                {colour.name}
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* Reels */}
      <section className="bg-ink py-16 text-white md:py-24">
        <div className="gutter mb-8 flex items-end justify-between">
          <div>
            <p className="label mb-3 text-on-dark-muted">(As seen on TikTok)</p>
            <h2 className="text-[26px] tracking-[-0.03em]">Try-ons from the showroom</h2>
          </div>
          <Link href="/reels" className="label hover:opacity-60">
            All reels →
          </Link>
        </div>
        <div className="flex snap-x gap-2 overflow-x-auto px-4 pb-2">
          {reels.map((r) => (
            <Link key={r.id} href={`/p/${r.productSlug}`} className="group w-[62vw] shrink-0 snap-start sm:w-[280px]">
              <div className="relative aspect-[4/5] overflow-hidden bg-ink-2">
                <InViewVideo src={r.video.src} poster={r.video.poster} label={r.caption} className="h-full w-full object-cover" />
              </div>
              <p className="mt-2.5 text-[13px] text-on-dark-muted group-hover:text-white">{r.caption}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Craft */}
      <section className="gutter grid gap-6 py-16 md:grid-cols-2 md:items-center md:py-24">
        <div className="relative aspect-[4/5] overflow-hidden bg-tile md:max-w-[560px]">
          <InViewVideo src="/media/video/craft.mp4" poster="/media/video/craft.jpg" label="A jalabia being finished in the workshop" className="h-full w-full object-cover" />
        </div>
        <div className="max-w-[460px]">
          <p className="label mb-4">(Made in Surulere)</p>
          <h2 className="display text-[clamp(36px,4vw,56px)]">Cut, sewn and finished in our own workshop.</h2>
          <p className="mt-6 text-[16px] leading-snug text-[#444]">
            Every piece passes through our hands on Ogunlana Drive — which means we can alter it, make it to measure, or sew it in the colour you
            have in mind.
          </p>
          <Link href="/brand" className="btn btn-outline mt-8">
            Our story
          </Link>
        </div>
      </section>

      <NewsletterBand />
    </>
  );
}
