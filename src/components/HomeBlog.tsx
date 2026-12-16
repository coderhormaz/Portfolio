import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { posts, publicationDate } from "@/data/blog";

export default function HomeBlog() {
  const [featured, ...recent] = posts.slice(0, 3);
  if (!featured) return null;

  return (
    <section id="blog" aria-labelledby="home-blog-title" className="border-b border-white/10 bg-[#0d0d10] text-bone">
      <div className="mx-auto max-w-[1440px] px-5 py-12 sm:px-6 sm:py-16 lg:px-8">
        <header className="mb-6 flex flex-wrap items-end justify-between gap-x-6 gap-y-3 border-b border-white/15 pb-5 sm:mb-8">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-bone/65">
              <span aria-hidden="true" className="mr-3 text-accent-soft">(07)</span>Writing
            </p>
            <h2 id="home-blog-title" className="mt-2 font-display text-[clamp(2.7rem,5.6vw,4.5rem)] font-bold leading-[0.95] tracking-[-0.065em]">
              From the <span className="font-serif-accent text-[#ff8049]">blog.</span>
            </h2>
          </div>
          <Link href="/blog" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold underline decoration-white/30 underline-offset-4 hover:text-[#ff9767] hover:decoration-current">
            View all articles <ArrowRight size={16} aria-hidden="true" className="text-accent-soft" />
          </Link>
        </header>

        <article>
          <Link href={featured.path} className="group grid items-center gap-5 rounded-xl sm:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] sm:gap-8 lg:grid-cols-[minmax(0,29rem)_minmax(0,1fr)] lg:gap-12">
            <Image {...featured.cover} alt="" loading="lazy" unoptimized className="h-auto w-full rounded-xl border border-white/15" />
            <div className="max-w-xl">
              <p className="flex flex-wrap gap-x-3 gap-y-1 font-mono text-xs uppercase text-bone/65">
                <span className="text-[#ff9767]">{featured.category}</span>
                <time dateTime={featured.published}>{publicationDate(featured.published)}</time>
              </p>
              <h3 className="mt-3 font-display text-2xl font-bold leading-tight tracking-tight text-balance group-focus-visible:text-[#ff9767] group-hover:text-[#ff9767] sm:text-3xl lg:text-4xl">
                {featured.headline}
              </h3>
              <p className="mt-3 max-w-[55ch] leading-relaxed text-bone/75">{featured.description}</p>
              <span aria-hidden="true" className="mt-4 inline-flex items-center gap-2 text-sm font-semibold underline decoration-white/30 underline-offset-4">
                Read the article <ArrowUpRight size={16} className="text-accent-soft motion-safe:transition-transform motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5" />
              </span>
            </div>
          </Link>
        </article>

        {recent.length > 0 && (
          <div className="mt-8 grid gap-y-2 border-t border-white/15 pt-3 sm:grid-cols-[10rem_1fr] sm:gap-x-8">
            <h3 className="pt-3 font-mono text-xs uppercase tracking-[0.13em] text-[#ff9767]">Also on the blog</h3>
            <ul className="divide-y divide-white/15">
              {recent.map((post) => (
                <li key={post.slug}>
                  <Link href={post.path} className="group flex min-h-12 flex-wrap items-center justify-between gap-x-4 gap-y-1 py-3">
                    <span className="font-semibold leading-snug group-hover:text-[#ff9767]">{post.headline}</span>
                    <span className="ml-auto flex items-center gap-3 text-sm text-bone/65">
                      <time dateTime={post.published}>{publicationDate(post.published)}</time>
                      <ArrowUpRight size={16} aria-hidden="true" className="text-accent-soft" />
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
