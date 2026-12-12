export type CaseStudy = {
  path: "/work/aiskool" | "/work/techshala" | "/work/chainagent";
  name: string;
  headline: string;
  title: string;
  description: string;
  question: string;
  summary: string;
  publishedOn?: string;
  image?: { src: string; width: number; height: number; alt: string; caption: string };
  details: readonly { label: string; value: string }[];
  breakdown: { heading: string; ordered?: boolean; points: readonly string[] };
  sources: readonly { label: string; url: string }[];
};

export const aiSkoolCredit = {
  label: "AI Skool’s developer credit for Hormaz Daruwala",
  url: "https://aiskool.com/developer",
};

export const aiSkoolStudy = {
  path: "/work/aiskool",
  name: "AI Skool",
  headline: "How I migrated AI Skool and built its new learning platform",
  title: "AI Skool Website Migration and Rebuild | Hormaz Daruwala",
  description:
    "Hormaz Daruwala migrated AI Skool to self-hosted PostgreSQL, then built a new Next.js learning platform around its data with course previews and staff publishing tools.",
  question: "What did I build for AI Skool?",
  summary:
    "I first migrated AI Skool’s existing site, moving its database from Supabase to self-hosted PostgreSQL. I then used that data to build a new learning platform in Next.js. I redesigned how students find courses and open lessons, and built tools for staff to publish courses and manage access.",
  publishedOn: "2026-12-12",
  image: {
    src: "/aiskool-learning-platform.webp",
    width: 1344,
    height: 790,
    alt: "AI Skool’s homepage with a robot beside the programme and school enquiry buttons, and navigation for Builder Hub and Learning Paths.",
    caption: "The rebuilt AI Skool homepage. Families can explore programmes, while schools have a separate enquiry route.",
  },
  details: [
    { label: "Client", value: "AI Skool, a robotics, coding and AI education platform for schools and young learners" },
    { label: "My role", value: "Full-stack development and UI/UX design" },
    { label: "Database migration", value: "Supabase to self-hosted PostgreSQL" },
    { label: "New application", value: "Next.js and React" },
  ],
  breakdown: {
    heading: "How did the migration lead to a new platform?",
    ordered: true,
    points: [
      "I moved the original site first. Once its database was on a virtual private server, I wrote the backend APIs for the replacement application against those migrated records. AI Skool’s existing data became the starting point for the new build.",
      "I designed the navigation around two different tasks. A family choosing a programme can browse individual courses or grade-level bundles in Learning Paths. A student looking for something to make can go straight to projects, competitions and resources in Builder Hub.",
      "I built the course administration tools, sign-in and role-based permissions. Staff can organise lessons and publish the curriculum. On the App Inventor course page, visitors can watch a preview and see the reading and video lessons. Learners sign in to open the lessons assigned to them.",
    ],
  },
  sources: [
    aiSkoolCredit,
    { label: "AI Skool’s rebuilt homepage", url: "https://aiskool.com/" },
    { label: "App Inventor course preview and curriculum", url: "https://aiskool.com/learning-paths/courses/app-inventor" },
    { label: "AI Skool’s grade-level programmes", url: "https://aiskool.com/learning-paths/levels" },
    { label: "Student projects and competitions in Builder Hub", url: "https://aiskool.com/builder-hub" },
  ],
} satisfies CaseStudy;

export const techShalaBrief = {
  label: "Vidyalankar Polytechnic’s TechShala Website brief (S-16)",
  url: "https://hackathon.vpt.edu.in/problem-statements/",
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
    { label: "Stack", value: "Next.js, React, TypeScript, Tailwind CSS, Supabase and PostgreSQL" },
  ],
  breakdown: {
    heading: "How the platform supports event operations",
    points: [
      "Public event pages give students a place to see the committee’s events and workshops.",
      "The admin dashboard brings event management, team membership and role management together for organisers.",
      "College email verification and role-based access distinguish campus identity from permissions to manage the platform.",
      "Attendance and certificate verification have dedicated APIs so organisers can track participation and check issued certificates.",
    ],
  },
  sources: [
    techShalaBrief,
    { label: "Hormaz’s TechShala role on Devfolio", url: "https://devfolio.co/@Hormaz" },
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

export const caseStudies: CaseStudy[] = [aiSkoolStudy, techShalaStudy, chainAgentStudy];
