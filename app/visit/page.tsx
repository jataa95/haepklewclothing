import type { Metadata } from "next";
import Image from "next/image";
import { site } from "@/lib/site";
import { WhatsAppForm } from "@/components/whatsapp-form";

export const metadata: Metadata = { title: "Visit & Contact" };

export default function VisitPage() {
  return (
    <section className="grid md:min-h-[calc(100svh-60px)] md:grid-cols-[1fr_1fr]">
      <div className="gutter flex flex-col justify-center py-14 md:py-20">
        <h1 className="display text-[clamp(52px,7vw,96px)]">Visit</h1>
        <div className="mt-12 max-w-[520px]">
          <WhatsAppForm
            intro="Hi HAEPKLEW,"
            submitLabel="SEND"
            fields={[
              { name: "name", label: "Name", placeholder: "Your name", required: true, span: 1 },
              { name: "visit", label: "Visiting on", type: "date", span: 1 },
              { name: "message", label: "Message", placeholder: "Your message", type: "textarea", required: true },
            ]}
          />
        </div>
        <div className="mt-16 grid max-w-[520px] grid-cols-2 gap-6">
          <div>
            <p className="label mb-3">(Showroom)</p>
            <p className="text-[15px] leading-snug">
              {site.address.line1}
              <br />
              {site.address.line2}
            </p>
            {/* TODO(owner): confirm opening hours */}
            <p className="mt-2 text-[13px] text-muted">Mon–Sat, 10:00–19:00</p>
          </div>
          <div>
            <p className="label mb-3">(Phone / WhatsApp)</p>
            <a href={`tel:+${site.phoneIntl}`} className="text-[15px] hover:opacity-60">
              {site.phoneDisplay}
            </a>
          </div>
        </div>
      </div>
      <div className="relative min-h-[60vh] bg-tile">
        <Image src="/media/products/mint-1.webp" alt="Inside the HAEPKLEW showroom" fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
      </div>
    </section>
  );
}
