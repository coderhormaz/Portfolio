import {
  aiSkoolStudy, caseStudyIndex, chainAgentStudy, languageSevaCredit, languageSevaStudy,
  parsiCalendarStudy, stackFlowStudy, stackFlowSubmission, techShalaStudy, uniChainStudy,
} from "@/data/case-studies";
import { profile } from "@/data/portfolio";
import { pricingAnswer } from "@/data/pricing";

export const profileSummary =
  "Hormaz Daruwala (coderhormaz) is a freelance full-stack developer in Mumbai, India. He builds learning platforms, booking systems and admin tools with Next.js, TypeScript and PostgreSQL. He rebuilt AI Skool’s learning platform, worked on TechShala at Vidyalankar Polytechnic and published Parsi Calendar for Android. He also contributed to ChainAgent, a team project at ETHMumbai 2026.";

export const officialProfiles = [
  { label: "GitHub", url: profile.github },
  { label: "LinkedIn", url: profile.linkedin },
  { label: "Devfolio", url: profile.devfolio },
  { label: "Google Play", url: profile.googlePlay },
];

export const faqIndex = {
  path: "/faq",
  title: "Hormaz Daruwala FAQ | Freelance Development in Mumbai",
  description: "Where is Hormaz Daruwala based? Find answers about freelance pricing, Next.js development, app projects, hackathon results and how to get in touch.",
  intro: "I’m Hormaz Daruwala, a full-stack developer based in Mumbai, India. Here you’ll find answers about hiring me, how I quote a project and what I’ve built. I’ve linked the relevant case studies and code so you can check the work behind each answer.",
} as const;

export type PortfolioQuestion = {
  id: string;
  question: string;
  answer: string;
  links: { label: string; path: string }[];
  home?: boolean;
};

