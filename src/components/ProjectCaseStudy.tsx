import Image from "next/image";
import Link from "next/link";
import type { CaseStudy } from "@/data/case-studies";
import { PERSON_ID, SITE_NAME, SITE_URL, WEBSITE_ID } from "@/lib/site";

export default function ProjectCaseStudy({ study }: { study: CaseStudy }) {
  const url = `${SITE_URL}${study.path}`;
  const StepList = study.breakdown.ordered ? "ol" : "ul";
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": `${url}#article`,
        headline: study.headline,
        description: study.description,
        url,
        mainEntityOfPage: url,
        isPartOf: { "@id": WEBSITE_ID },
        author: { "@type": "Person", "@id": PERSON_ID, name: SITE_NAME, url: `${SITE_URL}/about` },
        datePublished: study.publishedOn,
        image: study.image && `${SITE_URL}${study.image.src}`,
        citation: study.sources.map(({ url: citation }) => citation),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: study.name, item: url },
        ],
      },
    ],
  };

  return (
    <article className="mx-auto w-full max-w-3xl px-5 py-28 sm:px-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }}
      />
      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-sm text-white/65">
        <Link href="/" className="underline underline-offset-4 hover:text-white">Home</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">{study.name}</span>
      </nav>
      <h1 className="mt-5 text-balance text-4xl font-bold tracking-tight sm:text-5xl">{study.headline}</h1>
      <p className="mt-4 text-sm text-white/65">
        By <Link href="/about" className="underline underline-offset-4 hover:text-white">{SITE_NAME}</Link>
        {study.publishedOn && (
          <> · <time dateTime={study.publishedOn}>{new Date(study.publishedOn).toLocaleDateString("en-GB", {
            day: "numeric", month: "long", year: "numeric", timeZone: "UTC",
          })}</time></>
        )}
      </p>

      <h2 className="mt-10 text-2xl font-bold">{study.question}</h2>
      <p className="mt-3 leading-relaxed text-white/75">{study.summary}</p>

      {study.image && (
        <figure className="mt-8">
          <Image
            src={study.image.src}
            width={study.image.width}
            height={study.image.height}
            alt={study.image.alt}
            sizes="(max-width: 768px) 100vw, 720px"
            className="h-auto w-full rounded-xl"
          />
          <figcaption className="mt-2 text-sm leading-relaxed text-white/65">{study.image.caption}</figcaption>
        </figure>
      )}

      <dl className="mt-8 grid gap-4 rounded-xl border border-white/15 p-5 sm:grid-cols-2">
        {study.details.map(({ label, value }) => (
          <div key={label}>
            <dt className="text-sm font-semibold">{label}</dt>
            <dd className="mt-1 text-sm leading-relaxed text-white/70">{value}</dd>
          </div>
        ))}
      </dl>

      <h2 className="mt-10 text-2xl font-bold">{study.breakdown.heading}</h2>
      <StepList className={`mt-3 space-y-3 pl-5 leading-relaxed text-white/75 ${study.breakdown.ordered ? "list-decimal" : "list-disc"}`}>
        {study.breakdown.points.map((point) => <li key={point}>{point}</li>)}
      </StepList>

      <h2 className="mt-10 text-2xl font-bold">Sources</h2>
      <ul className="mt-3 space-y-2">
        {study.sources.map(({ label, url: source }) => (
          <li key={source}><a href={source} className="underline underline-offset-4 hover:text-accent-soft">{label}</a></li>
        ))}
      </ul>
      <Link href="/contact" className="mt-10 inline-flex min-h-11 items-center rounded-full bg-bone px-5 font-bold text-ink hover:bg-accent-soft">
        Discuss a project
      </Link>
    </article>
  );
}
