import Image from "next/image";
import { Fragment } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { clientProjects, projectAnchor } from "@/data/portfolio";
import { SectionHead } from "./ui";
import ProjectStack from "./ProjectStack";

export default function Work() {
  return (
    <section id="work" className="bg-[#0e0e12] py-16 text-bone sm:py-24 lg:py-32">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-6 lg:px-8">
        <SectionHead
          index="03"
          eyebrow="Client and institutional work"
          lines={[<Fragment key="work">Selected <span className="font-serif-accent text-[#ff8049]">web projects.</span></Fragment>]}
        />
        <Link href="/case-studies" className="mt-4 inline-flex min-h-11 items-center gap-2 font-semibold hover:text-accent-soft">
          Browse all case studies <ArrowRight aria-hidden="true" className="size-5 text-accent-soft" />
        </Link>

        <div className="mt-9 grid auto-rows-fr gap-5 min-[680px]:grid-cols-2 min-[1060px]:grid-cols-3 min-[1344px]:grid-cols-4">
          {clientProjects.map((p) => (
            <article key={p.title} id={projectAnchor(p)} className="scroll-mt-24 flex flex-col overflow-hidden rounded-2xl border border-white/15 bg-[#18181d]">
              <div className="relative aspect-[1344/790] border-b border-white/10 bg-[#0a100d]">
                <Image
                  src={p.image}
                  alt={p.institutional ? "TechShala at Vidyalankar Polytechnic" : `${p.title} homepage`}
                  fill
                  sizes="(min-width: 1344px) 330px, (min-width: 1060px) 32vw, (min-width: 680px) 48vw, 94vw"
                  className="object-contain"
                />
              </div>
              <div className="flex flex-1 flex-col px-5 pt-5">
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#ff9767]">{p.subtitle}</p>
                <h3 className="font-display mt-2 text-[1.4rem] font-bold leading-tight tracking-tight">{p.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-bone/75">{p.description}</p>
                <ProjectStack tags={p.tags} />
                <div className="flex flex-wrap items-center justify-between gap-x-3 border-t border-white/15 py-2 text-sm font-semibold">
                  <a href={p.link} target="_blank" rel="noreferrer" aria-label={`${p.institutional ? "Project brief" : "Visit site"} for ${p.title}`} className="inline-flex min-h-11 items-center gap-1.5 hover:text-accent-soft">
                    {p.institutional ? "Project brief" : "Visit site"} <ArrowUpRight className="size-4 text-accent-soft" aria-hidden="true" />
                  </a>
                  {p.caseStudy && (
                    <Link href={p.caseStudy} aria-label={`Read the ${p.title} case study`} className="inline-flex min-h-11 items-center gap-1.5 hover:text-accent-soft">
                      Case study <ArrowRight className="size-4 text-accent-soft" aria-hidden="true" />
                    </Link>
                  )}
                </div>
              </div>
            </article>
          ))}
          <aside className="relative isolate flex min-h-72 flex-col justify-end overflow-hidden rounded-2xl border border-white/15 bg-ink p-6 min-[1060px]:col-span-2 min-[1344px]:col-span-1">
            <Image src="/hero-studio-night-768.webp" alt="" fill sizes="(min-width: 1344px) 330px, (min-width: 680px) 48vw, 94vw" className="-z-20 object-cover" />
            <div className="absolute inset-0 -z-10 bg-linear-to-t from-void via-void/70 to-transparent" />
            <p className="font-display text-4xl font-bold leading-tight tracking-tight">Have a project <span className="font-serif-accent text-[#ff9767]">in mind?</span></p>
            <p className="mt-3 text-sm leading-relaxed text-bone/85">Tell me what you need. I’ll quote the work after we talk.</p>
            <Link href="/contact" className="mt-6 inline-flex min-h-12 w-fit items-center gap-3 rounded-md bg-bone px-4 text-sm font-bold text-ink hover:bg-accent-soft">
              Discuss a project <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </aside>
        </div>
      </div>
    </section>
  );
}
