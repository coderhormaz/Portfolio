import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight, Trophy } from "lucide-react";
import { caseStudies, caseStudyIndex, stackFlowStudy } from "@/data/case-studies";
import { projectIndex, projects } from "@/data/portfolio";
import { pageMetadata, PERSON_ID, SITE_NAME, SITE_URL, WEBSITE_ID } from "@/lib/site";
import { articleReference, breadcrumbs, personSchema, websiteSchema } from "@/lib/structured-data";

const { path, title, description, intro } = caseStudyIndex;
const url = SITE_URL + path;
const otherStudies = caseStudies.filter((study) => study.path !== stackFlowStudy.path);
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
  const { image } = stackFlowStudy;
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
      <nav aria-label="On this page" className="mt-6 flex flex-wrap gap-x-6 border-y border-white/15 py-1 text-sm font-medium">
        <a href="#studies" className="inline-flex min-h-11 items-center gap-2 hover:text-[#ff9767]">
          Case studies ({caseStudies.length}) <ArrowDown size={15} className="text-accent-soft" />
        </a>
        <Link href={projectIndex.path} className="inline-flex min-h-11 items-center gap-2 hover:text-[#ff9767]">
          All projects ({projects.length}) <ArrowRight size={15} className="text-accent-soft" />
        </Link>
      </nav>

      <section id="studies" aria-label="Case studies">
        <Link href={stackFlowStudy.path} className="group grid items-center gap-6 py-9 sm:py-12 md:grid-cols-[1.1fr_1fr] lg:gap-12">
          <Image src={image.src} width={image.width} height={image.height} alt={image.alt}
            sizes="(min-width: 1152px) 548px, (min-width: 768px) 50vw, 100vw"
            className="h-auto w-full rounded-xl" loading="eager" />
          <div>
            <p className={`${eyebrow} flex items-center gap-2`}>
              <Trophy className="size-4 shrink-0" aria-hidden="true" />
              1st place · Industrial Hackathon 2026
            </p>
            <h2 className="mt-3 text-balance font-display text-3xl font-bold leading-[1.08] tracking-tight group-hover:text-[#ff9767] lg:text-[2.55rem]">
              {stackFlowStudy.headline}
            </h2>
            <p className="mt-3 leading-relaxed text-bone/75">
              In our ETHOnline 2025 prototype, friends can split a bill using a QR code or a payment link.
              What happens if the payment clears but the app fails to save the receipt?
            </p>
            <span className="mt-5 inline-flex items-center gap-2 font-semibold">
              Read the StackFlow case study <ArrowRight aria-hidden="true" className="size-5 text-accent-soft" />
            </span>
          </div>
        </Link>
        {otherStudies.map((study) => (
          <Link key={study.path} href={study.path}
            className="group grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-3 border-t border-white/15 py-6 sm:grid-cols-[minmax(12rem,0.65fr)_1fr_auto] sm:py-8">
            <div>
              <p className={eyebrow}>{study.specialty}</p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight group-hover:text-[#ff9767] lg:text-4xl">{study.name}</h2>
            </div>
            <p className="col-span-2 row-start-2 leading-relaxed text-bone/75 sm:col-span-1 sm:row-auto">
              {projects.find((p) => p.caseStudy === study.path)?.description ?? study.description}
            </p>
            <ArrowUpRight aria-hidden="true" className="size-6 text-accent-soft motion-safe:transition-transform group-hover:rotate-12" />
          </Link>
        ))}
      </section>

      <nav aria-label="Next steps" className="mt-10 flex flex-wrap items-center gap-6 border-t border-white/15 pt-8">
        <Link href="/contact" className="rounded-full bg-bone px-5 py-3 font-bold text-ink hover:bg-accent-soft">Discuss a project</Link>
        <Link href="/projects" className="underline underline-offset-4 hover:text-accent-soft">All projects</Link>
        <Link href="/about" className="underline underline-offset-4 hover:text-accent-soft">About Hormaz</Link>
        <a href="#top" className="ml-auto underline underline-offset-4 hover:text-accent-soft">Back to top</a>
      </nav>
    </div>
  );
}
