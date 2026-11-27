import Link from "next/link";
import { categories } from "@/lib/catalog";

const tabs = [
  { slug: "all", href: "/shop", label: "All" },
  ...categories.map((c) => ({ slug: c.slug, href: `/shop/${c.slug}`, label: c.name })),
  { slug: "new", href: "/shop/new", label: "New" },
];

export function ShopHeader({ title, blurb, active }: { title: string; blurb: string; active: string }) {
  return (
    <section className="gutter pt-10 pb-6 md:pt-16">
      <div className="grid gap-6 md:grid-cols-[1fr_1fr] md:items-start">
        <h1 className="display text-[clamp(52px,7vw,104px)]">{title}</h1>
        <p className="max-w-[440px] text-[16px] leading-snug md:pt-3">{blurb}</p>
      </div>
      <nav aria-label="Categories" className="-mx-4 mt-10 overflow-x-auto px-4 md:mt-14">
        <ul className="flex gap-5 whitespace-nowrap text-[15px] md:justify-end">
          {tabs.map((t) => (
            <li key={t.slug}>
              <Link
                href={t.href}
                aria-current={active === t.slug ? "page" : undefined}
                className={active === t.slug ? "text-ink" : "text-muted transition-colors hover:text-ink"}
              >
                {t.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </section>
  );
}
