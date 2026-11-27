import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/lib/catalog";
import { formatNaira } from "@/lib/format";

export function ProductCard({ product, sizes }: { product: Product; sizes?: string }) {
  const lead = product.colourways[0];
  const [first, second] = lead.images;
  const soldOut = product.colourways.every((c) => c.soldOut);

  return (
    <Link href={`/p/${product.slug}`} className="group block">
      <div className="relative aspect-[4/5] overflow-hidden bg-tile">
        <Image
          src={first}
          alt={`${product.name} in ${lead.name}`}
          fill
          sizes={sizes ?? "(min-width: 1024px) 33vw, 50vw"}
          className="object-cover transition-transform duration-700 ease-out-soft group-hover:scale-[1.02]"
        />
        {second && (
          <Image
            src={second}
            alt=""
            fill
            sizes={sizes ?? "(min-width: 1024px) 33vw, 50vw"}
            className="object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          />
        )}
        {product.isNew && <span className="label absolute top-3 left-3 bg-white px-1.5 py-0.5">New</span>}
        <span className="label absolute right-3 bottom-3 translate-y-2 bg-white/90 px-3 py-2 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
          {soldOut ? "Out of stock" : "View +"}
        </span>
      </div>
      <div className="mt-2.5 flex items-start justify-between gap-3">
        <p className="label">{product.name}</p>
        <p className="label shrink-0 font-medium">{formatNaira(product.price)}</p>
      </div>
      {product.colourways.length > 1 && (
        <div className="mt-2 flex items-center gap-1.5" aria-label={`${product.colourways.length} colours`}>
          {product.colourways.map((c) => (
            <span key={c.id} title={c.name} className="h-2.5 w-2.5 rounded-full ring-1 ring-black/10" style={{ background: c.hex }} />
          ))}
          <span className="ml-1 text-[11px] text-muted">{product.colourways.length} colours</span>
        </div>
      )}
    </Link>
  );
}

export function ProductGrid({ products }: { products: Product[] }) {
  if (products.length === 0) {
    return <p className="gutter py-24 text-center text-muted">Nothing here yet — new pieces are on the way.</p>;
  }
  return (
    <div className="gutter grid grid-cols-2 gap-x-2 gap-y-10 lg:grid-cols-3">
      {products.map((p) => (
        <ProductCard key={p.slug} product={p} />
      ))}
    </div>
  );
}
