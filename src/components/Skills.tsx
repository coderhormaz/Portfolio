import { Fragment } from "react";
import { aiSkoolStudy, chainAgentStudy, parsiCalendarStudy, techShalaStudy } from "@/data/case-studies";
import { SectionHead } from "./ui";
import StackExamples, { type StackExample } from "./StackExamples";

const examples = [
  {
    category: "Web",
    name: aiSkoolStudy.name,
    path: aiSkoolStudy.path,
    stack: "Next.js, PostgreSQL and Nginx",
    work: "I moved the database from Supabase to a virtual private server, then used the existing data to build a new learning platform.",
  },
  {
    category: "Web",
    name: techShalaStudy.name,
    path: techShalaStudy.path,
    stack: "TypeScript, React and Supabase",
    work: "I connected the public events calendar to staff tools for team permissions, attendance and certificate checks.",
  },
  {
    category: "Web3",
    name: chainAgentStudy.name,
    path: chainAgentStudy.path,
    stack: "Node.js, Express, ENS and x402",
    work: "Our ETHMumbai prototype looked up AI providers and checked USDC payments on Base Sepolia before forwarding requests.",
  },
  {
    category: "Mobile",
    name: parsiCalendarStudy.name,
    path: parsiCalendarStudy.path,
    stack: "React Native and Expo",
    work: "I built an Android calendar with three ways to browse events and a widget that shows today’s Parsi date at a glance.",
  },
] satisfies readonly StackExample[];

export default function Skills() {
  return (
    <section id="stack" aria-label="Technical skills" className="bg-[#0a0a0c] py-16 sm:py-24 lg:py-32">
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-6 lg:px-8">
        <SectionHead
          index="03"
          eyebrow="Technical skills"
          lines={[<Fragment key="tools">The tools <span className="font-serif-accent font-normal text-accent-soft">behind the work.</span></Fragment>]}
        />
        <StackExamples examples={examples} />
      </div>
    </section>
  );
}
