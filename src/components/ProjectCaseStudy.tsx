import Image from "next/image";
import Link from "next/link";
import { caseStudies, caseStudyIndex, type CaseStudy } from "@/data/case-studies";
import { projects, projectAnchor } from "@/data/portfolio";
import { PERSON_ID, SITE_NAME, SITE_URL, WEBSITE_ID } from "@/lib/site";
import { articleReference, breadcrumbs, personSchema, websiteSchema } from "@/lib/structured-data";

export default function ProjectCaseStudy({ study }: { study: CaseStudy }) {
  const url = `${SITE_URL}${study.path}`;
  const project = projects.find((p) => p.caseStudy === study.path);
  const StepList = study.breakdown.ordered ? "ol" : "ul";
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      personSchema,
      websiteSchema,
      breadcrumbs(study.name, url, true),
      {
        "@type": "WebPage",
        "@id": `${url}#page`,
        url,
        name: study.title,
        isPartOf: { "@id": WEBSITE_ID },
        breadcrumb: { "@id": `${url}#breadcrumb` },
        mainEntity: { "@id": `${url}#article` },
      },
      {
        ...articleReference(study),
        description: study.description,
        mainEntityOfPage: { "@id": `${url}#page` },
        isPartOf: { "@id": `${SITE_URL}${caseStudyIndex.path}#collection` },
        publisher: { "@id": PERSON_ID },
        about: {
          "@type": "CreativeWork", name: study.name,
          "@id": project && `${SITE_URL}/#${projectAnchor(project)}`,
        },
        keywords: study.topics,
        inLanguage: "en",
        citation: study.sources.map(({ url: citation }) => citation),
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
        <Link href={caseStudyIndex.path} className="underline underline-offset-4 hover:text-white">Case studies</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">{study.name}</span>
      </nav>
      <h1 className="mt-5 text-balance text-4xl font-bold tracking-tight sm:text-5xl">{study.headline}</h1>
      <p className="mt-4 text-sm text-white/65">
        By <Link href="/about" className="underline underline-offset-4 hover:text-white">{SITE_NAME}</Link>
        {" · "}{study.modifiedOn ? "Updated" : "Published"}{" "}
        <time dateTime={study.modifiedOn ?? study.publishedOn}>{new Date(study.modifiedOn ?? study.publishedOn).toLocaleDateString("en-GB", {
          day: "numeric", month: "long", year: "numeric", timeZone: "UTC",
        })}</time>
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

      {study.reflection && (
        <>
          <h2 className="mt-10 text-balance text-2xl font-bold">{study.reflection.heading}</h2>
          <p className="mt-3 leading-relaxed text-white/75">{study.reflection.body}</p>
        </>
      )}

      {study.checklist && (
        <section id={study.checklist.id} className="mt-10 border-y border-white/15 py-7">
          <h2 className="text-balance text-2xl font-bold">{study.checklist.heading}</h2>
          <ul className="mt-4 list-disc space-y-3 pl-5 leading-relaxed text-white/75">
            {study.checklist.points.map((point) => <li key={point}>{point}</li>)}
          </ul>
        </section>
      )}

      <h2 className="mt-10 text-2xl font-bold">Sources</h2>
      <ul className="mt-3 space-y-2">
        {study.sources.map(({ label, url: source }) => (
          <li key={source}><a href={source} className="underline underline-offset-4 hover:text-accent-soft">{label}</a></li>
        ))}
      </ul>
      <div className="mt-10 flex flex-wrap items-center gap-5">
        <Link href="/contact" className="inline-flex min-h-11 items-center rounded-full bg-bone px-5 font-bold text-ink hover:bg-accent-soft">
          Discuss a project
        </Link>
        <Link href="/pricing" className="underline underline-offset-4 hover:text-accent-soft">See freelance pricing</Link>
      </div>
      <nav aria-label="More case studies" className="mt-10 grid gap-3 border-t border-white/15 pt-6">
        <Link href={caseStudyIndex.path} className="mb-1 font-bold text-accent-soft hover:underline">All case studies and projects →</Link>
        {caseStudies.filter((item) => item.path !== study.path).map((item) => (
          <Link key={item.path} href={item.path} className="text-white/75 hover:text-accent-soft">
            {item.name} · {item.specialty} <span aria-hidden="true">↗</span>
          </Link>
        ))}
      </nav>
    </article>
  );
}
