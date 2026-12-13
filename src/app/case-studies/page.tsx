import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";
import { caseStudies, caseStudyIndex } from "@/data/case-studies";
import { projectIndex, projects } from "@/data/portfolio";
import { pageMetadata, PERSON_ID, SITE_NAME, SITE_URL, WEBSITE_ID } from "@/lib/site";
import { articleReference, breadcrumbs, personSchema, websiteSchema } from "@/lib/structured-data";

const { path, title, description, intro } = caseStudyIndex;
const url = SITE_URL + path;
const eyebrow = "font-mono text-[11px] uppercase tracking-[0.14em] text-[#ff9767]";

export const metadata = pageMetadata(path, title, description);

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    personSchema,
    websiteSchema,
    breadcrumbs("Case studies", url),
    {
      "@type": "CollectionPage",
      "@id": `${url}#collection`,
      name: title, description, url,
      inLanguage: "en",
      author: { "@id": PERSON_ID },
      isPartOf: { "@id": WEBSITE_ID },
      breadcrumb: { "@id": `${url}#breadcrumb` },
      mainEntity: {
        "@type": "ItemList",
        name: `Case studies by ${SITE_NAME}`,
        numberOfItems: caseStudies.length,
        itemListElement: caseStudies.map((study, i) => ({
          "@type": "ListItem", position: i + 1, item: articleReference(study),
        })),
      },
      relatedLink: SITE_URL + projectIndex.path,
    },
  ],
};

export default function CaseStudiesPage() {
  return (
    <div className="mx-auto w-full max-w-6xl px-5 pt-28 pb-20 sm:px-8 lg:pt-36">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }}
      />
      <nav aria-label="Breadcrumb" className="flex gap-2 text-sm text-bone/70">
        <Link href="/" className="underline underline-offset-4 hover:text-white">Home</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">Case studies</span>
      </nav>

      <header className="mt-5 grid items-center gap-x-12 gap-y-5 lg:grid-cols-2">
        <h1 className="font-display text-[clamp(3.5rem,8.4vw,6.4rem)] font-bold leading-none tracking-[-0.065em]">
          Case <span className="font-serif-accent text-[#ff8049]">studies.</span>
        </h1>
        <p className="max-w-prose leading-relaxed text-bone/80">{intro}</p>
      </header>
      <nav aria-label="On this page" className="mt-6 flex flex-wrap gap-x-6 border-t border-white/15 py-1 text-sm font-medium">
        <a href="#studies" className="inline-flex min-h-11 items-center gap-2 hover:text-[#ff9767]">
          Case studies ({caseStudies.length}) <ArrowDown size={15} className="text-accent-soft" />
        </a>
        <Link href={projectIndex.path} className="inline-flex min-h-11 items-center gap-2 hover:text-[#ff9767]">
          All projects ({projects.length}) <ArrowRight size={15} className="text-accent-soft" />
        </Link>
      </nav>

      <section id="studies" aria-label="Case studies">
        {caseStudies.map((study) => (
          <Link key={study.path} href={study.path}
            className="group grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-2 border-t border-white/15 py-4 sm:grid-cols-[minmax(12rem,0.48fr)_1fr_auto] sm:py-5">
            <div>
              <p className={eyebrow}>{study.specialty}</p>
              <h2 className="mt-1 font-display text-2xl font-bold tracking-tight group-hover:text-[#ff9767] lg:text-3xl">{study.name}</h2>
            </div>
            <p className="col-span-2 row-start-2 leading-relaxed text-bone/75 sm:col-span-1 sm:row-auto">
              {projects.find((p) => p.caseStudy === study.path)?.description ?? study.description}
            </p>
            <ArrowUpRight aria-hidden="true" className="size-6 text-accent-soft motion-safe:transition-transform group-hover:rotate-12" />
          </Link>
        ))}
      </section>

      <nav aria-label="Next steps" className="flex flex-wrap items-center gap-6 border-t border-white/15 pt-8">
        <Link href="/contact" className="rounded-full bg-bone px-5 py-3 font-bold text-ink hover:bg-accent-soft">Discuss a project</Link>
        <Link href="/projects" className="underline underline-offset-4 hover:text-accent-soft">All projects</Link>
        <Link href="/about" className="underline underline-offset-4 hover:text-accent-soft">About Hormaz</Link>
        <a href="#top" className="ml-auto underline underline-offset-4 hover:text-accent-soft">Back to top</a>
      </nav>
    </div>
  );
}
