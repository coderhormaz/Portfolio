import { Fragment } from "react";
import Link from "next/link";
import { ArrowRight, Plus } from "lucide-react";
import { allFaqs, faqIndex, portfolioFaqs, type PortfolioQuestion } from "@/data/profile-content";
import { SectionHead } from "./ui";

export function Questions({ items }: { items: PortfolioQuestion[] }) {
  return (
    <div className="divide-y divide-white/15 border-y border-white/15">
      {items.map(({ question, answer, links, id }) => (
        <details key={id} id={id} className="group scroll-mt-24 py-1">
          <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-5 py-4 font-display text-lg font-bold tracking-tight hover:text-[#ff9767] sm:text-xl [&::-webkit-details-marker]:hidden">
            <span>{question}</span>
            <Plus aria-hidden="true" size={19} className="shrink-0 text-accent-soft transition-transform group-open:rotate-45" />
          </summary>
          <p className="max-w-prose pb-2 leading-relaxed text-bone/80">{answer}</p>
          <div className="mb-3 flex flex-wrap gap-x-5">
            {links.map(({ label, path }) => (
              <Link key={path} href={path} className="inline-flex min-h-11 items-center text-sm underline underline-offset-4 hover:text-accent-soft">
                {label}
              </Link>
            ))}
          </div>
        </details>
      ))}
    </div>
  );
}

export default function Faq() {
  return (
    <section id="faq" className="relative bg-[#0a0a0c] py-16 sm:py-24">
      <div className="mx-auto grid max-w-[1440px] items-start gap-9 px-5 sm:px-6 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16 lg:px-8">
        <SectionHead eyebrow="Frequently asked questions"
          lines={[<Fragment key="q">Working <span className="font-serif-accent text-accent-soft">with me.</span></Fragment>]} />
        <div>
          <Questions items={portfolioFaqs} />
          <Link href={faqIndex.path} className="mt-5 inline-flex min-h-12 items-center gap-3 font-semibold hover:text-accent-soft">
            View all {allFaqs.length} FAQs <ArrowRight size={18} className="text-accent-soft" />
          </Link>
        </div>
      </div>
    </section>
  );
}
