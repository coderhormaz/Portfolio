import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { caseStudies, caseStudyIndex } from "@/data/case-studies";
import { posts } from "@/data/blog";

export default function HomeCaseStudies() {
  return (
    <section id="case-studies" aria-labelledby="case-studies-title" className="border-b border-white/10 bg-[#101014]">
      <div className="mx-auto grid max-w-[1440px] items-start gap-6 px-5 py-12 sm:px-6 sm:py-16 lg:grid-cols-[1fr_2fr] lg:gap-10 lg:px-8">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-bone/60">
            <span className="mr-3 text-accent-soft">(05)</span>Behind the projects
          </p>
          <h2 id="case-studies-title" className="mt-3 font-display text-[clamp(2.55rem,4.7vw,4.25rem)] font-bold leading-none tracking-[-0.04em]">
            Case <span className="font-serif-accent font-normal text-[#ff8049]">studies.</span>
          </h2>
          <Link href={posts[0].path} className="mt-5 block max-w-xs text-bone/80 hover:text-accent-soft">
            <span className="mb-1 flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#ff9767]">
              Latest on the blog <ArrowUpRight size={15} aria-hidden="true" />
            </span>
            {posts[0].headline}
          </Link>
        </div>
        <nav aria-label="Read the case studies" className="grid grid-cols-2 gap-x-5 sm:gap-x-9">
          {caseStudies.map((study) => (
            <Link key={study.path} href={study.path}
              className="group flex min-h-14 items-center gap-2 border-t border-white/15 py-2 font-display text-base font-semibold tracking-tight hover:text-accent-soft sm:min-h-16 sm:text-xl">
              <span className="mr-auto">{study.name}</span>
              <span className="hidden font-sans text-xs font-normal tracking-normal text-bone/65 min-[760px]:inline lg:hidden xl:inline">{study.specialty}</span>
              <ArrowUpRight size={17} aria-hidden="true" className="shrink-0 text-accent-soft motion-safe:transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          ))}
          <Link href={caseStudyIndex.path} aria-label={`All ${caseStudies.length} case studies`}
            className="flex min-h-14 items-center justify-between gap-2 border-t border-white/15 py-2 font-display text-base font-semibold tracking-tight text-accent-soft hover:text-bone sm:min-h-16 sm:text-xl">
            View all {caseStudies.length} <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </nav>
      </div>
    </section>
  );
}
