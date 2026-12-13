export type CaseStudy = {
  path: "/work/aiskool" | "/work/techshala" | "/work/chainagent" | "/work/parsi-calendar" | "/work/unichain";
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
  image?: { src: string; width: number; height: number; alt: string; caption: string };
  details: readonly { label: string; value: string }[];
  breakdown: { heading: string; ordered?: boolean; points: readonly string[] };
  checklist?: { id: string; heading: string; points: readonly string[] };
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
    id: "migration-checklist",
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

export const chainAgentStudy = {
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
  modifiedOn: "2026-12-13",
  image: {
    src: "/chainagent-marketplace.jpg",
    width: 1200,
    height: 630,
    alt: "ChainAgent uses ENS, x402 and USDC for pay-per-query requests at ETHMumbai 2026.",
    caption: "ENS helps a buyer find the provider. The provider requests payment through x402 and checks the USDC transaction on Base Sepolia.",
  },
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
} satisfies CaseStudy;

export const parsiCalendarListing = {
  label: "Parsi Calendar – Shenshai on Google Play",
  url: "https://play.google.com/store/apps/details?id=tech.hormaz.calendar",
};

export const parsiCalendarStudy: CaseStudy = {
  path: "/work/parsi-calendar",
  name: "Parsi Calendar",
  specialty: "Android app",
  topics: ["Android", "Shenshai", "React Native", "Expo", "Google Play"],
  headline: "Building Parsi Calendar for Android",
  title: "Parsi Calendar for Android | Hormaz Daruwala",
  description:
    "Hormaz Daruwala built Parsi Calendar – Shenshai with React Native and Expo. See how the Android app handles Parsi dates, family events and reminders.",
  question: "What can you do with Parsi Calendar?",
  summary:
    "I built Parsi Calendar for people who keep track of family events in both the Shenshai and Gregorian calendars. You can check today’s Roj and Mah, look up a festival or set a reminder for a Navjote. I designed the Android app, built it with React Native and Expo, and published it on Google Play under my own name.",
  publishedOn: "2026-12-12",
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
  sources: [parsiCalendarListing],
};

export const uniChainRepo = "https://github.com/coderhormaz/unichain";
// Pin the implementation discussed below, even if the hackathon repo evolves.
const uniChainSource = `${uniChainRepo}/blob/93612794f909a5c9454e4119b0f0c8c32f68e61e`;

export const uniChainStudy = {
  path: "/work/unichain",
  name: "UniChain",
  specialty: "Digital degrees",
  topics: ["university management", "academic records", "degree certificates", "QR attendance", "ERC-721", "IPFS"],
  headline: "UniChain and the path from a class list to an on-chain degree",
  title: "UniChain University Management on Blockchain | Hormaz Daruwala",
  description:
    "Hormaz Daruwala explains how UniChain uses Next.js and Supabase for university records, then links degree PDFs on IPFS to ERC-721 tokens in a hackathon prototype.",
  question: "Which university records belong on a blockchain?",
  summary:
    "For an internal hackathon, I worked on UniChain, a university management prototype. Staff could change timetables, record attendance and enter marks in Supabase. We used blockchain for a separate task. When staff issued a degree, the app could link a PDF stored on IPFS to an ERC-721 token.",
  publishedOn: "2026-12-13",
  image: {
    src: "/unichain-certificate-flow.jpg",
    width: 1200,
    height: 630,
    alt: "UniChain degree workflow from a student list to a PDF, an IPFS upload and an ERC-721 token.",
    caption: "The PDF is the document a graduate can read. The token records a reference to that file.",
  },
  details: [
    { label: "Project", value: "Internal hackathon prototype, 2025" },
    { label: "My role", value: "Full-stack development and smart contracts" },
    { label: "Academic records", value: "Next.js, TypeScript and Supabase" },
    { label: "Degree issuance", value: "jsPDF, Lighthouse, IPFS, ethers.js and Solidity" },
  ],
  breakdown: {
    heading: "How does UniChain issue a degree?",
    ordered: true,
    points: [
      "An administrator imports a spreadsheet of student names. The degree screen lets staff correct an entry in Supabase before they issue the document.",
      "The dashboard sends one request per student. A Next.js route builds a PDF from the student’s name, programme, specialisation, graduation year and GPA.",
      "The server uploads the PDF through Lighthouse and gets an IPFS content identifier. It then uploads a metadata file with a link to the PDF.",
      "The route calls the certificate collection with ethers.js. The Solidity contract mints an ERC-721 token and records the file identifier and URL. The dashboard tracks successes and failures separately, so staff can see when a batch only partly succeeded.",
    ],
  },
  checklist: {
    id: "academic-records",
    heading: "What stays in the university database?",
    points: [
      "Timetables change. If the generator cannot place every subject, it can return a partial schedule with conflicts for staff to review.",
      "Students can scan a QR code or enter a session ID if their camera fails. The attendance screen checks for an existing entry before it records a check-in.",
      "Staff enter marks by subject in Supabase. The hackathon code has a placeholder for issuing results in bulk, so the degree workflow is the example of blockchain issuance here.",
      "Before using this with real student records, I’d keep names and grades out of public metadata, restrict issuance to authorised staff and give the institution a way to revoke or replace an incorrect credential.",
    ],
  },
  sources: [
    { label: "UniChain on GitHub", url: uniChainRepo },
    { label: "Timetable generator and conflict checks", url: `${uniChainSource}/src/lib/timetable-generator.ts` },
    { label: "QR and manual attendance check-in", url: `${uniChainSource}/src/app/scan/page.tsx` },
    { label: "Subject marks and semester results", url: `${uniChainSource}/src/app/admin/results/page.tsx` },
    { label: "Result batch endpoint", url: `${uniChainSource}/src/app/api/blockchain/batch-mint-results/route.ts` },
    { label: "Degree dashboard and student import", url: `${uniChainSource}/src/app/admin/degree/page.tsx` },
    { label: "PDF creation, IPFS upload and minting", url: `${uniChainSource}/src/app/api/mint-degree-to-collection/route.ts` },
    { label: "Solidity certificate collection", url: `${uniChainSource}/contracts/EventCertificateCollection.sol` },
  ],
} satisfies CaseStudy;

export const caseStudies: CaseStudy[] = [aiSkoolStudy, techShalaStudy, chainAgentStudy, parsiCalendarStudy, uniChainStudy];
