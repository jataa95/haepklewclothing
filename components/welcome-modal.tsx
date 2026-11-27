"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { NewsletterForm } from "./newsletter-form";

const SEEN_KEY = "hw-welcome-seen";

export function WelcomeModal() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let seen = false;
    try {
      seen = localStorage.getItem(SEEN_KEY) === "1";
    } catch {}
    if (seen) return;
    const t = setTimeout(() => setOpen(true), 6000);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && dismiss();
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  function dismiss() {
    setOpen(false);
    try {
      localStorage.setItem(SEEN_KEY, "1");
    } catch {}
  }

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/55 p-4" onClick={dismiss}>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="welcome-title"
        onClick={(e) => e.stopPropagation()}
        className="relative grid w-full max-w-[600px] bg-white sm:grid-cols-[45%_1fr]"
      >
        <div className="relative aspect-[16/9] bg-tile sm:aspect-auto">
          <Image src="/media/products/rail-2.webp" alt="" fill sizes="(min-width: 640px) 270px, 100vw" className="object-cover" />
        </div>
        <div className="flex flex-col justify-center gap-5 p-8 sm:p-12">
          <p className="label">Welcome to HAEPKLEW</p>
          <h2 id="welcome-title" className="text-[24px] leading-tight tracking-[-0.03em]">
            Be first to see new lace drops.
          </h2>
          <NewsletterForm cta="Join" />
        </div>
        <button onClick={dismiss} aria-label="Close" className="label absolute top-3 right-3 bg-white px-2 py-1 hover:opacity-60">
          Close
        </button>
      </div>
    </div>
  );
}
