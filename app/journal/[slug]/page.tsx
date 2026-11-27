import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { formatPostDate, getPost, posts } from "@/lib/journal";
import { NewsletterBand } from "@/components/newsletter-band";

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/journal/[slug]">): Promise<Metadata> {
  const post = getPost((await params).slug);
  return post ? { title: post.title, description: post.excerpt } : {};
}

export default async function PostPage({ params }: PageProps<"/journal/[slug]">) {
  const post = getPost((await params).slug);
  if (!post) notFound();

  return (
    <>
      <article className="pb-24">
        <header className="gutter mx-auto max-w-[1100px] pt-12 pb-10 md:pt-20">
          <p className="label font-mono font-normal">
            {formatPostDate(post.date)} / {post.readMins} mins
          </p>
          <h1 className="display mt-4 max-w-[14ch] text-[clamp(40px,5vw,64px)]">{post.title}</h1>
        </header>
        <div className="relative aspect-[16/9] max-h-[70vh] w-full bg-tile md:w-3/4">
          <Image src={post.cover} alt="" fill sizes="(min-width: 768px) 75vw, 100vw" preload className="object-cover" />
        </div>
        <div className="gutter mx-auto mt-10 grid max-w-[1100px] gap-8 md:grid-cols-[1fr_220px]">
          <div className="bg-tile/60 px-6 py-10 md:px-12">
            <p className="text-[17px] leading-relaxed">{post.excerpt}</p>
            {post.body.map((b, i) => (
              <section key={i} className="mt-8">
                {b.heading && <h2 className="mb-3 text-[18px] tracking-[-0.02em]">{b.heading}</h2>}
                <p className="text-[15px] leading-relaxed text-[#333]">{b.text}</p>
              </section>
            ))}
          </div>
          <aside className="md:border-l md:border-line md:pl-6">
            <p className="label text-muted">(Written by)</p>
            <p className="mt-2">HAEPKLEW Studio</p>
          </aside>
        </div>
        <div className="gutter mx-auto mt-10 max-w-[1100px]">
          <Link href="/journal" className="label hover:opacity-60">
            ← Back to all
          </Link>
        </div>
      </article>
      <NewsletterBand />
    </>
  );
}
