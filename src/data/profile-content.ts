import { aiSkoolStudy, chainAgentStudy, techShalaStudy } from "@/data/case-studies";
import { profile } from "@/data/portfolio";

export const profileSummary =
  "Hormaz Daruwala (coderhormaz) is a full-stack developer based in Mumbai, India. He builds web platforms with Next.js, TypeScript and PostgreSQL. He helped build Vidyalankar Polytechnic’s TechShala student platform, including event, attendance and team management tools. He also contributed to ChainAgent, an ENS and x402 prototype built at ETHMumbai 2026.";

export const officialProfiles = [
  { label: "GitHub", url: profile.github },
  { label: "LinkedIn", url: profile.linkedin },
  { label: "Devfolio", url: profile.devfolio },
];

export const portfolioFaqs = [
  {
    question: "Can I hire Hormaz for a Next.js and PostgreSQL project?",
    answer: "Yes. Hormaz builds full-stack Next.js and TypeScript applications with PostgreSQL, including login, role-based access, admin dashboards and backend APIs. He works remotely from Mumbai. If you need a landing page, booking flow or a larger platform, the pricing page shows starting prices and what each package includes.",
    links: [{ label: "Next.js project pricing and scope", path: "/pricing" }],
  },
  {
    question: "What work has Hormaz done on student platforms?",
    answer: "Hormaz migrated AI Skool’s existing site to self-hosted PostgreSQL, then used that data to build a new Next.js learning platform with a redesigned course catalogue and staff publishing tools. He also helped build Vidyalankar Polytechnic’s TechShala platform, including public event pages and tools for managing attendance and teams.",
    links: [
      { label: "AI Skool migration and rebuild", path: aiSkoolStudy.path },
      { label: "TechShala student platform case study", path: techShalaStudy.path },
    ],
  },
  {
    question: "What did Hormaz build with ENS and x402?",
    answer: "Hormaz contributed to ChainAgent, an ETHMumbai 2026 team project that used ENS to help clients find AI providers and x402 to request payment per query. The prototype verified USDC payments on Base Sepolia. The team earned an Ethereum Name Service pool prize, recorded on Devfolio.",
    links: [{ label: "ChainAgent ENS and x402 case study", path: chainAgentStudy.path }],
  },
  {
    question: "What should I include in a project inquiry?",
    answer: "Email Hormaz or use the portfolio’s contact form. Include what you want to build, who will use it, your rough budget and your target launch date. For an existing app, mention the current stack and the workflow you want to improve. You can also reach out about full-time roles.",
    links: [{ label: "Contact Hormaz", path: "/contact" }],
  },
];
