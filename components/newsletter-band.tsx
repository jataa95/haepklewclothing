import Image from "next/image";
import { NewsletterForm } from "./newsletter-form";

export function NewsletterBand() {
  return (
    <section className="relative isolate overflow-hidden bg-ink text-white">
      <Image src="/media/products/wine-2.webp" alt="" fill sizes="100vw" className="-z-10 object-cover opacity-35" />
      <div className="gutter mx-auto grid max-w-[1100px] gap-8 py-28 md:grid-cols-2 md:items-center md:py-36">
        <h2 className="display text-[clamp(36px,4.5vw,56px)]">Get in on the next drop</h2>
        <div>
          <p className="label mb-4">New lace, first access</p>
          <NewsletterForm tone="dark" />
        </div>
      </div>
    </section>
  );
}
