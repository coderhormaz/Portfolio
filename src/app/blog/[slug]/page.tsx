import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { blogIndex, posts, publicationDate } from "@/data/blog";
import { pageMetadata, PERSON_ID, SITE_NAME, SITE_URL, WEBSITE_ID } from "@/lib/site";
import { breadcrumbs, personSchema, websiteSchema } from "@/lib/structured-data";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return posts.map(({ slug }) => ({ slug }));
}

async function getPost({ params }: Props) {
  const { slug } = await params;
  return posts.find((post) => post.slug === slug) ?? notFound();
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const post = await getPost(props);
  const meta = pageMetadata(post.path, post.headline + " | " + SITE_NAME, post.description, "article", post.cover);
  return {
    ...meta,
    openGraph: {
      ...meta.openGraph, type: "article", publishedTime: post.published,
      authors: [SITE_URL + "/about"], section: post.category,
    },
  };
}

const link = "underline underline-offset-4 hover:text-[#ff9767]";
const copy = "space-y-5 text-[1.06rem] leading-[1.8] text-bone/85 sm:text-lg sm:leading-[1.8]";
const heading = "mb-5 font-display text-3xl font-bold tracking-tight text-balance sm:text-4xl";

export default async function Article(props: Props) {
  const post = await getPost(props);
  const url = SITE_URL + post.path;
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      personSchema, websiteSchema, breadcrumbs(post.headline, url, blogIndex),
      {
        "@type": "WebPage", "@id": url + "#page", name: post.headline, url,
        isPartOf: { "@id": WEBSITE_ID }, mainEntity: { "@id": url + "#article" },
        breadcrumb: { "@id": url + "#breadcrumb" },
      },
      {
        "@type": "BlogPosting", "@id": url + "#article", url,
        headline: post.headline, description: post.description, articleSection: post.category,
        author: { "@id": PERSON_ID }, publisher: { "@id": PERSON_ID },
        image: SITE_URL + post.cover.src, datePublished: post.published, inLanguage: "en-IN",
        mainEntityOfPage: { "@id": url + "#page" }, isPartOf: { "@id": SITE_URL + blogIndex.path + "#blog" },
      },
    ],
  };
  return (
    <article className="mx-auto max-w-6xl px-5 pt-28 pb-20 sm:px-8 lg:pt-36">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      <nav aria-label="Breadcrumb" className="flex flex-wrap gap-2 text-sm text-bone/70">
        <Link className={link} href="/">Home</Link><span aria-hidden="true">/</span>
        <Link className={link} href="/blog">Blog</Link><span aria-hidden="true">/</span>
        <span aria-current="page">{post.category}</span>
      </nav>
      <header className="mt-6 grid items-center gap-7 border-b border-white/15 pb-9 lg:grid-cols-2 lg:gap-12 lg:pb-14">
        <div>
          <h1 className="font-display text-[clamp(2.45rem,4.8vw,4rem)] font-bold leading-[1.04] tracking-[-0.055em] text-balance [overflow-wrap:anywhere]">{post.headline}</h1>
          <p className="mt-6 flex flex-wrap gap-x-4 gap-y-2 text-sm text-bone/75">
            <Link href="/about" className={link}>{SITE_NAME}</Link>
            <time dateTime={post.published}>{publicationDate(post.published)}</time>
          </p>
        </div>
        <Image {...post.cover} alt={post.cover.alt} loading="eager" unoptimized className="h-auto w-full rounded-xl" />
      </header>
      <div className="mx-auto max-w-[43rem] pt-10 lg:pt-14">
        <p className="mb-7 font-serif-accent text-[clamp(2rem,4vw,2.8rem)] leading-[1.15] text-balance text-[#ff9767]">{post.question}</p>
        <div className={copy}>{post.intro.map((p) => <p key={p}>{p}</p>)}</div>
        {post.sections.map(({ heading: title, paragraphs, links, image }) => (
          <section key={title} className="mt-14">
            <h2 className={heading}>{title}</h2>
            <div className={copy}>{paragraphs.map((p) => <p key={p}>{p}</p>)}</div>
            {image && <Image {...image} alt={image.alt} unoptimized className="mt-6 h-auto w-full rounded-xl border border-white/15" />}
            {links && <div className="mt-3 flex flex-wrap gap-x-5 text-sm text-bone/80">
              {links.map(({ href, label }) => <a key={href} href={href} className={`inline-flex min-h-11 items-center ${link}`}>{label}</a>)}
            </div>}
          </section>
        ))}
        <section className="mt-14">
          <h2 className={heading}>{post.checklist.heading}</h2>
          <p className={copy}>{post.checklist.intro}</p>
          <ol className="my-7 divide-y divide-bone/20 border-y border-bone/20">
            {post.checklist.items.map(({ label, detail }, i) => (
              <li key={label} className="flex gap-4 py-5 leading-relaxed sm:gap-7">
                <span aria-hidden="true" className="font-mono text-[#ff9767]">{String(i + 1).padStart(2, "0")}</span>
                <div><strong>{label}</strong><p className="mt-1 text-bone/80">{detail}</p></div>
              </li>
            ))}
          </ol>
          <p className={copy}>{post.closing}</p>
          {post.reply && <blockquote className="mt-7 border-l-2 border-accent-soft pl-5 font-serif-accent text-3xl leading-snug">“{post.reply}”</blockquote>}
        </section>
        <nav aria-label="More from Hormaz" className="mt-12 flex flex-wrap gap-6 border-t border-white/15 pt-8">
          <Link href="/blog" className={link}>All articles</Link>
          <Link href="/projects" className={link}>All projects</Link>
          <Link href="/contact" className={link}>Discuss a project</Link>
        </nav>
      </div>
    </article>
  );
}
