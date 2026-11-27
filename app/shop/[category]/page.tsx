import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { categories, getCategory, newProducts, productsIn } from "@/lib/catalog";
import { ProductGrid } from "@/components/product/product-card";
import { ShopHeader } from "@/components/shop-header";
import { NewsletterBand } from "@/components/newsletter-band";

export function generateStaticParams() {
  return [...categories.map((c) => ({ category: c.slug })), { category: "new" }];
}

function resolve(slug: string) {
  if (slug === "new") return { title: "New", blurb: "Just landed on the rail.", items: newProducts() };
  const c = getCategory(slug);
  return c ? { title: c.name, blurb: c.blurb, items: productsIn(c.slug) } : null;
}

export async function generateMetadata({ params }: PageProps<"/shop/[category]">): Promise<Metadata> {
  const r = resolve((await params).category);
  return r ? { title: r.title, description: r.blurb } : {};
}

export default async function CategoryPage({ params }: PageProps<"/shop/[category]">) {
  const { category } = await params;
  const r = resolve(category);
  if (!r) notFound();

  return (
    <>
      <ShopHeader title={r.title} blurb={r.blurb} active={category} />
      <div className="pb-24">
        <ProductGrid products={r.items} />
      </div>
      <NewsletterBand />
    </>
  );
}
