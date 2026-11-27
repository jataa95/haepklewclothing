"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Logo } from "@/components/brand";
import { useCart } from "@/components/cart/cart-context";
import { categories } from "@/lib/catalog";

const nav = [
  { href: "/brand", label: "Brand" },
  { href: "/reels", label: "Reels" },
  { href: "/journal", label: "Journal" },
  { href: "/visit", label: "Visit" },
];

const shopLinks = [
  { href: "/shop", label: "All" },
  ...categories.map((c) => ({ href: `/shop/${c.slug}`, label: c.name })),
  { href: "/shop/new", label: "New" },
  { href: "/made-to-measure", label: "Made to Measure" },
];

export function Header() {
  const { count, open } = useCart();
  const [shopOpen, setShopOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
  }, [mobileOpen]);

  const closeAll = () => {
    setShopOpen(false);
    setMobileOpen(false);
  };

  return (
    <header
      className="sticky top-0 z-40 border-b border-line bg-white"
      onMouseLeave={() => {
        closeTimer.current = setTimeout(() => setShopOpen(false), 120);
      }}
      onMouseEnter={() => clearTimeout(closeTimer.current)}
    >
      <div className="gutter relative grid h-[60px] grid-cols-[1fr_auto_1fr] items-center">
        {/* Left: desktop nav */}
        <nav className="hidden items-center gap-5 text-[14px] md:flex" aria-label="Main">
          <button
            className={`underline-offset-[6px] hover:underline ${shopOpen ? "underline" : ""}`}
            aria-expanded={shopOpen}
            aria-controls="shop-menu"
            onMouseEnter={() => setShopOpen(true)}
            onClick={() => setShopOpen((v) => !v)}
          >
            Shop
          </button>
          {nav.map((n) => (
            <Link key={n.href} href={n.href} className="underline-offset-[6px] hover:underline" onClick={closeAll}>
              {n.label}
            </Link>
          ))}
        </nav>
        <Link
          href="/"
          aria-label="HAEPKLEW home"
          onClick={closeAll}
          className="col-start-1 row-start-1 justify-self-start md:col-start-2 md:justify-self-center"
        >
          <Logo />
        </Link>

        <div className="col-start-3 row-start-1 flex items-center justify-end gap-6 text-[14px]">
          <Link href="/made-to-measure" className="hidden underline-offset-[6px] hover:underline lg:inline">
            Made to Measure
          </Link>
          <button onClick={open} className="label tracking-normal">
            Cart (<span className="font-mono font-normal">{count}</span>)
          </button>
          <button
            className="flex h-8 w-6 flex-col justify-center gap-[5px] md:hidden"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((v) => !v)}
          >
            <span className={`h-px w-full bg-ink transition-transform ${mobileOpen ? "translate-y-[3px] rotate-45" : ""}`} />
            <span className={`h-px w-full bg-ink transition-transform ${mobileOpen ? "-translate-y-[3px] -rotate-45" : ""}`} />
          </button>
        </div>
      </div>

      {/* Desktop shop dropdown */}
      <div
        id="shop-menu"
        className={`absolute inset-x-0 top-full hidden overflow-hidden border-b border-line bg-white transition-[max-height,opacity] duration-300 ease-out-soft md:block ${shopOpen ? "max-h-96 opacity-100" : "pointer-events-none max-h-0 opacity-0"}`}
      >
        <ul className="gutter flex flex-col gap-3 py-6 text-[14px]">
          {shopLinks.map((l) => (
            <li key={l.href}>
              <Link href={l.href} onClick={closeAll} className="underline-offset-[6px] hover:underline">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>

      {/* Mobile menu */}
      <div
        className={`fixed inset-x-0 top-[60px] bottom-0 overflow-y-auto bg-white transition-opacity duration-300 md:hidden ${mobileOpen ? "opacity-100" : "pointer-events-none opacity-0"}`}
      >
        <nav className="gutter flex flex-col py-6" aria-label="Mobile">
          <p className="label mb-3 text-muted">(Shop)</p>
          {shopLinks.map((l) => (
            <Link key={l.href} href={l.href} onClick={closeAll} className="py-1.5 text-[28px] tracking-[-0.03em]">
              {l.label}
            </Link>
          ))}
          <p className="label mt-8 mb-3 text-muted">(Navigate)</p>
          {nav.map((n) => (
            <Link key={n.href} href={n.href} onClick={closeAll} className="py-1.5 text-[28px] tracking-[-0.03em]">
              {n.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
