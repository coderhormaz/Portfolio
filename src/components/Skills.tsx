import Link from "next/link";
import { Fragment } from "react";
import { aiSkoolStudy, chainAgentStudy, parsiCalendarStudy, techShalaStudy } from "@/data/case-studies";
import { Reveal, SectionHead } from "./ui";

const examples = [
  {
    study: aiSkoolStudy,
    stack: "Next.js, PostgreSQL and Nginx",
    work: "I moved the database from Supabase to a virtual private server, then used the existing data to build a new learning platform.",
  },
  {
    study: techShalaStudy,
    stack: "TypeScript, React and Supabase",
    work: "I connected the public events calendar to staff tools for team permissions, attendance and certificate checks.",
  },
  {
    study: chainAgentStudy,
    stack: "Node.js, Express, ENS and x402",
    work: "Our ETHMumbai prototype looked up AI providers and checked USDC payments on Base Sepolia before forwarding requests.",
  },
  {
    study: parsiCalendarStudy,
    stack: "React Native and Expo",
    work: "I built an Android calendar with three ways to browse events and a widget that shows today’s Parsi date at a glance.",
  },
];

export default function Skills() {
  return (
    <section id="stack" className="bg-[#0a0a0c] py-16 sm:py-24 lg:py-32">
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-6 lg:px-8">
        <SectionHead
          index="03"
          eyebrow="Technical skills"
          lines={[<Fragment key="tools">The tools <span className="font-serif-accent font-normal text-accent-soft">behind the work.</span></Fragment>]}
        />
        <div className="mt-10 divide-y divide-white/15 border-y border-white/15">
          {examples.map(({ study, stack, work }) => (
            <Reveal key={study.path}>
              <div className="grid items-baseline gap-3 py-6 md:grid-cols-[1.2fr_1.5fr_0.7fr] md:gap-8">
                <h3 className="font-display text-xl font-bold tracking-tight sm:text-2xl">{stack}</h3>
                <p className="leading-relaxed text-white/70">{work}</p>
                <Link href={study.path} className="text-accent-soft underline underline-offset-4 hover:text-white md:justify-self-end">
                  {study.name} <span aria-hidden="true">↗</span>
                </Link>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