export const faqGroups: { id: string; name: string; questions: PortfolioQuestion[] }[] = [
  {
    id: "about-hormaz", name: "About Hormaz",
    questions: [
      {
        id: "who-is-hormaz", home: true,
        question: "Who is Hormaz Daruwala?",
        answer: "I’m a full-stack developer based in Mumbai, India. I build websites, learning platforms, mobile apps and Web3 prototypes. My work includes rebuilding AI Skool’s course platform, designing Language Seva’s website and publishing Parsi Calendar for Android. I use coderhormaz on GitHub.",
        links: [{ label: "About Hormaz", path: "/about" }, { label: "Browse my projects", path: "/projects" }],
      },
      {
        id: "remote-work",
        question: "Does Hormaz work with clients outside Mumbai?",
        answer: "Yes. I work remotely from Mumbai and take enquiries from clients in India and abroad. Include your location, time zone and any dates that affect the project in your first message so we can discuss how we would work together.",
        links: [{ label: "Contact me", path: "/contact" }],
      },
      {
        id: "education",
        question: "Where did Hormaz study information technology?",
        answer: "I completed my Diploma in Information Technology at Vidyalankar Polytechnic and started a B.Tech in Information Technology at Shah & Anchor Kutchhi Engineering College in 2026. At Vidyalankar I also worked on TechShala, the student committee’s events platform.",
        links: [{ label: "Education and experience", path: "/about" }, { label: "TechShala", path: techShalaStudy.path }],
      },
      {
        id: "public-code",
        question: "Where can I see Hormaz Daruwala’s GitHub projects?",
        answer: "My GitHub username is coderhormaz. The projects page links to public repositories alongside the technologies and purpose of each build. Client websites and private projects can have a live link or write-up without a public code repository.",
        links: [{ label: "Project catalogue", path: "/projects" }, { label: "GitHub profile", path: profile.github }],
      },
    ],
  },
  {
    id: "working-together", name: "Hiring and pricing",
    questions: [
      {
        id: "availability", home: true,
        question: "Can I hire Hormaz for freelance or full-time work?",
        answer: "I’m open to freelance projects and full-time roles. For freelance work, send the problem you want to solve, what already exists and your target date. For a role, share the team, responsibilities, location and the technologies you use.",
        links: [{ label: "Get in touch", path: "/contact" }],
      },
      {
        id: "pricing", home: true,
        question: "How much does a Next.js project cost?",
        answer: pricingAnswer,
        links: [{ label: "How I quote projects", path: "/pricing" }],
      },
      {
        id: "estimate",
        question: "What changes the cost of a website or app?",
        answer: "A catalogue that visitors can read has a different scope from one where staff can add products, take payments and manage orders. Accounts, user roles, integrations, existing data and launch timing all affect the estimate. A short walk-through of the current process helps me quote the work.",
        links: [{ label: "Pricing and scope", path: "/pricing" }],
      },
      {
        id: "existing-site", home: true,
        question: "Can you rebuild a learning platform using our existing data?",
        answer: "Yes. For AI Skool, I moved the existing database from Supabase to self-hosted PostgreSQL before building a new course catalogue and staff publishing tools. For a similar project I’d first review the records, accounts and permissions that have to survive the move.",
        links: [{ label: "AI Skool migration and rebuild", path: aiSkoolStudy.path }],
      },
      {
        id: "start-project", home: true,
        question: "How do we start a project?",
        answer: "Send a short description of who will use the site or app and what they need to do. Include a link to your current site or a design you like, plus your target date if you have one. We can work out the scope from there.",
        links: [{ label: "Contact Hormaz", path: "/contact" }],
      },
    ],
  },
  {
    id: "client-work", name: "Websites and client work",
    questions: [
      {
        id: "web-stack",
        question: "What technologies does Hormaz use for full-stack websites?",
        answer: "I often use Next.js and TypeScript for the interface and server routes, with PostgreSQL for data. The rest depends on the workflow. Language Seva uses Prisma, AI Skool runs on self-hosted PostgreSQL, and TechShala uses Supabase for its student events platform.",
        links: [{ label: "Web development case studies", path: caseStudyIndex.path }],
      },
      {
        id: "language-seva", home: true,
        question: "Who designed and developed the Language Seva website?",
        answer: "I worked on Language Seva’s design and development. Learners can compare formats and find classes, while businesses have separate paths for document translation and live interpretation. A public certificate check lets someone verify a learner’s course record without signing in.",
        links: [{ label: "Language Seva case study", path: languageSevaStudy.path }, { label: "Language Seva developer credit", path: languageSevaCredit.url }],
      },
      {
        id: "admin-dashboard",
        question: "Can you build an admin dashboard with different staff permissions?",
        answer: "Yes. For TechShala, I separated college email verification from staff permissions. Organisers can manage workshops and attendance, while students use the public event pages. For AI Skool, the staff tools handle lessons, publishing and access to courses.",
        links: [{ label: "TechShala events dashboard", path: techShalaStudy.path }, { label: "AI Skool", path: aiSkoolStudy.path }],
      },
      {
        id: "bookings",
        question: "Have you built a site that combines bookings and an online shop?",
        answer: "Yes. Auranext is the site for Dr. Tarannum Khan’s skin clinic. Patients can book a consultation or browse skincare products, while the clinic can track orders and stock. The project uses Next.js, Supabase and Razorpay.",
        links: [{ label: "Auranext project", path: "/projects#project-auranext" }],
      },
      {
        id: "manufacturing",
        question: "Can you build a product catalogue for a manufacturer?",
        answer: "Yes. On the Markobenz Industries site, buyers can compare product grades and request a quote. For Marudhar Metal & Alloys, I built a catalogue for alloy buyers and an editor that lets staff update website content themselves.",
        links: [{ label: "Client and campus work", path: "/projects#client-projects" }],
      },
    ],
  },
  {
    id: "apps-and-ai", name: "Mobile apps and AI",
    questions: [
      {
        id: "mobile", home: true,
        question: "Have you published a mobile app?",
        answer: "I built Parsi Calendar – Shenshai with React Native and Expo and published it on Google Play. The Android app brings Parsi dates, festivals and family events together, with reminders and home-screen widgets for checking the date and upcoming occasions.",
        links: [{ label: "How I built Parsi Calendar", path: parsiCalendarStudy.path }],
      },
      {
        id: "android-planner",
        question: "Have you worked with native Android as well as React Native?",
        answer: "Yes. My Student Task Planner uses Java and Room on Android. Students can organise tasks by date and category, break work down into subtasks and see completion charts. I’ve also used React Native and Expo for Parsi Calendar and a mental wellness companion app.",
        links: [{ label: "Student Task Planner", path: "/projects#project-student-task-planner" }],
      },
      {
        id: "voice-search",
        question: "How does your multilingual voice search project answer questions?",
        answer: "Multilingual Voice RAG turns speech into text with Sarvam, then searches documents in Qdrant. It checks whether the retrieved text supports the proposed answer. If the evidence is too weak, the system can decline to answer. The public repository describes the retrieval and checking steps.",
        links: [{ label: "Multilingual Voice RAG", path: "/projects#project-multilingual-voice-rag" }],
      },
      {
        id: "ai-agents",
        question: "Which AI agent projects can I review?",
        answer: "MultiMind Arena coordinates specialist agents to propose and critique answers. Fraud Investigation Agent follows relationships in a transaction graph and presents evidence for an analyst. ChainAgent tackles a different question, which is how a client can find a provider and pay for one AI request.",
        links: [{ label: "AI projects", path: "/projects" }, { label: "ChainAgent", path: chainAgentStudy.path }],
      },
    ],
  },
  {
    id: "web3", name: "Web3 and hackathons",
    questions: [
      {
        id: "stackflow", home: true,
        question: "Which hackathon did StackFlow win?",
        answer: "My team won first place at Industrial Hackathon 2026 with StackFlow. We first built the PYUSD payment prototype for the ETHOnline 2025 hackathon. ETHGlobal hosts our submission. The case study explains how payment handles, QR codes and transaction receipts work together.",
        links: [{ label: "StackFlow case study", path: stackFlowStudy.path }, { label: "ETHGlobal submission", path: stackFlowSubmission }],
      },
      {
        id: "ethmumbai",
        question: "What did your team build at ETHMumbai?",
        answer: "I contributed to ChainAgent, a prototype that uses ENS to find AI providers and x402 to request payment per query. We tested USDC payments on Base Sepolia. Our team earned an Ethereum Name Service pool prize at ETHMumbai 2026.",
        links: [{ label: "ChainAgent ENS and x402 case study", path: chainAgentStudy.path }],
      },
      {
        id: "unichain",
        question: "How does UniChain use blockchain for university records?",
        answer: "UniChain is an internal hackathon prototype. The app keeps timetables, attendance and marks in Supabase, where staff can update them. For an issued degree, it generates a PDF, stores it on IPFS and records a reference to it in an ERC-721 collection.",
        links: [{ label: "UniChain case study", path: uniChainStudy.path }],
      },
      {
        id: "payments",
        question: "What payment prototypes has Hormaz built?",
        answer: "StackFlow explores PYUSD payments by handle, QR code or link. SettleKit explores USDT checkout, merchant settlement and original-payer refunds. ChainAgent uses USDC on Base Sepolia to test payment for a single AI request. The repositories describe the scope of each prototype.",
        links: [{ label: "SettleKit", path: "/projects#project-settlekit" }, { label: "StackFlow", path: stackFlowStudy.path }],
      },
    ],
  },
];

export const allFaqs = faqGroups.flatMap((group) => group.questions);
export const portfolioFaqs = allFaqs.filter((item) => item.home);
