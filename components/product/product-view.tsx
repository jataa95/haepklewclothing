"use client";

import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useRef, useState } from "react";
import type { Category, Product } from "@/lib/catalog";
import { formatNaira } from "@/lib/format";
import { orderMessage, whatsappLink } from "@/lib/whatsapp";
import { useCart } from "@/components/cart/cart-context";
import { InViewVideo } from "@/components/in-view-video";
import { WhatsAppIcon } from "@/components/layout/whatsapp-fab";

type Props = { product: Product; category: Category };

/** Reads ?c=<colour> — must render inside <Suspense>. */
export function ProductViewFromUrl(props: Props) {
  const c = useSearchParams().get("c");
  const initial = props.product.colourways.find((cw) => cw.id === c)?.id;
  return <ProductView {...props} initialColour={initial} />;
}

export function ProductView({ product, category, initialColour }: Props & { initialColour?: string }) {
  const [colourId, setColourId] = useState(initialColour ?? product.colourways[0].id);
  const [size, setSize] = useState<string | null>(null);
  const [sizeError, setSizeError] = useState(false);
  const { add } = useCart();

  const colour = product.colourways.find((c) => c.id === colourId) ?? product.colourways[0];

  function chooseColour(id: string) {
    setColourId(id);
    const url = new URL(window.location.href);
    url.searchParams.set("c", id);
    window.history.replaceState(null, "", url);
  }

  function requireSize() {
    if (size) return true;
    setSizeError(true);
    return false;
  }

  function addToBag() {
    if (!requireSize() || !size) return;
    add({
      productSlug: product.slug,
      name: product.name,
      colourId: colour.id,
      colourName: colour.name,
      size,
      unitPrice: product.price,
      image: colour.images[0],
    });
  }

  function orderOnWhatsApp() {
    if (!requireSize() || !size) return;
    const msg = orderMessage([
      { name: product.name, colour: colour.name, size, quantity: 1, unitPrice: product.price, url: window.location.href },
    ]);
    window.open(whatsappLink(msg), "_blank", "noopener");
  }

  // Lead with the photo; the try-on video sits second (its poster frame is rarely the best shot).
  const [lead, ...restImages] = colour.images.map((src) => ({ kind: "image" as const, src }));
  const media: Media[] = [lead, ...(colour.video ? [{ kind: "video" as const, ...colour.video }] : []), ...restImages];

  return (
    <div className="gutter grid gap-6 pb-16 md:grid-cols-[2fr_1fr] md:gap-4">
      <Gallery key={colour.id} media={media} alt={`${product.name} in ${colour.name}`} />

      <div className="md:sticky md:top-[76px] md:self-start">
        <h1 className="text-[22px] leading-tight tracking-[-0.03em] md:text-[26px]">{product.name}</h1>
        <p className="mt-1 text-[14px]">{formatNaira(product.price)}</p>
        {product.isSet && <p className="mt-1 text-[12px] text-muted">Top + trouser set</p>}

        {/* Colour */}
        <fieldset className="mt-8">
          <legend className="label mb-3">
            Colour <span className="font-normal text-muted normal-case">— {colour.name}</span>
          </legend>
          <div className="flex flex-wrap gap-2">
            {product.colourways.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => chooseColour(c.id)}
                aria-pressed={c.id === colour.id}
                aria-label={c.name}
                title={c.name}
                className={`h-8 w-8 rounded-full p-[3px] ring-1 transition ${c.id === colour.id ? "ring-ink" : "ring-transparent hover:ring-line"}`}
              >
                <span className="block h-full w-full rounded-full ring-1 ring-black/10" style={{ background: c.hex }} />
              </button>
            ))}
          </div>
        </fieldset>

        {/* Size */}
        <fieldset className="mt-6">
          <div className="mb-3 flex items-center justify-between">
            <legend className="label">Size</legend>
            <Link href="/size-guide" className="text-[12px] text-muted underline underline-offset-2 hover:text-ink">
              Size guide
            </Link>
          </div>
          <div className="grid grid-cols-5 gap-1.5">
            {product.sizes.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => {
                  setSize(s);
                  setSizeError(false);
                }}
                aria-pressed={size === s}
                className={`h-11 rounded-[4px] border text-[13px] transition-colors ${size === s ? "border-ink bg-ink text-white" : "border-line bg-tile hover:border-ink"}`}
              >
                {s}
              </button>
            ))}
          </div>
          {sizeError && (
            <p role="alert" className="mt-2 text-[12px] text-[#b42318]">
              Please choose a size.
            </p>
          )}
        </fieldset>

        <div className="mt-6 grid gap-2">
          <button onClick={addToBag} disabled={colour.soldOut} className="btn btn-ink w-full">
            {colour.soldOut ? "Out of stock" : "Add to bag"}
          </button>
          <button onClick={orderOnWhatsApp} className="btn btn-outline w-full">
            <WhatsAppIcon className="h-4 w-4" /> Order on WhatsApp
          </button>
        </div>

        <div className="mt-8 border-t border-line">
          <Accordion title="Description" defaultOpen>
            {product.description}
          </Accordion>
          <Accordion title="Fabric & care">{product.fabric}</Accordion>
          <Accordion title="Size & fit">{product.fit}</Accordion>
          {product.madeToMeasure && (
            <Accordion title="Made to measure">
              Want it cut to your exact measurements, or in a colour you don&apos;t see?{" "}
              <Link href={`/made-to-measure?ref=${product.slug}`} className="underline underline-offset-2">
                Request a made-to-measure {product.name.toLowerCase()}
              </Link>
              .
            </Accordion>
          )}
          <Accordion title="Delivery & returns">
            Lagos delivery in 1–3 working days; nationwide 3–7 days. Free pickup at our Surulere showroom. Ready-to-wear items can be
            exchanged within 7 days if unworn with tags. Made-to-measure pieces are final sale.
          </Accordion>
        </div>
        <p className="label mt-6 text-muted">
          <Link href={`/shop/${category.slug}`} className="hover:text-ink">
            ← More {category.name}
          </Link>
        </p>
      </div>
    </div>
  );
}

