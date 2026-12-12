export type CaseStudy = {
  path: "/work/aiskool" | "/work/techshala" | "/work/chainagent" | "/work/parsi-calendar";
  name: string;
  specialty: string;
  topics: readonly string[];
  headline: string;
  title: string;
  description: string;
  question: string;
  summary: string;
  publishedOn: string;
  modifiedOn?: string;
  subjectId?: string;
  image?: { src: string; width: number; height: number; alt: string; caption: string };
  details: readonly { label: string; value: string }[];
  breakdown: { heading: string; ordered?: boolean; points: readonly string[] };
  checklist?: { heading: string; points: readonly string[] };
  sources: readonly { label: string; url: string }[];
};

export const aiSkoolCredit = {
  label: "AI Skool’s developer credit for Hormaz Daruwala",
  url: "https://aiskool.com/developer",
};

export const aiSkoolStudy = {
  path: "/work/aiskool",
  name: "AI Skool",
  specialty: "Learning platform",
  topics: ["learning platform", "Supabase", "PostgreSQL migration", "database migration", "course catalogue"],
  headline: "How I migrated AI Skool and built its new learning platform",
  title: "AI Skool’s PostgreSQL Migration & Rebuild | Hormaz Daruwala",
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
  checklist: {
    heading: "What should you check before switching a learning platform to a new database?",
    points: [
      "Pick a course that already has learners. Compare its lesson order, previews and published status on the old site and the replacement.",
      "Open the same course as a visitor, an enrolled learner and a learner on a different programme. Check which lessons each person can open, including through a saved link.",
      "Ask a staff member to edit a draft, preview it and publish it. Check that the right students can see the change and that a learner account can’t publish a lesson.",
      "List the jobs the previous provider handled alongside the database. Include sign-in, file storage, scheduled backups and recovery in the handover plan.",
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
  specialty: "Campus events",
  topics: ["Vidyalankar Polytechnic", "student events", "attendance", "certificate verification"],
  headline: "Building TechShala’s student events platform",
  title: "TechShala Student Events Platform | Hormaz Daruwala",
  description:
    "How Hormaz Daruwala built TechShala’s Next.js platform for Vidyalankar Polytechnic, including event operations, an admin dashboard and role-based access.",
  question: "What did I build for TechShala?",
  summary:
    "I worked with the TechShala Committee at Vidyalankar Polytechnic to build a site for student events. A student needs to find a workshop. The organiser needs to know who attended and whether a certificate is valid. I built the public pages and the dashboard that connects those tasks.",
  publishedOn: "2026-12-11",
  modifiedOn: "2026-12-12",
  details: [
    { label: "Organisation", value: "TechShala, Vidyalankar Polytechnic" },
    { label: "Project period", value: "2025–2026" },
    { label: "Role", value: "Platform design, development and deployment" },
    { label: "Stack", value: "Next.js, React, TypeScript, Tailwind CSS, Supabase and PostgreSQL" },
  ],
  breakdown: {
    heading: "Who can publish an event or verify attendance?",
    points: [
      "I separated college email verification from staff permissions. A verified address tells the platform someone belongs to the college. Their role determines which events and teams they can manage.",
      "Organisers can publish events and maintain the committee roster from one dashboard. Students can browse the public pages without entering the admin area.",
      "I wrote separate APIs for recording attendance and checking issued certificates. The first answers who took part in an event. The second lets someone check a certificate after the event has ended.",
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
  specialty: "ENS & x402",
  topics: ["ETHMumbai", "ENS", "x402", "Web3", "blockchain", "Base Sepolia", "USDC"],
  headline: "How ChainAgent finds an AI provider and pays per request",
  title: "ChainAgent at ETHMumbai 2026 | ENS, x402 & Hormaz Daruwala",
  description:
    "How the ChainAgent team used ENS discovery and x402 for per-request USDC payments on Base Sepolia, and earned an ENS pool prize at ETHMumbai 2026.",
  question: "How does ChainAgent use ENS and x402?",
  summary:
    "At ETHMumbai 2026, I worked with Code Blockerz on ChainAgent. Our prototype used Ethereum Name Service (ENS) records to find an AI provider and its price. We used x402 to request payment for a single query and verified USDC payments on the Base Sepolia testnet. Our team received an ENS pool prize.",
  publishedOn: "2026-12-11",
  modifiedOn: "2026-12-12",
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

export const parsiCalendarListing = {
  label: "Parsi Calendar – Shenshai on Google Play",
  url: "https://play.google.com/store/apps/details?id=tech.hormaz.calendar",
};

export const parsiCalendarSite = {
  label: "Parsi Calendar – Shenshai website",
  url: "https://parsi-calendar.hormazdaruwala.com/",
};

export const parsiDateConverter = {
  label: "Today’s Roj and Mah and the Shenshai date converter",
  url: `${parsiCalendarSite.url}parsi-date-converter`,
};

export const parsiCalendarStudy: CaseStudy = {
  path: "/work/parsi-calendar",
  subjectId: `${parsiCalendarSite.url}#app`,
  name: "Parsi Calendar",
  specialty: "Android app",
  topics: ["Android", "Shenshai", "React Native", "Expo", "Google Play"],
  headline: "How I built Parsi Calendar – Shenshai for Android",
  title: "Building Parsi Calendar – Shenshai | Hormaz Daruwala",
  description:
    "Hormaz Daruwala built Parsi Calendar – Shenshai with React Native and Expo. See how the Android app handles Parsi dates, family events and reminders.",
  question: "Why does a Parsi birthday move on the Gregorian calendar?",
  summary:
    "A Shenshai year lasts 365 days. When a Gregorian leap day falls between two birthdays, the same Roj and Mah can fall a day earlier on the Gregorian calendar. I designed Parsi Calendar so families can save an occasion in the calendar they follow and share both dates in one message.",
  publishedOn: "2026-12-12",
  image: {
    src: "/parsi-calendar-shenshai.jpg",
    width: 1200,
    height: 630,
    alt: "Parsi Calendar – Shenshai with a golden fire vessel, a lunar dial and pomegranate branches",
    caption: "Cover artwork for Parsi Calendar – Shenshai, the Android app I built with React Native and Expo.",
  },
  details: [
    { label: "My role", value: "Design, development and Android release" },
    { label: "Built with", value: "React Native, Expo and TypeScript" },
    { label: "Calendar", value: "Parsi Shenshai and Gregorian dates" },
    { label: "Distribution", value: "Google Play" },
  ],
  breakdown: {
    heading: "How the calendar fits into a day",
    points: [
      "For a quick check, the Today screen shows the Parsi day (Roj) and month (Mah). The home-screen widget puts those details beside the time period (Geh) so you can read them without opening the app.",
      "For planning ahead, the month and week views put festivals alongside personal events. The agenda collects upcoming dates into a list, which is easier to skim when you’re looking for the next family occasion.",
      "You can attach a reminder to an event and check when it will go off before saving. A separate widget shows upcoming personal events.",
    ],
  },
  sources: [parsiCalendarSite, parsiDateConverter, parsiCalendarListing],
};

export const caseStudies: CaseStudy[] = [aiSkoolStudy, techShalaStudy, chainAgentStudy, parsiCalendarStudy];
