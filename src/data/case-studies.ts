export type CaseStudy = {
  path: "/work/techshala" | "/work/chainagent";
  name: string;
  headline: string;
  title: string;
  description: string;
  question: string;
  summary: string;
  details: readonly { label: string; value: string }[];
  breakdown: { heading: string; ordered?: boolean; points: readonly string[] };
  sources: readonly { label: string; url: string }[];
};

export const techShalaStudy: CaseStudy = {
  path: "/work/techshala",
  name: "TechShala",
  headline: "Building TechShala’s student events platform",
  title: "TechShala Student Events Platform | Hormaz Daruwala",
  description:
    "How Hormaz Daruwala built TechShala’s Next.js platform for Vidyalankar Polytechnic, including event operations, an admin dashboard and role-based access.",
  question: "What did Hormaz Daruwala build for TechShala?",
  summary:
    "Hormaz Daruwala worked with the TechShala Committee to build Vidyalankar Polytechnic’s student technology platform. The platform pairs public event pages with an admin dashboard for managing events, teams and roles. His work also covered college email verification, role-based access, attendance tracking and certificate verification.",
  details: [
    { label: "Organisation", value: "TechShala, Vidyalankar Polytechnic" },
    { label: "Project period", value: "2025–2026" },
    { label: "Role", value: "Platform design, development and deployment" },
    { label: "Website credits", value: "TechShala Committee, including Hormaz Daruwala and Abuzaid Inamdar" },
    { label: "Stack", value: "Next.js, React, TypeScript, Tailwind CSS, Supabase and PostgreSQL" },
  ],
  breakdown: {
    heading: "How the platform supports event operations",
    points: [
      "Public event pages give students a place to see what the committee is running. The Techfest 2026 series page groups activities under one event listing.",
      "The admin dashboard brings event management, team membership and role management together for organisers.",
      "College email verification and role-based access distinguish campus identity from permissions to manage the platform.",
      "Attendance and certificate verification have dedicated APIs so organisers can track participation and check issued certificates.",
    ],
  },
  sources: [
    { label: "TechShala developer credit", url: "https://techshala.vpt.edu.in/developer" },
    { label: "Vidyalankar Polytechnic’s project brief", url: "https://hackathon.vpt.edu.in/our-team/" },
    { label: "Techfest 2026 event series and website credits", url: "https://techshala.vpt.edu.in/events/group/techfest-2026" },
    { label: "GitHub profile and TechShala role", url: "https://github.com/coderhormaz#-highlights" },
  ],
};

export const chainAgentStudy: CaseStudy = {
  path: "/work/chainagent",
  name: "ChainAgent",
  headline: "ChainAgent’s ENS discovery and x402 payments",
  title: "ChainAgent x402 and ENS Case Study | Hormaz Daruwala",
  description:
    "How the ChainAgent team used ENS discovery and x402 for per-request USDC payments on Base Sepolia, and earned an ENS pool prize at ETHMumbai 2026.",
  question: "How does ChainAgent use ENS and x402?",
  summary:
    "ChainAgent is a hackathon prototype for paying per AI request. It uses Ethereum Name Service (ENS) metadata to help clients find a provider and its pricing, then uses x402 to request payment in USDC. The repository documents payment verification on Base Sepolia. ChainAgent earned an ENS pool prize at ETHMumbai 2026.",
  details: [
    { label: "Event", value: "ETHMumbai 2026" },
    { label: "Team", value: "Code Blockerz" },
    { label: "Contributors", value: "Hormaz Daruwala, Soham Malekar, Abuzaid Inamdar and Abdulrazzaque Ansari" },
    { label: "Payment environment", value: "USDC on Base Sepolia testnet" },
    { label: "Prize", value: "Ethereum Name Service pool prize" },
  ],
  breakdown: {
    heading: "The request and payment flow",
    ordered: true,
    points: [
      "The client reads ENS records to find the provider’s endpoint and metadata, including supported models and pricing.",
      "When a request needs payment, the proxy replies with HTTP 402 and the amount due.",
      "The client submits a USDC payment on Base Sepolia and retries with proof of the transaction.",
      "The Node.js and Express proxy verifies the payment before forwarding the request to the model provider and returning its response.",
    ],
  },
  sources: [
    { label: "Devfolio team and prize record", url: "https://devfolio.co/projects/creditfloweth-4b13" },
    { label: "ChainAgent source and architecture", url: "https://github.com/coderhormaz/chainagent-marketplace" },
  ],
};

export const caseStudies = [techShalaStudy, chainAgentStudy];
