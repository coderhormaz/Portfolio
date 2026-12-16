import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { blogIndex, posts, publicationDate } from "@/data/blog";
import { pageMetadata, PERSON_ID, SITE_URL, WEBSITE_ID } from "@/lib/site";
import { breadcrumbs, personSchema, websiteSchema } from "@/lib/structured-data";

const { path, title, description } = blogIndex;
const url = SITE_URL + path;
export const metadata = pageMetadata(path, title, description, "website", posts[0].cover);

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    personSchema, websiteSchema, breadcrumbs("Blog", url),
    {
      "@type": "Blog", "@id": url + "#blog", name: title, description, url,
      author: { "@id": PERSON_ID }, isPartOf: { "@id": WEBSITE_ID },
      blogPost: posts.map((post) => ({
        "@type": "BlogPosting", "@id": SITE_URL + post.path + "#article", url: SITE_URL + post.path,
        headline: post.headline, datePublished: post.published, image: SITE_URL + post.cover.src,
        author: { "@id": PERSON_ID },
      })),
    },
  ],
};

export default function Blog() {
  return (
    <div className="mx-auto max-w-6xl px-5 pt-28 pb-20 sm:px-8 lg:pt-36">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      <nav aria-label="Breadcrumb" className="flex gap-2 text-sm text-bone/70">
        <Link href="/" className="underline underline-offset-4 hover:text-white">Home</Link>
        <span aria-hidden="true">/</span><span aria-current="page">Blog</span>
      </nav>
      <header className="mt-5 mb-10 grid items-center gap-5 lg:grid-cols-2">
        <h1 className="font-display text-[clamp(3.6rem,8vw,6.4rem)] font-bold leading-none tracking-[-0.06em]">
          The <span className="font-serif-accent text-[#ff8049]">blog.</span>
        </h1>
        <p className="max-w-prose text-lg leading-relaxed text-bone/80">{description}</p>
      </header>
      {posts.map((post, i) => (
        <article key={post.slug} className="border-t border-bone/20 py-8 sm:py-10">
          <Link href={post.path} className="group grid items-center gap-6 md:grid-cols-2 lg:gap-12">
            <Image {...post.cover} alt={post.cover.alt} loading={i === 0 ? "eager" : "lazy"} unoptimized
              className="h-auto w-full rounded-xl motion-safe:transition-transform motion-safe:group-hover:-translate-y-1" />
            <div>
              <p className="flex flex-wrap gap-x-4 gap-y-2 font-mono text-xs uppercase tracking-wider">
                <span className="text-[#ff9767]">{post.category}</span>
                <time className="text-bone/70" dateTime={post.published}>{publicationDate(post.published)}</time>
              </p>
              <h2 className="mt-4 font-display text-3xl font-bold leading-tight tracking-tight text-balance group-hover:text-[#ff9767] lg:text-4xl">
                {post.headline}
              </h2>
              <p className="mt-4 leading-relaxed text-bone/80">{post.description}</p>
              <span className="mt-5 inline-flex items-center gap-2 font-semibold">
                Read article <ArrowRight size={18} aria-hidden="true" className="text-accent-soft motion-safe:transition-transform motion-safe:group-hover:translate-x-1" />
              </span>
            </div>
          </Link>
        </article>
      ))}
      <nav aria-label="Explore more" className="flex flex-wrap gap-6 border-t border-bone/20 py-6 text-bone/75">
        <Link href="/projects" className="underline underline-offset-4 hover:text-accent-soft">All projects</Link>
        <Link href="/case-studies" className="underline underline-offset-4 hover:text-accent-soft">Case studies</Link>
        <Link href="/about" className="underline underline-offset-4 hover:text-accent-soft">About Hormaz</Link>
      </nav>
    </div>
  );
}
