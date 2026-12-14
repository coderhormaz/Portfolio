export type CaseStudy = {
  path: "/work/language-seva" | "/work/stackflow" | "/work/aiskool" | "/work/techshala" | "/work/chainagent" | "/work/parsi-calendar" | "/work/unichain";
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
  reflection?: { heading: string; body: string };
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

export const languageSevaCredit = {
  label: "Language Seva’s website development credit for Hormaz Daruwala",
  url: "https://languageseva.com/developer",
};

export const languageSevaStudy = {
  path: "/work/language-seva",
  name: "Language Seva",
  specialty: "Language courses",
  topics: ["language learning", "course catalogue", "translation services", "interpretation services", "certificate lookup", "Prisma"],
  headline: "Designing Language Seva for learners and language service clients",
  title: "Language Seva Website Case Study | Hormaz Daruwala",
  description:
    "How Hormaz Daruwala designed and built Language Seva’s course catalogue, translation and interpretation enquiries, and public certificate verification.",
  question: "What did I build for Language Seva?",
  summary:
    "I designed and developed Language Seva’s website for two audiences. Learners can compare language courses, choose a study format and sign in for classes. Organisations can request translation or interpretation. I also built a public certificate check so an employer can verify a course record without a student login.",
  publishedOn: "2026-12-13",
  image: {
    src: "/language-seva.jpg",
    width: 1344,
    height: 790,
    alt: "Language Seva’s homepage with a Mandarin self-study option, course links and separate language services navigation.",
    caption: "The homepage gives learners a way to explore courses and gives service clients a separate enquiry route.",
  },
  details: [
    { label: "My role", value: "Full-stack development and interface design" },
    { label: "Technology", value: "Next.js, TypeScript, Prisma and PostgreSQL" },
    { label: "Learning formats", value: "Self-paced Mandarin, online instruction and in-person classes" },
    { label: "Services", value: "Written translation and spoken interpretation" },
  ],
  breakdown: {
    heading: "How do you help three visitors looking for the same language?",
    points: [
      "Someone learning Mandarin needs to compare ways to study. I put the language choice first. The catalogue then lets a learner compare self-paced Mandarin with trainer-led options and return through the student login.",
      "Someone translating a document needs a different set of questions answered. I gave written translation its own page so a business can describe the document and the languages involved without browsing classes.",
      "Someone planning a meeting needs an interpreter. The interpretation page covers conversations, events and site visits. An organiser can start an enquiry in the context of the assignment they have in mind.",
    ],
  },
  reflection: {
    heading: "How can an employer verify a Language Seva certificate?",
    body: "The employer enters the certificate number printed beside the QR code on the public verification page. The result lets them compare the learner, course and issue date with the document in front of them. The check uses the issued record, so a certificate that staff have revoked cannot pass as valid.",
  },
  checklist: {
    id: "certificate-records",
    heading: "What needs to stay consistent after a course ends?",
    points: [
      "The certificate keeps the learner’s name and course title as they appeared at issue. Renaming a course later should leave the original document intact.",
      "A certificate number and a verification link both point back to the same record. A printed copy and a shared link can therefore be checked against the same status.",
    ],
  },
  sources: [
    languageSevaCredit,
    { label: "Language Seva course catalogue and learning formats", url: "https://languageseva.com/courses" },
    { label: "Translation for documents and digital content", url: "https://languageseva.com/services/translation" },
    { label: "Interpretation for meetings and events", url: "https://languageseva.com/services/interpretation" },
    { label: "Language Seva’s public certificate checker", url: "https://languageseva.com/verify-certificate" },
  ],
} satisfies CaseStudy;

export const techShalaSite = {
  label: "Visit TechShala at Vidyalankar Polytechnic",
  url: "http://techshala.vpt.edu.in/",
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
  modifiedOn: "2026-12-13",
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
    techShalaSite,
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
  label: "Parsi Calendar - Shenshai on Google Play",
  url: "https://play.google.com/store/apps/details?id=tech.hormaz.calendar",
};

export const calendarSite = {
  label: "Parsi Calendar - Shenshai",
  url: "https://parsi-calendar.hormazdaruwala.com/",
};
export const calendarConverter = {
  label: "Today’s Roj and Mah and the Parsi date converter",
  url: `${calendarSite.url}parsi-date-converter`,
};

export const parsiCalendarStudy: CaseStudy = {
  path: "/work/parsi-calendar",
  name: "Parsi Calendar",
  specialty: "Android and web app",
  topics: ["Android", "Shenshai calendar", "React Native", "Expo", "Google Play"],
  headline: "How I built Parsi Calendar - Shenshai for Android and the web",
  title: "Building Parsi Calendar - Shenshai | Hormaz Daruwala",
  description:
    "Hormaz Daruwala built Parsi Calendar - Shenshai with React Native and Expo. Check the date rules and try the calendar on Android, iPhone or desktop.",
  question: "Why can a Parsi birthday move by a day?",
  summary:
    "A Shenshai year lasts 365 days. If a Gregorian leap day falls between birthdays, the same Roj and Mah can arrive a day earlier on the Gregorian calendar. I built Parsi Calendar so families can save a birthday in the calendar they follow and share both dates in one message.",
  publishedOn: "2026-12-12",
  modifiedOn: "2026-12-14",
  image: {
    src: "/parsi-calendar-shenshai.jpg",
    width: 1200,
    height: 630,
    alt: "Parsi Calendar - Shenshai with a golden fire vessel, a lunar dial and pomegranate branches",
    caption: "Cover artwork for Parsi Calendar - Shenshai, my Android app built with React Native and Expo.",
  },
  details: [
    { label: "My role", value: "Design, development and Android release" },
    { label: "Built with", value: "React Native, Expo and TypeScript" },
    { label: "Calendar", value: "Parsi Shenshai and Gregorian dates" },
    { label: "Distribution", value: "Google Play and an installable web app" },
  ],
  breakdown: {
    heading: "How the calendar fits into a day",
    points: [
      "For a quick check, the Today screen shows the Parsi day (Roj) and month (Mah). The home-screen widget puts those details beside the time period (Geh) so you can read them without opening the app.",
      "For planning ahead, the month and week views put festivals alongside personal events. The agenda collects upcoming dates into a list, which is easier to skim when you’re looking for the next family occasion.",
      "On Android, you can check the next reminder before saving an event. A separate widget shows upcoming personal events.",
      "For people using iPhone or desktop, I published a web app. Once its public files are saved, you can open the calendar, prayers and Salgrehs offline. Sign-in and family sync use an internet connection.",
    ],
  },
  reflection: {
    heading: "How do the app and website agree on a date?",
    body: "I check the web converter against the app’s Shenshai calculation for every date from 1900 to 2100. One boundary matters especially for families. On 14 August 2027 the converter shows Vahishtoishti Gatha, the last day of 1396 YZ. The next day starts Fravardin Mah of 1397 YZ.",
  },
  sources: [
    calendarSite, calendarConverter, parsiCalendarListing,
    { label: "Open Parsi Calendar on iPhone or desktop", url: "https://calendar.hormazdaruwala.com/" },
    { label: "Parsi Calendar 2027 with daily Roj and Mah", url: `${calendarSite.url}parsi-calendar-2027` },
    { label: "Rohinton Kadva’s Shenshai dates for August 2027 (PDF, page 27)", url: "https://zoroastrians.net/wp-content/uploads/2025/03/2001-CE-2100-CE-Consolidated-Part-2.pdf#page=27" },
  ],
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

export const stackFlowRepo = "https://github.com/coderhormaz/stackflow";
export const stackFlowSubmission = "https://ethglobal.com/showcase/stackflow-08fes";
const stackFlowSource = `${stackFlowRepo}/blob/ccfa4e75442e3d3e7e182d4356855b593f57d17b/src`;

export const stackFlowStudy = {
  path: "/work/stackflow",
  name: "StackFlow",
  specialty: "PYUSD payments",
  topics: ["PYUSD", "PayPal USD", "ETHOnline 2025", "ETHOnline", "Industrial Hackathon", "payment links", "payment handles", "Pyth Network", "ethers.js"],
  headline: "How StackFlow turns a handle into a PYUSD payment",
  title: "StackFlow PYUSD Payments at ETHOnline 2025 | Hormaz Daruwala",
  description:
    "Hormaz Daruwala explains how StackFlow handles PYUSD requests, QR codes and payment receipts. The ETHOnline 2025 project won Industrial Hackathon 2026.",
  question: "What is StackFlow and which hackathon did it win?",
  summary:
    "StackFlow is a Web3 payments prototype I helped build for the ETHOnline 2025 hackathon. A sender can look up a recipient by handle, scan a QR code or open a payment link to send PayPal USD (PYUSD). Our team later won first place at Industrial Hackathon 2026 with StackFlow.",
  publishedOn: "2026-12-13",
  image: {
    src: "/covers/stackflow.webp",
    width: 1200,
    height: 630,
    alt: "StackFlow at ETHOnline 2025, illustrated with a stack of green cards bearing an @ symbol.",
    caption: "A short handle identifies the recipient. StackFlow looks up the wallet address behind it.",
  },
  details: [
    { label: "My role", value: "Full-stack developer on the StackFlow team" },
    { label: "Built with", value: "React, TypeScript, Supabase and ethers.js" },
    { label: "Hackathon", value: "ETHOnline 2025" },
    { label: "Competition result", value: "First place at Industrial Hackathon 2026" },
  ],
  breakdown: {
    heading: "How does StackFlow turn a payment request into a receipt?",
    ordered: true,
    points: [
      "Imagine two friends splitting a bill. One can show a QR code with just their handle and let the other choose the amount. If they enter their share first, the code carries both the handle and the amount. The scanner recognises either format.",
      "The send screen checks the handle before the sender continues. For example, StackFlow formats “Sam” as “sam@pyusd”, finds the matching user in Supabase and looks up that user’s public wallet address. If the lookup fails, the sender sees an error while they can still correct the name.",
      "If the friends are apart, the recipient can share a payment link. When the payer opens it, StackFlow loads the request and checks whether it is active and within its usage limit. The payer can then review the amount and approve the transfer in their wallet.",
      "The checkout shows that the transfer is waiting for confirmation. Once ethers.js returns a receipt, StackFlow saves its transaction hash against the request in Supabase and refreshes the page data to show the paid state.",
    ],
  },
  reflection: {
    heading: "What if the transfer succeeds but the page still says it failed?",
    body: "The wallet and the app keep separate records. A transfer can succeed on the blockchain just before the database update fails. The prototype routes both failures through the same error handler. I’d give that situation its own screen, keep the transaction hash visible and let the app retry saving the receipt without asking the payer to send money twice.",
  },
  checklist: {
    id: "portfolio-prices",
    heading: "What does the portfolio demo calculate?",
    points: [
      "StackFlow groups tokens into portfolios and requests prices from Pyth Network’s Hermes service. If a request fails, the demo can fall back to sample prices.",
      "The prototype’s valuation function still returns the original amount invested. A live valuation would need the quantity of each token multiplied by its current price, plus a way to flag missing or stale quotes.",
    ],
  },
  sources: [
    { label: "View the StackFlow submission on ETHGlobal", url: stackFlowSubmission },
    { label: "StackFlow repository on GitHub", url: stackFlowRepo },
    { label: "Handle formatting and wallet lookup", url: `${stackFlowSource}/services/handle.ts#L30-L126` },
    { label: "QR requests and payment links", url: `${stackFlowSource}/pages/Receive.tsx#L37-L75` },
    { label: "Scanning a request on the send screen", url: `${stackFlowSource}/pages/Send.tsx#L119-L155` },
    { label: "Wallet confirmation and receipt storage", url: `${stackFlowSource}/pages/PaymentLink.tsx#L183-L244` },
    { label: "Pyth price lookup, fallback data and valuation", url: `${stackFlowSource}/lib/blockchain/pyth.ts#L69-L177` },
  ],
} satisfies CaseStudy;

export const caseStudyIndex = {
  path: "/case-studies",
  title: "Web, Mobile & Web3 Case Studies | Hormaz Daruwala",
  description: "Explore case studies by Hormaz Daruwala, a Mumbai full-stack developer, covering AI Skool’s database migration, StackFlow’s PYUSD payments and mobile apps.",
  intro: "I’m Hormaz Daruwala, a full-stack developer in Mumbai. These case studies follow the decisions behind my work, from moving a school’s course records to a new database to checking when a payment has cleared. Each one links to public code, a team submission or the published product.",
} as const;

export const caseStudies: CaseStudy[] = [
  stackFlowStudy, languageSevaStudy, aiSkoolStudy, uniChainStudy, chainAgentStudy, techShalaStudy, parsiCalendarStudy,
];
