import { Fragment } from "react";
import Link from "next/link";
import { portfolioFaqs } from "@/data/profile-content";
import { SectionHead } from "./ui";

export default function Faq() {
  return (
    <section id="faq" className="relative bg-[#0a0a0c] py-16 sm:py-24">
      <div className="mx-auto w-full max-w-[1440px] min-w-0 px-5 sm:px-6 lg:px-8">
        <SectionHead
          eyebrow="Freelance and full-time work"
          lines={[
            <Fragment key="q">
              Working <span className="font-serif-accent font-normal text-accent-soft">with me.</span>
            </Fragment>,
          ]}
        />
        <div className="mt-8 grid gap-3">
          {portfolioFaqs.map(({ question, answer, links }) => (
            <details
              key={question}
              className="group rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-4 open:bg-white/[0.05]"
            >
              <summary className="cursor-pointer list-none font-display text-base font-bold tracking-tight sm:text-lg">
                <h3 className="flex items-center justify-between gap-4">
                  {question}
                  <span aria-hidden="true" className="text-2xl font-normal text-accent-soft transition-transform group-open:rotate-45">+</span>
                </h3>
              </summary>
              <p className="mt-2 text-sm leading-relaxed text-white/60 sm:text-[15px]">
                {answer}
              </p>
              <div className="mt-2 flex flex-wrap gap-x-4 gap-y-2">
                {links.map(({ label, path }) => (
                  <Link key={path} href={path} className="text-sm underline underline-offset-4 hover:text-accent-soft">
                    {label}
                  </Link>
                ))}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
