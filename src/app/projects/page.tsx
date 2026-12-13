import Image from "next/image";
import Link from "next/link";
import ProjectArt from "@/components/ProjectArt";
import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";
import Projects from "@/components/Projects";
import { clientProjects, otherRepositories, personalProjects, projectAnchor, projectIndex } from "@/data/portfolio";
import { pageMetadata, PERSON_ID, SITE_URL, WEBSITE_ID } from "@/lib/site";
import { breadcrumbs, personSchema, projectList, websiteSchema } from "@/lib/structured-data";

const { path, title, description, intro } = projectIndex;
export const metadata = pageMetadata(path, title, description);
const url = SITE_URL + path;
const schema = {
  "@context": "https://schema.org",
  "@graph": [
    personSchema, websiteSchema, breadcrumbs("Projects", url),
    {
      "@type": "CollectionPage",
      "@id": url + "#collection",
      url,
      name: title,
      description,
      inLanguage: "en",
      author: { "@id": PERSON_ID },
      isPartOf: { "@id": WEBSITE_ID },
      breadcrumb: { "@id": url + "#breadcrumb" },
      mainEntity: projectList([...personalProjects, ...clientProjects]),
    },
  ],
};

export default function ProjectsPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      <header className="mx-auto max-w-[1440px] px-5 pt-28 pb-10 sm:px-6 lg:px-8 lg:pt-36">
        <nav aria-label="Breadcrumb" className="flex gap-2 text-sm text-bone/70">
          <Link href="/" className="underline underline-offset-4 hover:text-white">Home</Link>
          <span aria-hidden="true">/</span><span aria-current="page">Projects</span>
        </nav>
        <div className="mt-5 grid items-center gap-6 lg:grid-cols-2">
          <h1 className="font-display text-[clamp(3rem,8vw,6.4rem)] font-bold leading-none tracking-[-0.055em]">
            All <span className="font-serif-accent text-[#ff8049]">projects.</span>
          </h1>
          <p className="max-w-prose leading-relaxed text-bone/80">{intro}</p>
        </div>
        <nav aria-label="Explore projects" className="mt-8 flex flex-wrap gap-x-7 border-y border-white/15 py-1 text-sm">
          <a href="#builds" className="inline-flex min-h-11 items-center gap-2 hover:text-accent-soft">Builds ({personalProjects.length}) <ArrowDown size={15} /></a>
          <a href="#client-projects" className="inline-flex min-h-11 items-center gap-2 hover:text-accent-soft">Client and campus work ({clientProjects.length}) <ArrowDown size={15} /></a>
          <Link href="/case-studies" className="inline-flex min-h-11 items-center gap-2 hover:text-accent-soft">Case studies <ArrowRight size={15} /></Link>
        </nav>
      </header>
      <Projects archive />
      <section id="client-projects" className="mx-auto max-w-[1440px] px-5 pb-20 sm:px-6 lg:px-8">
        <h2 className="mb-7 font-display text-3xl font-bold tracking-tight sm:text-4xl">Client and campus work</h2>
        {clientProjects.map((p, i) => (
          <article id={projectAnchor(p)} key={p.title}
            className="grid scroll-mt-24 items-center gap-x-6 gap-y-3 border-t border-bone/15 py-6 target:border-accent-soft lg:grid-cols-[1.6fr_1.6fr_auto]">
            <div className="flex items-center gap-4">
              <div aria-hidden="true" className="relative aspect-[1.7] w-24 shrink-0 overflow-hidden rounded-lg sm:w-36">
                {p.image ? (
                  <Image src={p.image} alt="" fill sizes="(min-width: 640px) 144px, 96px" className="object-cover" />
                ) : (
                  <>
                    <ProjectArt index={i} decor={false} />
                    <span className="absolute inset-0 grid place-items-center bg-black/20 font-display text-sm font-bold text-white sm:text-lg">{p.title}</span>
                  </>
                )}
              </div>
              <div>
                <h3 className="font-display text-xl font-bold">{p.title}</h3>
                <p className="mt-1 text-sm text-bone/70">{p.tags.join(" · ")}</p>
              </div>
            </div>
            <p className="leading-relaxed text-bone/80">{p.description}</p>
            <div className="flex flex-wrap gap-x-5 text-sm font-semibold lg:justify-end">
              {p.caseStudy && <Link href={p.caseStudy} aria-label={`Read the ${p.title} case study`} className="inline-flex min-h-11 items-center hover:text-accent-soft">Case study <ArrowRight size={16} className="ml-1 text-accent-soft" /></Link>}
              <a href={p.link} aria-label={`Visit site for ${p.title}`} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center hover:text-accent-soft">
                Visit site <ArrowUpRight size={16} className="ml-1 text-accent-soft" />
              </a>
            </div>
          </article>
        ))}
        <nav aria-label="Other GitHub repositories" className="mt-5 flex flex-wrap items-center gap-x-6 border-t border-white/15 pt-5 text-sm text-bone/75">
          {otherRepositories.map(({ name, url }) => <a key={url} href={url} className="inline-flex min-h-11 items-center underline underline-offset-4 hover:text-accent-soft">{name}</a>)}
          <a href="#top" className="inline-flex min-h-11 items-center hover:text-accent-soft sm:ml-auto">Back to top ↑</a>
        </nav>
      </section>
    </>
  );
}
