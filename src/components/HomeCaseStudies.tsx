import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { caseStudies, caseStudyIndex, languageSevaStudy } from "@/data/case-studies";
import { SectionHead } from "./ui";

export default function HomeCaseStudies() {
  const featured = languageSevaStudy;
  return (
    <section id="case-studies" className="border-b border-white/10 bg-[#101014] py-16 sm:py-24 lg:py-32">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-6 lg:px-8">
        <SectionHead index="05" eyebrow="Behind the projects"
          lines={[<span key="heading">Case <span className="font-serif-accent text-[#ff8049]">studies.</span></span>]} />
        <Link href={featured.path}
          className="group mt-9 grid items-center gap-6 border-y border-white/15 py-8 sm:py-10 md:grid-cols-[1.1fr_1fr] lg:gap-14">
          <Image src={featured.image.src} alt={featured.image.alt} width={featured.image.width} height={featured.image.height}
            sizes="(min-width: 1440px) 690px, (min-width: 768px) 50vw, 92vw" className="h-auto w-full rounded-2xl" />
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.15em] text-[#ff9767]">Language Seva · Next.js and PostgreSQL</p>
            <h3 className="mt-4 max-w-xl text-balance font-display text-3xl font-bold leading-tight tracking-tight group-hover:text-[#ff9767] lg:text-[2.75rem]">
              One language, three different reasons to visit
            </h3>
            <p className="mt-4 max-w-xl leading-relaxed text-bone/75">
              A learner wants a Mandarin class. A business needs a document translated. An employer needs to check a certificate.
              Here’s how I designed the paths through Language Seva for all three.
            </p>
            <span className="mt-6 inline-flex items-center gap-2 font-semibold">Read the case study <ArrowRight size={18} className="text-accent-soft" /></span>
          </div>
        </Link>
        <div className="grid gap-x-12 md:grid-cols-2">
          {caseStudies.filter((s) => s.path !== featured.path).map((s) => (
            <Link key={s.path} href={s.path} className="group flex items-center justify-between gap-4 border-b border-white/15 py-6">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#ff9767]">{s.specialty}</p>
                <h3 className="mt-2 text-balance font-display text-xl font-semibold leading-snug tracking-tight group-hover:text-accent-soft sm:text-2xl">{s.headline}</h3>
              </div>
              <ArrowUpRight size={22} className="shrink-0 text-accent-soft" aria-hidden="true" />
            </Link>
          ))}
        </div>
        <Link href={caseStudyIndex.path} className="mt-9 inline-flex min-h-12 items-center gap-4 rounded-full bg-bone px-6 font-semibold text-ink hover:bg-accent-soft">
          All {caseStudies.length} case studies <ArrowRight size={17} />
        </Link>
      </div>
    </section>
  );
}
