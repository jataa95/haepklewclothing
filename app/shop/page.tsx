import type { Metadata } from "next";
import { products } from "@/lib/catalog";
import { ProductGrid } from "@/components/product/product-card";
import { ShopHeader } from "@/components/shop-header";
import { NewsletterBand } from "@/components/newsletter-band";

export const metadata: Metadata = { title: "Shop" };

export default function ShopPage() {
  return (
    <>
      <ShopHeader
        title="Shop"
        active="all"
        blurb="Senator sets, jalabias and denim — designed and sewn by HAEPKLEW in Surulere, Lagos."
      />
      <div className="pb-24">
        <ProductGrid products={products} />
      </div>
      <NewsletterBand />
    </>
  );
}
