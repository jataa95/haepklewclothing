import type { Metadata } from "next";
import Image from "next/image";
import { InViewVideo } from "@/components/in-view-video";
import { NewsletterBand } from "@/components/newsletter-band";

export const metadata: Metadata = { title: "Brand" };

// TODO(owner): founder name, photo and story are placeholders.
export default function BrandPage() {
  return (
    <>
      <section className="gutter pt-10 md:pt-16">
        <h1 className="display text-[clamp(52px,7vw,104px)]">Our Brand</h1>
        <div className="mt-6 grid gap-6 md:grid-cols-[1.6fr_1fr] md:items-end md:gap-4">
          <div className="relative aspect-[4/3] overflow-hidden bg-ink md:aspect-[16/11]">
            <Image src="/media/products/wine-3.webp" alt="HAEPKLEW in the Surulere showroom" fill sizes="(min-width: 768px) 60vw, 100vw" preload className="object-cover object-top" />
          </div>
          <div>
            <p className="mb-4 text-[13px]">(Meet the Designer)</p>
            <p className="text-[clamp(18px,1.6vw,22px)] leading-snug tracking-[-0.02em]">
              HAEPKLEW started with a sewing machine and an eye for colour. Today it&apos;s a showroom and workshop on Ogunlana Drive, dressing
              Lagos in eyelet lace, jalabias and denim — every piece cut and sewn in-house.
            </p>
          </div>
        </div>
      </section>

      <section className="gutter py-28 text-center md:py-40">
        <p className="display text-[clamp(48px,7vw,100px)]">
          (Based)
          <br />
          Surulere, Lagos
        </p>
      </section>

      <section className="gutter grid gap-6 pb-24 md:grid-cols-[1fr_1.6fr_0.8fr] md:gap-4">
        <div>
          <h2 className="text-[20px] leading-tight tracking-[-0.02em]">Made by hand, fitted in person.</h2>
          <div className="mt-6 grid grid-cols-2 gap-4 text-[13px] leading-relaxed text-[#444]">
            <p>We choose every lace by eye and in daylight, so the colour you see on the rail is the colour you wear.</p>
            <p>Because we sew it ourselves, we can adjust any piece, or make it from scratch to your measurements.</p>
          </div>
        </div>
        <figure>
          <div className="relative aspect-[4/5] overflow-hidden bg-tile">
            <InViewVideo src="/media/video/craft.mp4" poster="/media/video/craft.jpg" label="Finishing a jalabia" className="h-full w-full object-cover" />
          </div>
          <figcaption className="mt-2 text-[13px]">(Sewn in-house)</figcaption>
        </figure>
        <figure className="md:self-start">
          <div className="relative aspect-[4/5] overflow-hidden bg-tile">
            <Image src="/media/products/rail-3.webp" alt="Eyelet lace close-up" fill sizes="(min-width: 768px) 25vw, 100vw" className="object-cover" />
          </div>
          <figcaption className="mt-2 text-[13px]">(Eyelet lace)</figcaption>
        </figure>
      </section>

      <NewsletterBand />
    </>
  );
}
