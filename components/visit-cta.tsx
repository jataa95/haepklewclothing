import Image from "next/image";
import Link from "next/link";
import { LagosClock } from "@/components/lagos-clock";
import { site } from "@/lib/site";
import { whatsappLink } from "@/lib/whatsapp";

const actions = [
  {
    href: "/visit",
    title: "Visit the showroom",
    sub: `${site.address.line1}, ${site.address.line2} · ${site.hours}`,
  },
  {
    href: whatsappLink("Hi HAEPKLEW, I'd like to place an order."),
    title: "Order on WhatsApp",
    sub: `Chat with us on ${site.phoneDisplay} — we deliver nationwide`,
    external: true,
  },
  {
    href: "/made-to-measure",
    title: "Made to measure",
    sub: "Your measurements, your colour, sewn in-house",
  },
];

/** Closing call to action that sits above the footer on most pages. */
export function VisitCta() {
  return (
    <section className="border-t border-line">
      <div className="gutter grid gap-10 py-20 md:grid-cols-[1.15fr_1fr] md:gap-4 md:py-28">
        <div className="flex flex-col">
          <p className="label">(Visit or order)</p>
          <h2 className="display mt-5 text-[clamp(40px,5.2vw,80px)]">
            Try it on in Surulere.
            <br />
            <span className="text-muted">Or order from anywhere.</span>
          </h2>

          <ul className="mt-12 border-t border-ink md:mt-auto md:max-w-[640px]">
            {actions.map((a, i) => {
              const inner = (
                <>
                  <span className="font-mono text-[12px] text-muted transition-colors group-hover:text-white/60">0{i + 1}</span>
                  <span>
                    <span className="block text-[clamp(20px,2vw,28px)] leading-tight tracking-[-0.03em]">{a.title}</span>
                    <span className="mt-1 block text-[13px] text-muted transition-colors group-hover:text-white/70">{a.sub}</span>
                  </span>
                  <span aria-hidden className="text-[20px] transition-transform duration-300 group-hover:translate-x-1">
                    {a.external ? "↗" : "→"}
                  </span>
                </>
              );
              const cls =
                "group grid grid-cols-[2.25rem_1fr_auto] items-center gap-3 border-b border-line py-5 transition-[background-color,color,padding] duration-300 hover:bg-ink hover:px-4 hover:text-white";
              return (
                <li key={a.title}>
                  {a.external ? (
                    <a href={a.href} target="_blank" rel="noopener noreferrer" className={cls}>
                      {inner}
                    </a>
                  ) : (
                    <Link href={a.href} className={cls}>
                      {inner}
                    </Link>
                  )}
                </li>
              );
            })}
          </ul>
        </div>

        <figure className="relative aspect-[4/5] overflow-hidden bg-tile md:aspect-auto md:min-h-[620px]">
          <Image
            src="/media/products/orange-1.webp"
            alt="A fitting in the HAEPKLEW showroom, Surulere"
            fill
            sizes="(min-width: 768px) 45vw, 100vw"
            className="object-cover"
          />
          <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 bg-gradient-to-t from-black/75 to-transparent p-5 pt-20 text-white">
            <span>
              <span className="label block text-white/70">(The showroom)</span>
              <span className="mt-1 block text-[15px]">
                {site.address.line1}, {site.address.line2}
              </span>
            </span>
            <LagosClock className="text-white/80" />
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
