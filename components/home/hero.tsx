import Image from "next/image";
import Link from "next/link";
import { LagosClock } from "@/components/lagos-clock";
import { categories } from "@/lib/catalog";
import { site } from "@/lib/site";

const quickLinks = [...categories.map((c) => ({ href: `/shop/${c.slug}`, label: c.name })), { href: "/shop/new", label: "New in" }];

/**
 * Full-height hero. On mobile the portrait try-on video fills the screen; on desktop it plays
 * uncropped at full height on the right, over a blurred copy of its own poster.
 */
export function Hero() {
  return (
    <section className="relative isolate h-[calc(100svh-60px)] min-h-[600px] overflow-hidden bg-ink text-white">
      {/* Desktop backdrop: blurred poster */}
      <Image
        src="/media/video/hero-wine.jpg"
        alt=""
        fill
        sizes="100vw"
        preload
        className="-z-30 hidden scale-110 object-cover opacity-45 blur-2xl md:block"
      />

      {/* Video: full-bleed on mobile, full-height portrait panel on desktop */}
      <div className="absolute inset-0 -z-20 md:inset-auto md:top-0 md:right-[5vw] md:aspect-[720/1180] md:h-full">
        <video
          src="/media/video/hero-wine.mp4"
          poster="/media/video/hero-wine.jpg"
          autoPlay
          muted
          loop
          playsInline
          aria-label="Wearing the wine Patterned Lace Senator Set in the HAEPKLEW showroom"
          className="h-full w-full object-cover"
        />
        <Link
          href="/p/patterned-lace-senator-set"
          className="group absolute right-4 bottom-4 left-4 hidden items-center justify-between bg-white/95 px-4 py-3 text-ink backdrop-blur md:flex"
        >
          <span>
            <span className="label block text-muted">(Now wearing)</span>
            <span className="mt-0.5 block text-[13px]">Patterned Lace Senator Set — Wine</span>
          </span>
          <span aria-hidden className="transition-transform group-hover:translate-x-1">
            →
          </span>
        </Link>
      </div>

      {/* Legibility gradients */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/85 via-black/20 to-black/10 md:bg-gradient-to-r md:from-black/75 md:via-black/30 md:to-transparent" />

      <div className="gutter flex h-full flex-col justify-end pb-10 md:max-w-[58vw] md:justify-center md:pb-0 md:pl-[4vw]">
        <p className="label mb-5 text-white/75">(Designed &amp; sewn in Surulere, Lagos)</p>
        <h1 className="display text-[clamp(52px,7.6vw,128px)]">
          Fits that
          <br />
          look expensive.
        </h1>
        <p className="mt-6 max-w-[420px] text-[16px] leading-snug text-white/80">
          Senator sets, jalabias, denim and streetwear — ready to wear, or cut to your measurements in our own workshop.
        </p>
        <div className="mt-8 flex flex-wrap gap-2">
          <Link href="/shop" className="btn bg-white text-ink hover:bg-white/85">
            Shop the collection
          </Link>
          <Link href="/made-to-measure" className="btn border border-white/60 text-white hover:bg-white hover:text-ink">
            Made to measure
          </Link>
        </div>
        <ul className="mt-10 hidden flex-wrap gap-x-6 gap-y-2 md:flex">
          {quickLinks.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="label text-white/70 transition-colors hover:text-white">
                {l.label} →
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-8 flex items-center gap-3 text-white/60 md:absolute md:bottom-6 md:left-[calc(16px+4vw)] md:mt-0">
          <LagosClock />
          <span className="label">· {site.address.line1}</span>
        </div>
      </div>
    </section>
  );
}
