import Link from "next/link";
import { Wordmark } from "@/components/brand";
import { NewsletterForm } from "@/components/newsletter-form";
import { site } from "@/lib/site";

const columns = [
  {
    title: "(Customer Care)",
    links: [
      { href: "/visit", label: "Visit the Showroom" },
      { href: "/made-to-measure", label: "Made to Measure" },
      { href: "/size-guide", label: "Size Guide" },
      { href: "/delivery", label: "Delivery & Returns" },
    ],
  },
  {
    title: "(Navigate)",
    links: [
      { href: "/shop", label: "Shop" },
      { href: "/brand", label: "Brand" },
      { href: "/reels", label: "Reels" },
      { href: "/journal", label: "Journal" },
    ],
  },
  {
    title: "(Follow)",
    links: [
      { href: site.socials.tiktok, label: "TikTok" },
      { href: site.socials.instagram, label: "Instagram" },
      { href: `https://wa.me/${site.phoneIntl}`, label: "WhatsApp" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="bg-ink text-white">
      <div className="gutter grid gap-12 pt-10 pb-6 md:grid-cols-[1fr_auto]">
        <div className="max-w-[320px]">
          <p className="label mb-6">Join the list for new drops</p>
          <NewsletterForm tone="dark" />
        </div>
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-3 sm:gap-16">
          {columns.map((col) => (
            <div key={col.title}>
              <p className="label mb-5 text-on-dark-muted">{col.title}</p>
              <ul className="space-y-1.5 text-[15px]">
                {col.links.map((l) => (
                  <li key={l.label}>
                    {l.href.startsWith("http") ? (
                      <a href={l.href} target="_blank" rel="noopener noreferrer" className="hover:opacity-60">
                        {l.label}
                      </a>
                    ) : (
                      <Link href={l.href} className="hover:opacity-60">
                        {l.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <div className="gutter flex flex-col gap-4 pb-4 md:flex-row md:items-end md:justify-between">
        <Wordmark className="-ml-[0.04em]" />
        <div className="label flex gap-4 pb-[0.6vw]">
          <span>
            {site.address.line1}, {site.address.line2}
          </span>
          <span>©2026</span>
        </div>
      </div>
    </footer>
  );
}
