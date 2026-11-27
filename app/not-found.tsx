import Link from "next/link";

export default function NotFound() {
  return (
    <section className="gutter flex min-h-[60vh] flex-col items-start justify-center gap-6 py-24">
      <p className="label">(404)</p>
      <h1 className="display text-[clamp(44px,6vw,88px)]">This page has left the rail.</h1>
      <Link href="/shop" className="btn btn-ink">
        Back to the shop
      </Link>
    </section>
  );
}
