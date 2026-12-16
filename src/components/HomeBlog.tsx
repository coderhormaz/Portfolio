import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { posts, publicationDate } from "@/data/blog";

export default function HomeBlog() {
  const [featured, ...recent] = posts.slice(0, 3);
  if (!featured) return null;

  return (
    <section id="blog" aria-labelledby="home-blog-title" className="border-y border-[#131313]/15 bg-[#ede9df] text-[#191819]">
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
        <header className="mb-7 flex flex-wrap items-end justify-between gap-x-6 gap-y-3 border-b border-ink/20 pb-5 sm:mb-8">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#853315]">Writing</p>
            <h2 id="home-blog-title" className="mt-2 font-display text-[clamp(2.7rem,5.6vw,4.5rem)] font-bold leading-[0.95] tracking-[-0.065em]">
              From the <span className="font-serif-accent text-[#a43b17]">blog.</span>
            </h2>
          </div>
          <Link href="/blog" className="inline-flex min-h-11 items-center gap-2 font-semibold underline decoration-[#a43b17]/55 underline-offset-4 hover:decoration-current">
            View all articles <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </header>

        <article>
          <Link href={featured.path} className="group grid items-center gap-5 sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] sm:gap-8 lg:gap-12">
            <Image {...featured.cover} alt="" loading="lazy" unoptimized className="h-auto w-full rounded-lg border border-ink/15" />
            <div className="max-w-xl">
              <p className="flex flex-wrap gap-x-3 gap-y-1 font-mono text-xs uppercase text-[#654c3f]">
                <span className="text-[#853315]">{featured.category}</span>
                <time dateTime={featured.published}>{publicationDate(featured.published)}</time>
              </p>
              <h3 className="mt-3 font-display text-2xl font-bold leading-tight tracking-tight text-balance group-hover:text-[#853315] sm:text-3xl lg:text-4xl">
                {featured.headline}
              </h3>
              <p className="mt-3 max-w-[55ch] leading-relaxed text-[#4a4642]">{featured.description}</p>
              <span aria-hidden="true" className="mt-4 inline-flex items-center gap-2 text-sm font-bold underline decoration-[#a43b17]/55 underline-offset-4">
                Read the article <ArrowUpRight size={16} className="motion-safe:transition-transform motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5" />
              </span>
            </div>
          </Link>
        </article>

        {recent.length > 0 && (
          <div className="mt-8 grid gap-y-2 border-t border-ink/20 pt-3 sm:grid-cols-[10rem_1fr] sm:gap-x-8">
            <h3 className="pt-3 font-mono text-xs uppercase tracking-[0.13em] text-[#853315]">Also on the blog</h3>
            <ul className="divide-y divide-ink/15">
              {recent.map((post) => (
                <li key={post.slug}>
                  <Link href={post.path} className="group flex min-h-12 flex-wrap items-center justify-between gap-x-4 gap-y-1 py-3">
                    <span className="font-semibold leading-snug group-hover:text-[#853315]">{post.headline}</span>
                    <span className="ml-auto flex items-center gap-3 text-sm text-[#654c3f]">
                      <time dateTime={post.published}>{publicationDate(post.published)}</time>
                      <ArrowUpRight size={16} aria-hidden="true" />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}
