import { Fragment } from "react";
import { profile } from "@/data/portfolio";
import { SectionHead } from "./ui";

const faqs = [
  {
    q: "What services does Hormaz Daruwala offer?",
    a: "Full-stack Next.js platforms with PostgreSQL auth and admin panels, Web3 builds in Solidity on Base and BNB Chain, React Native mobile apps, UI/UX design systems, and VPS DevOps including Nginx, SSL and zero-downtime migrations.",
  },
  {
    q: "Is Hormaz available for freelance or full-time work?",
    a: "Yes. He is open to freelance projects and full-time roles, works from Mumbai with clients worldwide, and typically replies within 24 hours via email or the contact form.",
  },
  {
    q: "What production experience does he have?",
    a: "Hormaz worked with the TechShala Committee to build Vidyalankar Polytechnic’s student platform, including event tools, role-based access and an admin dashboard. At AISkool, he worked on authentication, backend APIs and a migration from Supabase to self-hosted PostgreSQL. His client work also includes booking, eCommerce and content management.",
  },
  {
    q: "What is his Web3 and AI experience?",
    a: "Hormaz was part of the ChainAgent team at ETHMumbai 2026. The project earned an Ethereum Name Service pool prize and used ENS for provider discovery and x402 for per-request USDC payments on Base Sepolia. His other Web3 work includes wallet tools, token launchers and AI trading assistants.",
  },
  {
    q: "How do I contact Hormaz about a project?",
    a: `Email ${profile.email} directly or use the contact form with your scope, budget and timeline. Include links to anything similar you like and you will get a reply within 24 hours.`,
  },
];

export default function Faq() {
  return (
    <section id="faq" className="relative bg-[#0a0a0c] py-16 sm:py-24">
      <div className="mx-auto w-full max-w-[1440px] min-w-0 px-5 sm:px-6 lg:px-8">
        <SectionHead
          eyebrow="FAQ · Hiring questions"
          lines={[
            <Fragment key="q">Questions,</Fragment>,
            <Fragment key="a">
              <span className="font-serif-accent font-normal text-[#ff4d00]">answered.</span>
            </Fragment>,
          ]}
        />
        <div className="mt-8 grid gap-3">
          {faqs.map((f) => (
            <details
              key={f.q}
              className="group rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-4 open:bg-white/[0.05]"
            >
              <summary className="cursor-pointer list-none font-display text-base font-bold tracking-tight sm:text-lg">
                {f.q}
              </summary>
              <p className="mt-2 text-sm leading-relaxed text-white/60 sm:text-[15px]">
                {f.a}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
