import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Size Guide" };

// TODO(owner): replace with HAEPKLEW's own measurements.
const rows = [
  ["S", "36–38", "30–32", "17"],
  ["M", "38–40", "32–34", "18"],
  ["L", "40–42", "34–36", "19"],
  ["XL", "42–44", "36–38", "20"],
  ["XXL", "44–46", "38–40", "21"],
];

export default function SizeGuidePage() {
  return (
    <section className="gutter mx-auto max-w-[900px] pt-10 pb-24 md:pt-16">
      <h1 className="display text-[clamp(44px,6vw,80px)]">Size Guide</h1>
      <p className="mt-6 max-w-[520px] text-[15px] leading-relaxed text-[#555]">
        Body measurements in inches. Between sizes? Size up for a relaxed fit — or{" "}
        <Link href="/made-to-measure" className="text-ink underline underline-offset-2">
          have it made to measure
        </Link>
        .
      </p>
      <table className="mt-10 w-full text-left text-[14px]">
        <thead>
          <tr className="label border-b border-ink">
            <th className="py-3">Size</th>
            <th className="py-3">Chest</th>
            <th className="py-3">Waist</th>
            <th className="py-3">Shoulder</th>
          </tr>
        </thead>
        <tbody className="font-mono text-[13px]">
          {rows.map((r) => (
            <tr key={r[0]} className="border-b border-line">
              {r.map((c, i) => (
                <td key={i} className="py-3">
                  {c}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <p className="mt-6 text-[13px] text-muted">Denim is sized by waist in inches (30–38).</p>
    </section>
  );
}
