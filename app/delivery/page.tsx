import type { Metadata } from "next";

export const metadata: Metadata = { title: "Delivery & Returns" };

// TODO(owner): confirm zones, fees and policy.
const sections = [
  ["Lagos", "1–3 working days by dispatch rider. Fee depends on your area and is confirmed with your order."],
  ["Nationwide", "3–7 working days via courier to any state in Nigeria."],
  ["Pickup", "Free pickup at our showroom on Ogunlana Drive, Surulere — we'll message you when it's ready."],
  ["Returns & exchanges", "Ready-to-wear items can be exchanged within 7 days if unworn with tags attached. Made-to-measure pieces are final sale, but we'll always adjust the fit."],
];

export default function DeliveryPage() {
  return (
    <section className="gutter mx-auto max-w-[900px] pt-10 pb-24 md:pt-16">
      <h1 className="display text-[clamp(44px,6vw,80px)]">Delivery & Returns</h1>
      <dl className="mt-12 border-t border-line">
        {sections.map(([t, d]) => (
          <div key={t} className="grid gap-2 border-b border-line py-6 md:grid-cols-[200px_1fr]">
            <dt className="label pt-1">{t}</dt>
            <dd className="text-[15px] leading-relaxed text-[#444]">{d}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
