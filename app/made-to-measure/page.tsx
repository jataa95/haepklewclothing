import type { Metadata } from "next";
import { Suspense } from "react";
import { MeasureForm, MeasureFormFromUrl } from "./measure-form";

export const metadata: Metadata = {
  title: "Made to Measure",
  description: "Have any HAEPKLEW piece cut to your measurements, in the colour you want.",
};

const steps = [
  ["01", "Choose a style", "Pick any piece from the shop, or send us a picture of what you have in mind."],
  ["02", "Send your measurements", "Use the form below, or visit the Surulere showroom and we'll measure you."],
  ["03", "We confirm & sew", "We confirm fabric, price and date on WhatsApp, then cut and sew it in-house."],
];

export default function MadeToMeasurePage() {
  return (
    <section className="gutter pt-10 pb-24 md:pt-16">
      <div className="grid gap-6 md:grid-cols-2">
        <h1 className="display text-[clamp(52px,7vw,104px)]">
          Made to
          <br />
          Measure
        </h1>
        <p className="max-w-[440px] text-[16px] leading-snug md:pt-3">
          Every HAEPKLEW piece is sewn in our own workshop, so any style can be cut to your body — and in any colour of lace we can find.
        </p>
      </div>

      <ol className="mt-16 grid gap-8 border-t border-line pt-8 md:grid-cols-3">
        {steps.map(([n, title, text]) => (
          <li key={n}>
            <p className="font-mono text-[12px] text-muted">{n}</p>
            <p className="mt-2 text-[18px] tracking-[-0.02em]">{title}</p>
            <p className="mt-2 text-[14px] leading-relaxed text-[#555]">{text}</p>
          </li>
        ))}
      </ol>

      <div className="mt-20 grid gap-10 md:grid-cols-[1fr_1.4fr]">
        <div>
          <p className="label">(Request)</p>
          <p className="mt-3 max-w-[320px] text-[14px] leading-relaxed text-[#555]">
            Measurements in inches. Not sure? Leave them blank and we&apos;ll guide you on WhatsApp, or book a fitting at the showroom.
          </p>
        </div>
        <Suspense fallback={<MeasureForm />}>
          <MeasureFormFromUrl />
        </Suspense>
      </div>
    </section>
  );
}
