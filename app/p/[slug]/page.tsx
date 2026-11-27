import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { getCategory, getProduct, products, related } from "@/lib/catalog";
import { site } from "@/lib/site";
import { ProductView, ProductViewFromUrl } from "@/components/product/product-view";
import { ProductCard } from "@/components/product/product-card";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/p/[slug]">): Promise<Metadata> {
  const product = getProduct((await params).slug);
  if (!product) return {};
  return {
    title: product.name,
    description: product.description,
    openGraph: { images: [product.colourways[0].images[0]] },
  };
}

export default async function ProductPage({ params }: PageProps<"/p/[slug]">) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();
  const category = getCategory(product.category)!;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    image: product.colourways.flatMap((c) => c.images),
    brand: { "@type": "Brand", name: site.legalName },
    offers: {
      "@type": "Offer",
      priceCurrency: "NGN",
      price: product.price,
      availability: "https://schema.org/InStock",
    },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <nav aria-label="Breadcrumb" className="gutter label pt-8 pb-4 text-[#555] md:pt-14">
        <Link href="/" className="hover:text-ink">
          Home
        </Link>
        <span className="mx-2 font-normal">/</span>
        <Link href={`/shop/${category.slug}`} className="hover:text-ink">
          {category.name}
        </Link>
      </nav>

      <Suspense fallback={<ProductView product={product} category={category} />}>
        <ProductViewFromUrl product={product} category={category} />
      </Suspense>

      <section className="py-16 md:py-24">
        <h2 className="gutter mb-6 text-[22px] tracking-[-0.03em]">You may also like</h2>
        <div className="gutter grid grid-cols-2 gap-x-2 gap-y-10 lg:grid-cols-3">
          {related(product).map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      </section>
    </>
  );
}
