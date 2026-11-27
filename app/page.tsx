import Image from "next/image";
import Link from "next/link";
import { getProduct, products } from "@/lib/catalog";
import { Hero } from "@/components/home/hero";
import { TryOns } from "@/components/home/tryons";
import { InViewVideo } from "@/components/in-view-video";
import { ProductCard } from "@/components/product/product-card";
import { VisitCta } from "@/components/visit-cta";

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
      <Hero />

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

      <TryOns />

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

      <VisitCta />
    </>
  );
}
