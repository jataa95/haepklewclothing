"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect } from "react";
import { itemKey, useCart } from "./cart-context";
import { formatNaira } from "@/lib/format";
import { orderMessage, whatsappLink } from "@/lib/whatsapp";

export function CartDrawer() {
  const { items, isOpen, close, subtotal, setQuantity, remove } = useCart();

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [isOpen, close]);

  const waHref = whatsappLink(
    orderMessage(
      items.map((i) => ({
        name: i.name,
        colour: i.colourName,
        size: i.size,
        quantity: i.quantity,
        unitPrice: i.unitPrice,
      })),
    ),
  );

  return (
    <div className={`fixed inset-0 z-50 ${isOpen ? "" : "pointer-events-none"}`} aria-hidden={!isOpen}>
      <div
        onClick={close}
        className={`absolute inset-0 bg-black/40 transition-opacity duration-300 ${isOpen ? "opacity-100" : "opacity-0"}`}
      />
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Shopping bag"
        className={`absolute top-0 right-0 flex h-full w-full max-w-[420px] flex-col bg-white transition-transform duration-300 ease-out-soft ${isOpen ? "translate-x-0" : "translate-x-full"}`}
      >
        <div className="gutter flex h-[60px] items-center justify-between border-b border-line">
          <p className="label">
            Bag (<span className="font-mono">{items.length}</span>)
          </p>
          <button onClick={close} className="label hover:opacity-60" aria-label="Close bag">
            Close
          </button>
        </div>

        {items.length === 0 ? (
          <div className="gutter flex flex-1 flex-col items-start justify-center gap-4">
            <p className="text-xl">Your bag is empty.</p>
            <Link href="/shop" onClick={close} className="btn btn-ink">
              Shop the collection
            </Link>
          </div>
        ) : (
          <>
            <ul className="flex-1 divide-y divide-line overflow-y-auto">
              {items.map((i) => {
                const key = itemKey(i);
                return (
                  <li key={key} className="gutter flex gap-4 py-4">
                    <Link href={`/p/${i.productSlug}?c=${i.colourId}`} onClick={close} className="relative aspect-[4/5] w-20 shrink-0 bg-tile">
                      <Image src={i.image} alt="" fill sizes="80px" className="object-cover" />
                    </Link>
                    <div className="flex flex-1 flex-col">
                      <div className="flex justify-between gap-2">
                        <p className="label">{i.name}</p>
                        <p className="text-[13px]">{formatNaira(i.unitPrice * i.quantity)}</p>
                      </div>
                      <p className="mt-1 text-[13px] text-muted">
                        {i.colourName} · Size {i.size}
                      </p>
                      <div className="mt-auto flex items-center justify-between">
                        <div className="flex items-center gap-3 font-mono text-[13px]">
                          <button aria-label="Decrease quantity" onClick={() => setQuantity(key, i.quantity - 1)} className="px-1">−</button>
                          <span aria-live="polite">{i.quantity}</span>
                          <button aria-label="Increase quantity" onClick={() => setQuantity(key, i.quantity + 1)} className="px-1">+</button>
                        </div>
                        <button onClick={() => remove(key)} className="text-[12px] text-muted underline underline-offset-2 hover:text-ink">
                          Remove
                        </button>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
            <div className="gutter space-y-3 border-t border-line py-5">
              <div className="flex justify-between">
                <p className="label">Subtotal</p>
                <p>{formatNaira(subtotal)}</p>
              </div>
              <p className="text-[12px] text-muted">Delivery is calculated on confirmation. Pickup in Surulere is free.</p>
              <a href={waHref} target="_blank" rel="noopener noreferrer" className="btn btn-ink w-full">
                Checkout on WhatsApp
              </a>
              <button disabled className="btn btn-outline w-full" title="Paystack checkout is coming in phase 2">
                Pay by card / transfer — coming soon
              </button>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
