import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { formatPostDate, posts, type Post } from "@/lib/journal";

export const metadata: Metadata = { title: "Journal" };

function PostCard({ post, large }: { post: Post; large?: boolean }) {
  return (
    <Link href={`/journal/${post.slug}`} className="group block">
      <div className={`relative overflow-hidden bg-tile ${large ? "aspect-[4/3]" : "aspect-[4/3]"}`}>
        <Image src={post.cover} alt="" fill sizes={large ? "(min-width: 768px) 50vw, 100vw" : "(min-width: 768px) 25vw, 100vw"} className="object-cover transition-transform duration-700 group-hover:scale-[1.02]" />
      </div>
      <div className="mt-3 flex items-start justify-between gap-4">
        <h2 className="text-[15px] leading-tight">{post.title}</h2>
        <span aria-hidden className="transition-transform group-hover:translate-x-1">→</span>
      </div>
      <p className="mt-1.5 font-mono text-[11px] text-[#666]">{formatPostDate(post.date)}</p>
    </Link>
  );
}

export default function JournalPage() {
  const [featured, ...rest] = posts;
  return (
    <section className="gutter pt-10 pb-24 md:pt-16">
      <h1 className="display text-[clamp(52px,7vw,104px)]">Journal</h1>
      <p className="mt-14 mb-4 text-[22px] tracking-[-0.02em]">(Featured)</p>
      <div className="grid gap-x-2 gap-y-10 md:grid-cols-4">
        <div className="md:col-span-2">
          <PostCard post={featured} large />
        </div>
        {rest.map((p) => (
          <PostCard key={p.slug} post={p} />
        ))}
      </div>
    </section>
  );
}
