import { aiSkoolStudy, chainAgentStudy, parsiCalendarStudy, techShalaStudy } from "@/data/case-studies";
import { profile } from "@/data/portfolio";
import { platformStartingPriceLabel } from "@/data/pricing";

export const profileSummary =
  "Hormaz Daruwala (coderhormaz) is a freelance full-stack developer in Mumbai, India. He builds learning platforms, booking systems and admin tools with Next.js, TypeScript and PostgreSQL. He rebuilt AI Skool’s learning platform, worked on TechShala at Vidyalankar Polytechnic and published Parsi Calendar for Android. He also contributed to ChainAgent, a team project at ETHMumbai 2026.";

export const officialProfiles = [
  { label: "GitHub", url: profile.github },
  { label: "LinkedIn", url: profile.linkedin },
  { label: "Devfolio", url: profile.devfolio },
  { label: "Google Play", url: profile.googlePlay },
];

export const portfolioFaqs = [
  {
    question: "How much does a Next.js project cost?",
    answer: `My full-stack projects start at ${platformStartingPriceLabel}. That covers a Next.js app, a PostgreSQL database, sign-in, staff permissions, an admin panel, APIs and deployment. I quote separately for a landing page or a change to an existing app.`,
    links: [{ label: "Next.js project pricing and scope", path: "/pricing" }],
  },
  {
    question: "Can you rebuild a learning platform using our existing data?",
    answer: "Yes. For AI Skool, I moved the existing database from Supabase to self-hosted PostgreSQL before building the new course catalogue and publishing tools. At Vidyalankar Polytechnic, I worked on a different problem for TechShala, helping organisers track attendance and verify certificates.",
    links: [
      { label: "AI Skool migration and rebuild", path: aiSkoolStudy.path },
      { label: "TechShala student platform case study", path: techShalaStudy.path },
    ],
  },
  {
    question: "Have you published a mobile app?",
    answer: "I built Parsi Calendar – Shenshai with React Native and Expo and released it on Google Play. It shows Parsi dates, festivals and personal events, with reminders and Android home-screen widgets.",
    links: [{ label: "How I built Parsi Calendar", path: parsiCalendarStudy.path }],
  },
  {
    question: "What did your team build at ETHMumbai?",
    answer: "I contributed to ChainAgent, a prototype that uses ENS to find AI providers and x402 to request payment per query. We tested USDC payments on Base Sepolia. Our team earned an Ethereum Name Service pool prize at ETHMumbai 2026.",
    links: [{ label: "ChainAgent ENS and x402 case study", path: chainAgentStudy.path }],
  },
  {
    question: "How do we start a project?",
    answer: "I work remotely from Mumbai. Send me the task you want to make easier, who does it today and what you’d like to change. A link to your existing site, a rough budget and a target date help me scope the work. I’m also open to full-time roles.",
    links: [{ label: "Contact Hormaz", path: "/contact" }],
  },
];