function Accordion({ title, children, defaultOpen }: { title: string; children: React.ReactNode; defaultOpen?: boolean }) {
  return (
    <details className="group border-b border-line" open={defaultOpen}>
      <summary className="label flex cursor-pointer list-none items-center justify-between py-4 [&::-webkit-details-marker]:hidden">
        {title}
        <svg viewBox="0 0 12 12" className="h-3 w-3 transition-transform duration-300 group-open:rotate-180" aria-hidden>
          <path d="M1.5 4l4.5 4 4.5-4" fill="none" stroke="currentColor" strokeWidth="1.2" />
        </svg>
      </summary>
      <div className="pb-5 text-[14px] leading-relaxed text-[#444]">{children}</div>
    </details>
  );
}

type Media = { kind: "image"; src: string } | { kind: "video"; src: string; poster: string };

function Gallery({ media, alt }: { media: Media[]; alt: string }) {
  const track = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);

  function go(i: number) {
    const el = track.current;
    if (!el) return;
    const next = Math.max(0, Math.min(media.length - 1, i));
    el.scrollTo({ left: next * el.clientWidth, behavior: "smooth" });
  }

  const item = (m: Media, i: number, sizes: string) => (
    <div key={`${m.src}-${i}`} className="relative aspect-[4/5] w-full shrink-0 snap-start overflow-hidden bg-tile">
      {m.kind === "video" ? (
        <InViewVideo src={m.src} poster={m.poster} label={`${alt} — try-on video`} className="h-full w-full object-cover" />
      ) : (
        <Image src={m.src} alt={i === 0 ? alt : ""} fill sizes={sizes} preload={i === 0} className="object-cover" />
      )}
    </div>
  );

  return (
    <div>
      {/* Mobile: swipe carousel */}
      <div className="relative -mx-4 md:hidden">
        <div
          ref={track}
          className="flex snap-x snap-mandatory overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          onScroll={(e) => setIndex(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))}
        >
          {media.map((m, i) => item(m, i, "100vw"))}
        </div>
        {media.length > 1 && (
          <>
            <button aria-label="Previous image" onClick={() => go(index - 1)} className="absolute top-1/2 left-3 h-9 w-9 -translate-y-1/2 bg-white/80 text-[16px]">
              ←
            </button>
            <button aria-label="Next image" onClick={() => go(index + 1)} className="absolute top-1/2 right-3 h-9 w-9 -translate-y-1/2 bg-white/80 text-[16px]">
              →
            </button>
            <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-1.5 rounded-full bg-white/80 px-2 py-1.5">
              {media.map((_, i) => (
                <span key={i} className={`h-1.5 w-1.5 rounded-full ${i === index ? "bg-ink" : "bg-ink/25"}`} />
              ))}
            </div>
          </>
        )}
      </div>

      {/* Desktop: 2-column media grid */}
      <div className="hidden grid-cols-2 gap-1 md:grid">{media.map((m, i) => item(m, i, "33vw"))}</div>
    </div>
  );
}
