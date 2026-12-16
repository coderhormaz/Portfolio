import { SITE_HOST } from "@/lib/origin";
import {
  aiSkoolStudy, caseStudies, chainAgentStudy, languageSevaStudy, parsiCalendarListing, parsiCalendarStudy,
  stackFlowRepo, stackFlowStudy, stackFlowSubmission, techShalaSite, techShalaStudy,
  uniChainRepo, uniChainStudy, type CaseStudy,
} from "@/data/case-studies";

export const profile = {
  name: "Hormaz Daruwala",
  initials: "HD",
  logo: "/logo.svg",
  roles: [
    "Full Stack Developer",
    "UI/UX Designer",
    "Web3 & Blockchain Engineer",
    "Mobile App Developer",
  ],
  tagline:
    "Freelance full-stack developer in Mumbai. I build Next.js and PostgreSQL platforms for teams managing courses, bookings and orders. I also built Parsi Calendar for Android.",
  email: "hormazdaruwala86@gmail.com",
  phone: "+91 9082920942",
  location: "Mumbai, India",
  portfolio: SITE_HOST,
  github: "https://github.com/coderhormaz",
  linkedin: "https://www.linkedin.com/in/hormazdaruwala/",
  devfolio: "https://devfolio.co/@Hormaz",
  googlePlay: "https://play.google.com/store/apps/developer?id=Hormaz+Daruwala",
  availability: "Open to freelance & full-time",
  resume: "/Hormaz_Resume.pdf",
  resumeLabel: "Hormaz_Daruwala_Resume.pdf",
};

export const stats = [
  { value: "4+", label: "Years of development experience" },
  { value: "20+", label: "Hackathons competed" },
  { value: "2", label: "First place and an ETHMumbai team pool prize" },
  { value: "10+", label: "Live client & Web3 launches" },
];

export const marqueeItems = [
  "Next.js",
  "TypeScript",
  "PostgreSQL",
  "Python",
  "React Native",
  "Three.js",
  "GSAP",
  "Solidity",
  "Web3",
  "VPS / DevOps",
  "Generative AI",
  "Figma",
  "Tailwind",
];

export type Experience = {
  role: string;
  org: string;
  orgDetail: string;
  period: string;
  points: string[];
  tags: string[];
};

export const experiences: Experience[] = [
  {
    role: "Full Stack Developer",
    org: "AI Skool",
    orgDetail: "AI & Robotics EdTech Platform",
    period: "Apr 2026 – Jul 2026",
    points: [
      "Migrated the original site and moved its database from Supabase to self-hosted PostgreSQL.",
      "Used the migrated data to build a new Next.js platform and designed its learner and staff interfaces.",
      "Built course administration, backend APIs, registration, sign-in and role-based access.",
      "Managed the virtual private server, Nginx and HTTPS for the platform.",
    ],
    tags: ["Next.js", "PostgreSQL", "VPS", "Auth", "Nginx"],
  },
  {
    role: "IT Department Head",
    org: "TechShala",
    orgDetail: "Vidyalankar Polytechnic",
    period: "Jul 2025 – Apr 2026",
    points: [
      "Led the college student IT body, overseeing technical projects, workshops and developer mentorship.",
      "Built the TechShala site and admin tools for events, attendance, team membership and certificate checks.",
    ],
    tags: ["Leadership", "Next.js", "PostgreSQL", "Admin Panel"],
  },
  {
    role: "Ethical Hacking Intern",
    org: "Secure Cyber Future",
    orgDetail: "Offensive Security",
    period: "Jun 2025 – Aug 2025",
    points: [
      "Trained in SQLi, XSS, Google Dorking, brute-force and vulnerability assessment.",
      "Ran structured pentest exercises with remediation-focused documentation.",
    ],
    tags: ["Cybersecurity", "Pentesting", "Networking"],
  },
  {
    role: "Team Leader · Code Snipers",
    org: "Smart India Hackathon",
    orgDetail: "National Main Event · 2× Shortlisted",
    period: "2023 · 2024",
    points: [
      "Led teams shortlisted for the SIH main hackathon at the all-India level twice, beyond the internal college round.",
      "Chose the stack, split the work across the team and prepared the demo for judging.",
    ],
    tags: ["Leadership", "Strategy", "Full Stack"],
  },
];

export type Project = {
  title: string;
  subtitle: string;
  description: string;
  tags: string[];
  /** Earlier portfolio names and common search terms for the same project. */
  aliases?: string[];
  /** Project website or submission */
  link?: string;
  caseStudy?: CaseStudy["path"];
  institutional?: boolean;
  /** source repository */
  repo?: string;
  alternateRepo?: string;
  linkLabel?: string;
  featured?: boolean;
  image?: string;
  award?: "bounty" | "first" | null;
  /** year shipped */
  year?: string;
  /** what I owned on the build */
  role?: string;
  /** case-study detail lines, shown in the overlay */
  highlights?: string[];
  metrics?: { v: string; l: string }[];
};

export type Build = Project & { image: string; category: "AI" | "Web3" | "Apps" | "Web" | "Tools" };

export function projectAnchor(project: Project) {
  return "project-" + project.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/-$/, "");
}

export function projectPath(project: Project) {
  return project.caseStudy ?? `/projects#${projectAnchor(project)}`;
}

export function matchesProject(project: Project, query: string) {
  const study = caseStudies.find((item) => item.path === project.caseStudy);
  return [
    project.title, project.subtitle, project.description, project.linkLabel, project.repo, project.alternateRepo, project.role, ...project.tags,
    ...(project.aliases ?? []), ...(study ? ["case study", study.headline, ...study.topics] : []),
  ]
    .join(" ").toLowerCase().includes(query.toLowerCase());
}

export const clientProjects: (Project & { link: string })[] = [
  {
    title: aiSkoolStudy.name,
    subtitle: "Robotics & coding courses",
    description:
      "I migrated AI Skool’s data from Supabase, then built a new learning platform with course previews and publishing tools for teachers.",
    tags: ["Next.js", "PostgreSQL", "Nginx"],
    link: "https://aiskool.com/",
    linkLabel: "aiskool.com",
    caseStudy: aiSkoolStudy.path,
    featured: true,
    image: aiSkoolStudy.image.src,
    year: "2026",
    role: "Full-stack development and UI/UX design",
    highlights: [
      "Moved the existing site and its database to self-hosted PostgreSQL before building the new application.",
      "Redesigned course discovery around individual courses and grade-level programmes.",
      "Built course publishing tools, backend APIs, sign-in and role-based access.",
    ],
  },
  {
    title: languageSevaStudy.name,
    caseStudy: languageSevaStudy.path,
    subtitle: "Language training",
    description:
      "Learners can compare classes, sign in and verify their certificates. Businesses can request translation and interpreting services.",
    tags: ["Next.js", "Prisma", "PostgreSQL"],
    link: "https://languageseva.com/",
    linkLabel: "languageseva.com",
    image: languageSevaStudy.image.src,
    year: "2026",
    role: "Full-stack development and design",
  },
  {
    title: techShalaStudy.name,
    subtitle: "Campus events",
    description:
      "I built event pages and an admin dashboard for Vidyalankar Polytechnic’s student committee to manage workshops, attendance and certificates.",
    tags: ["Next.js", "Supabase", "TypeScript"],
    link: techShalaSite.url,
    linkLabel: "Visit site",
    caseStudy: techShalaStudy.path,
    institutional: true,
    year: "2025–2026",
    role: "IT Department Head and platform developer",
  },
  {
    title: "Markobenz Industries",
    subtitle: "Manufacturing",
    description:
      "Buyers can compare grades of expandable polystyrene, check the manufacturer’s quality policies and request a quote from the sales team.",
    tags: ["Next.js", "Supabase", "Radix UI"],
    link: "https://www.markobenz.com/",
    linkLabel: "markobenz.com",
    image: "/markobenz.jpg",
    year: "2026",
    role: "Full-stack development and design",
  },
  {
    title: "Marudhar Metal & Alloys",
    subtitle: "Industrial materials",
    description:
      "I built a product catalogue for alloy buyers and a content editor so the Marudhar team can update the company’s website themselves.",
    tags: ["Next.js", "Supabase", "PostgreSQL"],
    link: "https://www.marudharmetals.com/",
    linkLabel: "marudharmetals.com",
    image: "/marudhar-metals.jpg",
    year: "2025",
    role: "Full-stack development and SEO",
  },
  {
    title: "Discover Technologies",
    subtitle: "Software studio",
    description:
      "I designed separate paths for companies choosing a software studio and students looking for internships. Each project links to the finished site.",
    tags: ["Next.js", "Drizzle", "PostgreSQL"],
    link: "https://discovertechnologies.co.in/",
    linkLabel: "discovertechnologies.co.in",
    image: "/discover-technologies.jpg",
    year: "2026",
    role: "Full-stack development and design",
  },
  {
    title: "Auranext",
    subtitle: "Skin clinic & online shop",
    description:
      "Patients can book a consultation with Dr. Tarannum Khan or order skincare products. The clinic can track orders, stock and revenue.",
    tags: ["Next.js", "Supabase", "Razorpay"],
    link: "https://www.tarannumkhan.in/",
    linkLabel: "tarannumkhan.in",
    featured: true,
    image: "/auranext-cover.webp",
    year: "2026",
    role: "Full-stack development and design",
  },
];

export const stackFlow = {
  title: stackFlowStudy.name,
  aliases: ["Global Borderless Payments"],
  category: "Web3",
  subtitle: "ETHOnline 2025",
  description:
    "Our prototype for PYUSD payments by handle, QR code or payment link won first place at Industrial Hackathon 2026.",
  tags: ["React", "TypeScript", "Supabase", "ethers.js", "PYUSD", "Pyth"],
  link: stackFlowSubmission,
  linkLabel: "ETHGlobal",
  repo: stackFlowRepo,
  caseStudy: stackFlowStudy.path,
  award: "first",
  image: stackFlowStudy.image.src,
  year: "2025",
  role: "Full-stack development",
  highlights: [
    "A handle lookup turns a short payment name into the recipient’s wallet address.",
    "A payment request can be shared as a link or QR code.",
    "The portfolio demo fetches token prices from Pyth, with sample data as a fallback. The total still shows the original investment.",
  ],
} satisfies Build;

export const personalProjects: Build[] = [
  stackFlow,
  {
    title: "ChainAgent Marketplace",
    category: "Web3",
    subtitle: "ETHMumbai 2026",
    description:
      "Our team used ENS to help buyers find AI providers and x402 to pay for one query at a time in USDC on Base Sepolia.",
    tags: ["Base Sepolia", "USDC", "x402", "ENS", "TypeScript", "Express"],
    image: chainAgentStudy.image.src,
    award: "bounty",
    featured: true,
    year: "2026",
    role: "Code Blockerz team member",
    link: "https://devfolio.co/projects/creditfloweth-4b13",
    linkLabel: "Devfolio",
    caseStudy: chainAgentStudy.path,
    repo: "https://github.com/coderhormaz/chainagent-marketplace",
    highlights: [
      "The team used x402 to request a USDC payment for each AI query.",
      "ENS records help buyers find provider endpoints and pricing.",
      "The source repository documents payment verification on the Base Sepolia testnet.",
    ],
    metrics: [
      { v: "USDC", l: "per-query settlement" },
      { v: "Base Sepolia", l: "settlement testnet" },
      { v: "ENS pool prize", l: "ETHMumbai 2026" },
    ],
  },
  {
    title: "SettleKit",
    category: "Web3",
    subtitle: "USDT checkout",
    description:
      "A Whitechain checkout prototype that settles payments directly with merchants. Refunds return to the original payer, and a recovery flow retries missed store notifications.",
    tags: ["TypeScript", "Solidity", "USDT", "Chainlink CRE"],
    year: "2026",
    role: "Web3 development",
    image: "/covers/settlekit.webp",
    repo: "https://github.com/coderhormaz/SettleKit",
    highlights: [
      "The merchant dashboard and independent accounting records help reconcile a payment when the store misses a notification.",
    ],
  },
  {
    title: "Multilingual Voice RAG",
    category: "AI",
    subtitle: "Voice search",
    description:
      "A voice assistant that transcribes a spoken question, searches documents and checks whether the evidence supports an answer. It can decline when evidence is missing.",
    tags: ["Python", "FastAPI", "Qdrant", "Sarvam"],
    year: "2026",
    role: "AI development",
    image: "/covers/multilingual-voice-rag.webp",
    repo: "https://github.com/coderhormaz/multilingual-voice-rag",
    highlights: [
      "The pipeline combines dense and sparse retrieval. A separate check decides whether the retrieved text supports the proposed answer.",
    ],
  },
  {
    title: "Fraud Investigation Agent",
    category: "AI",
    subtitle: "Graph analysis",
    description:
      "An investigation prototype that traces relationships in a transaction graph, collects evidence for an alert and recommends a next step for an analyst to review.",
    tags: ["Python", "TigerGraph", "GSQL"],
    year: "2026",
    role: "AI development",
    image: "/covers/fraud-investigation-agent.webp",
    repo: "https://github.com/coderhormaz/fraud-investigation-agent",
    highlights: [
      "The case record separates evidence, uncertainty and the approvals needed for a proposed action.",
    ],
  },
  {
    title: uniChainStudy.name,
    aliases: ["University Management on Blockchain"],
    category: "Web3",
    subtitle: "Internal hackathon · 2025",
    description:
      "A university management prototype for scheduling classes, taking QR attendance and issuing degree certificates on a blockchain.",
    tags: ["Next.js", "Supabase", "Solidity", "IPFS", "TypeScript", "ethers.js"],
    year: "2025",
    role: "Full-stack development and smart contracts",
    image: uniChainStudy.image.src,
    caseStudy: uniChainStudy.path,
    repo: uniChainRepo,
    highlights: [
      "The timetable generator flags conflicts that need staff review.",
      "Students can check in with a QR code or enter their session ID manually.",
      "The degree workflow generates a PDF, uploads it to IPFS and records its reference in an ERC-721 collection.",
    ],
  },
  {
    title: "DECM Web3 Agentic Commerce",
    category: "Web3",
    subtitle: "Digital commerce",
    description:
      "A commerce prototype pairing Solidity contracts with Python agents. Hardhat handles contract compilation and testing, with OpenZeppelin libraries for the on-chain components.",
    tags: ["Solidity", "Hardhat", "OpenZeppelin", "Python"],
    year: "2026",
    role: "Web3 development",
    image: "/covers/decm-web3-agentic-commerce.webp",
    repo: "https://github.com/coderhormaz/DECM-Web3-Agentic-Commerce",
    highlights: [
      "The repository separates the contract code from the off-chain agents so the two parts can be examined independently.",
    ],
  },
  {
    title: parsiCalendarStudy.name,
    category: "Apps",
    subtitle: "Shenshai calendar for Android",
    description:
      "A React Native app for Parsi dates, festivals and family events. Check the Shenshai date on a home-screen widget or set a reminder for an upcoming Navjote.",
    link: parsiCalendarListing.url,
    linkLabel: "View on Google Play",
    caseStudy: parsiCalendarStudy.path,
    tags: ["React Native", "Expo", "TypeScript", "Mobile"],
    image: "/covers/parsi-calendar.webp",
    year: "2026",
    role: "Sole developer · design · release",
    highlights: [
      "Built the Parsi and Gregorian event model so both calendars stay in sync from one dataset.",
      "Added reminders with a preview of when each notification will fire.",
      "Designed home-screen widgets for the current Parsi date and upcoming personal events.",
    ],
    metrics: [
      { v: "1", l: "app on Play Store" },
      { v: "3", l: "calendar views" },
      { v: "RN", l: "React Native + Expo" },
    ],
  },
  {
    title: "MultiMind Arena",
    category: "AI",
    subtitle: "Multi-agent AI",
    description:
      "A controller assigns a question to specialist AI agents. They propose and critique answers, then a judge combines their findings while the interface streams progress.",
    tags: ["Python", "FastAPI", "Next.js", "SSE"],
    year: "2025",
    role: "AI development",
    image: "/covers/multimind-arena.webp",
    repo: "https://github.com/coderhormaz/multimind-arena",
    highlights: [
      "The controller chooses the workflow for each question. Server-sent events show the intermediate steps before the final answer arrives.",
    ],
  },
  {
    title: "Avalanche AI Assistant",
    category: "Web3",
    subtitle: "Blockchain commands",
    description:
      "A chat interface for sending AVAX, creating tokens and minting NFTs with metadata stored on IPFS.",
    tags: ["TypeScript", "React", "Avalanche", "IPFS", "Gemini"],
    image: "/covers/avalanche-ai-assistant.webp",
    year: "2025",
    role: "Full-stack development and AI integration",
    repo: "https://github.com/coderhormaz/avalanche-ai-assistant",
    link: "https://avax-ai.vercel.app/",
    linkLabel: "Demo",
    highlights: [
      "The chat interface translates a request into an Avalanche transaction.",
      "The assistant supports Avalanche mainnet and the Fuji testnet.",
      "The NFT workflow uses Lighthouse to upload metadata to IPFS.",
    ],
  },
  {
    title: "Vibe Tune AI",
    category: "AI",
    subtitle: "Music recommendations",
    description:
      "A music player that suggests tracks based on facial expressions. Voice controls handle search and playback, and a timeline shows changes in mood.",
    tags: ["React", "TypeScript", "Vite", "Spotify API"],
    repo: "https://github.com/coderhormaz/vibe-tune-ai",
    link: "https://vibe-tune-ai.vercel.app/",
    linkLabel: "Demo",
    image: "/covers/vibe-tune-ai.webp",
    year: "2025",
    role: "Full-stack development and ML integration",
    highlights: [
      "Facial analysis informs the music recommendations.",
      "Voice commands control search and playback.",
      "The timeline groups mood readings so listeners can see how they changed during a session.",
    ],
  },
  {
    title: "Mental Wellness Companion App",
    category: "Apps",
    subtitle: "Mobile app · Private repository",
    description:
      "A mobile app for daily mood check-ins and AI text chat. People can look back at their mood history and pick up a previous conversation.",
    tags: ["React Native", "Expo", "TypeScript", "Supabase", "OpenRouter"],
    image: "/covers/mental-wellness-companion.webp",
    year: "2025",
    role: "Mobile development and product design",
    highlights: [
      "Supabase handles sign-in and stores chat messages and daily mood entries in PostgreSQL.",
      "The text chat uses Llama 3.3 70B through OpenRouter. A separate keyword check displays helpline information when it finds a match.",
      "Zustand manages interface state and React Query handles data from the server.",
      "The app supports personal check-ins. It does not replace professional mental health care.",
    ],
  },
  {
    title: "AI Trading Agent",
    aliases: ["AI DeFi Trading Assistant"],
    category: "Web3",
    subtitle: "ETHGlobal New Delhi 2025",
    description:
      "A chat prototype that uses Gemini to turn a swap request into a Uniswap V3 trade on Polygon for the user to review.",
    tags: ["React", "TypeScript", "Gemini", "Polygon", "Uniswap V3"],
    repo: "https://github.com/coderhormaz/ai-trading-agent",
    image: "/covers/ai-trading-agent.webp",
    year: "2025",
    role: "Full-stack development and swap integration",
    highlights: [
      "The interface asks the user to confirm a proposed swap before execution.",
      "Transaction links open on Polygonscan.",
      "This hackathon prototype is for demonstration only. Keep real wallets and funds out of the demo.",
    ],
  },
  {
    title: "SherlockLogs",
    category: "AI",
    subtitle: "Log analysis",
    description:
      "An incident review tool for junior analysts. It parses system and authentication logs and uses reference material to explain the sequence of events in plain language.",
    tags: ["Python", "SQLite", "FAISS", "Gemini"],
    year: "2026",
    role: "AI development",
    image: "/covers/sherlocklogs.webp",
    repo: "https://github.com/coderhormaz/sherlocklogs",
    highlights: [
      "The project connects log parsing to a search over reference documents so a reader can place individual entries in context.",
    ],
  },
  {
    title: "Student Task Planner",
    category: "Apps",
    subtitle: "Android study planner",
    description:
      "An Android planner with subtasks, a calendar and weekly completion charts. Room stores tasks on the device and Supabase supports synchronisation.",
    tags: ["Android", "Java", "Room", "Supabase"],
    year: "2026",
    role: "Android development",
    image: "/covers/student-task-planner.webp",
    repo: "https://github.com/coderhormaz/student-task-planner",
    highlights: [
      "Users can undo a completion or deletion and choose a date to review the tasks due that day.",
    ],
  },
  {
    title: "FinanceAI",
    category: "Apps",
    subtitle: "Tatva hackathon",
    description:
      "A personal finance dashboard that brings transaction history, savings goals, reminders and spending insights into one view.",
    tags: ["Next.js", "React", "Supabase", "Zod"],
    year: "2025",
    role: "Dashboard development",
    image: "/covers/financeai.webp",
    repo: "https://github.com/coderhormaz/financeai",
    link: "https://tatva-hack.vercel.app/",
    linkLabel: "Demo",
    highlights: [
      "The app uses Supabase for sign-in and stored records. React Hook Form and Zod handle form input.",
    ],
  },
  {
    title: "opBNB AI Assistant",
    aliases: ["AI Smart Contract Deployer"],
    category: "Web3",
    subtitle: "BNB hackathon",
    description:
      "A BNB hackathon project for asking questions about opBNB and deploying smart contracts through a chat interface.",
    tags: ["TypeScript", "React", "opBNB", "ethers.js", "Supabase", "Zustand"],
    image: "/covers/opbnb-ai-assistant.webp",
    year: "2025",
    role: "Full-stack development and design",
    alternateRepo: "https://github.com/coderhormaz/chain-agent",
    repo: "https://github.com/coderhormaz/opbnb-ai-assistant",
    link: "https://bnb-hackathon-bombay.vercel.app/",
    linkLabel: "Demo",
    highlights: [
      "Supabase handles email and password sign-in.",
      "The app can create a wallet for a new user.",
      "The AI Smart Contract Deployer flow lets users describe a token or NFT in a chat message.",
    ],
  },
  {
    title: "Frame In Goa",
    aliases: ["HH Goa Task 1"],
    category: "Tools",
    subtitle: "HH Goa 2026",
    description:
      "A browser-based profile frame and builder ID generator. Choose a photo, adjust its crop and preview the design before exporting a high-resolution PNG.",
    tags: ["Next.js", "TypeScript", "Canvas"],
    year: "2026",
    role: "Frontend development",
    image: "/covers/hhgoa-task1.webp",
    repo: "https://github.com/coderhormaz/hhgoa-task1",
    link: "https://hh-goa-task1-beta.vercel.app/",
    linkLabel: "Demo",
    highlights: [
      "The browser handles HEIC conversion, composition and image export locally.",
    ],
  },
  {
    title: "DecentralVote",
    category: "Web3",
    subtitle: "Voting on Base",
    description:
      "A voting prototype with three candidates. A Solidity contract limits each wallet address to one vote, and a results view visualises the totals.",
    tags: ["React", "Solidity", "Base", "MetaMask"],
    year: "2025",
    role: "Web3 development",
    image: "/covers/decentralvote.webp",
    repo: "https://github.com/coderhormaz/decentralvote",
    highlights: [
      "A demo mode lets visitors explore the interface without submitting a vote. A wallet address is the unit the contract counts.",
    ],
  },
  {
    title: "Sepolia Token & NFT Creator",
    aliases: ["TokenPlusNFT Launcher"],
    category: "Web3",
    subtitle: "Drawing board & minting",
    description:
      "A drawing board for creating NFT artwork, with a wallet connection and a separate flow for launching ERC-20 tokens.",
    tags: ["React", "Solidity", "ethers.js", "MetaMask"],
    image: "/covers/sepolia-token-nft-creator.webp",
    year: "2025",
    role: "Smart contracts and frontend",
    repo: "https://github.com/coderhormaz/sepolia-token-nft-creator",
    link: "https://kingsdontquit.netlify.app/",
    linkLabel: "Base demo",
    highlights: [
      "The drawing board supports colour selection, brush sizes and undo.",
      "The public repository documents Ethereum Sepolia. The hosted demo shows the Base version.",
      "The token creation form is separate from the artwork and NFT workflow.",
    ],
  },
  {
    title: "Portfolio",
    category: "Web",
    subtitle: "This website",
    description:
      "My current portfolio pairs an animated Next.js interface with server-rendered case studies, Markdown pages and a public project API on Cloudflare Workers.",
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "Cloudflare"],
    year: "2026",
    role: "Full-stack development",
    image: "/covers/portfolio.webp",
    repo: "https://github.com/coderhormaz/Portfolio",
    link: "https://hormazdaruwala.com/",
    linkLabel: "Website",
    highlights: [
      "The HTML, Markdown and JSON views use the same project data, including the case studies and public source links.",
    ],
  },
  {
    title: "Anom",
    category: "Web3",
    subtitle: "On-chain messages",
    description:
      "A prototype for posting a message without a display name. The React interface connects to a Solidity contract that stores the entries.",
    tags: ["React", "TypeScript", "Vite", "Solidity"],
    year: "2025",
    role: "Web3 development",
    image: "/covers/anom.webp",
    repo: "https://github.com/coderhormaz/anom",
    highlights: [
      "The public source includes the Confessions contract and a web interface. A public blockchain can still expose transaction metadata.",
    ],
  },
  {
    title: "Blockchain Donation System",
    category: "Web3",
    subtitle: "DonationTracker",
    description:
      "A campaign dashboard prototype with wallet interaction, donation pages and charts showing donation activity.",
    tags: ["React", "TypeScript", "ethers.js", "Recharts"],
    year: "2025",
    role: "Web3 development",
    image: "/covers/blockchain-donation-system.webp",
    repo: "https://github.com/coderhormaz/blockchain-donation-system",
    link: "https://blockchain-donation-system-main.vercel.app/",
    linkLabel: "Demo",
    highlights: [
      "The public repository contains the frontend. Recharts presents campaign activity and ethers.js connects the wallet interface.",
    ],
  },
  {
    title: "Blockchain Workshop",
    category: "Web3",
    subtitle: "PayETH demo",
    description:
      "A workshop example connecting a plain HTML payment screen to a Solidity contract. The page uses ethers.js to send a payment from a connected wallet.",
    tags: ["Solidity", "ethers.js", "HTML", "JavaScript"],
    year: "2026",
    role: "Web3 development",
    image: "/covers/blockchain-workshop.webp",
    repo: "https://github.com/coderhormaz/blockchain-workshop",
    highlights: [
      "The static page and PayETH contract keep the wallet and contract interaction easy to follow during a workshop.",
    ],
  },
  {
    title: "Public Address Board",
    category: "Web",
    subtitle: "Community board",
    description:
      "A Next.js exercise in submitting entries to a shared board. The board displays the same records to all visitors.",
    tags: ["Next.js", "Neon", "PostgreSQL", "Tailwind CSS"],
    year: "2026",
    role: "Full-stack development",
    image: "/covers/public-board.webp",
    repo: "https://github.com/coderhormaz/public-board",
    highlights: [
      "Entries are public. The project uses a serverless PostgreSQL database and an App Router interface.",
    ],
  },
  {
    title: "Urbania Welfare Donation",
    category: "Web",
    subtitle: "Community website",
    description:
      "A multi-page frontend for Urbania Welfare Community Center, with pages for events, services, volunteering and donation information.",
    tags: ["HTML", "CSS", "JavaScript"],
    year: "2025",
    role: "Frontend development",
    image: "/covers/urbania-welfare-donation.webp",
    repo: "https://github.com/coderhormaz/urbania-welfare-donation",
    link: "https://hackathon-donation.netlify.app/",
    linkLabel: "Demo",
    highlights: [
      "The donation page presents information for supporters. The public project covers the front end only.",
    ],
  },
  {
    title: "Lightship Clone",
    category: "Web",
    subtitle: "Animation study",
    description:
      "A frontend practice project that uses a sequence of 92 van images to animate the Lightship landing page as you scroll.",
    tags: ["HTML", "CSS", "JavaScript"],
    image: "/covers/lightship-clone.webp",
    year: "2025",
    role: "Frontend and animation",
    link: "https://hormaz-lightship.netlify.app/",
    linkLabel: "Demo",
    repo: "https://github.com/coderhormaz/lightship-clone",
    highlights: [
      "A frame sequence drives the van animation.",
      "The page pairs the animation with video sections in a static HTML build.",
    ],
  },
  {
    title: "Selemen Clone",
    category: "Web",
    subtitle: "Animation · responsive rebuild",
    description:
      "A single-page design study exploring how images, large type and scroll transitions work together on the Selemen website.",
    tags: ["HTML", "CSS", "JavaScript"],
    image: "/covers/selemen-clone.webp",
    year: "2025",
    role: "Frontend · animation",
    link: "https://hormaz-selemen.netlify.app/",
    linkLabel: "Demo",
    repo: "https://github.com/coderhormaz/selemen-clone",
    highlights: [
      "The practice build uses HTML, CSS and JavaScript.",
      "The single-page layout pairs scroll animations with responsive typography.",
    ],
  },
  {
    title: "MOQO Clone",
    category: "Web",
    subtitle: "Frontend practice",
    description:
      "A single-page design exercise inspired by the MOQO ice cream website, built with plain HTML, CSS and JavaScript.",
    tags: ["HTML", "CSS", "JavaScript"],
    year: "2024",
    role: "Frontend development",
    image: "/covers/moqo-clone.webp",
    repo: "https://github.com/coderhormaz/moqo-clone",
    link: "https://hormaz-moqo.netlify.app/",
    linkLabel: "Demo",
    highlights: [
      "A practice project exploring layout and visual identity for a consumer brand.",
    ],
  },
  {
    title: "Fitness Club",
    category: "Web",
    subtitle: "Static website",
    description:
      "A fitness club website with an activity schedule, daily challenges, a quiz and goal-setting pages.",
    tags: ["HTML", "CSS"],
    year: "2024",
    role: "Frontend development",
    image: "/covers/fitness-club.webp",
    repo: "https://github.com/coderhormaz/fitness-club",
    link: "https://fitnessclub-final.netlify.app/",
    linkLabel: "Demo",
    highlights: [
      "The project is organised as static pages with no build step.",
    ],
  },
  {
    title: "Old Portfolio Website",
    category: "Web",
    subtitle: "Portfolio archive",
    description:
      "An earlier version of my portfolio that paired a project showcase with 3D scenes, animation and a contact form.",
    tags: ["Next.js", "Three.js", "GSAP", "React"],
    year: "2025",
    role: "Frontend development",
    image: "/covers/old-portfolio-website.webp",
    repo: "https://github.com/coderhormaz/old-portfolio-website",
    link: "https://hormazold.vercel.app/",
    linkLabel: "Archive",
    highlights: [
      "The site uses React Three Fiber for the 3D elements and Framer Motion for interface transitions.",
    ],
  },
  {
    title: "Ecommerce Website Microproject",
    category: "Web",
    subtitle: "College project",
    description:
      "A React storefront exercise with three sample products. Visitors can add or remove items and move between the catalogue and basket.",
    tags: ["React", "JavaScript", "Vite"],
    year: "2026",
    role: "Frontend development",
    image: "/covers/ecommerce-website-microproject.webp",
    repo: "https://github.com/coderhormaz/ecommerce-website-microproject",
    highlights: [
      "The products are defined in the frontend. The exercise stops at cart interaction and has no payment or login flow.",
    ],
  },
  {
    title: "Coming Soon",
    category: "Web",
    subtitle: "Launch placeholder",
    description:
      "A standalone HTML landing page for use while the rest of a website is under construction.",
    tags: ["HTML"],
    year: "2025",
    role: "Frontend development",
    image: "/covers/coming-soon.webp",
    repo: "https://github.com/coderhormaz/coming-soon",
    highlights: [
      "The entire page runs from a static HTML file with no application server or build pipeline.",
    ],
  },
];

export const projectIndex = {
  path: "/projects",
  title: "Web, AI, Mobile & Blockchain Projects | Hormaz Daruwala",
  description: "Browse projects by Hormaz Daruwala, a Mumbai full-stack developer. Explore AI tools, mobile apps, Web3 prototypes, client websites and public GitHub repositories.",
  intro: "I’m Hormaz Daruwala, a full-stack developer in Mumbai. This collection brings together my hackathon prototypes, mobile apps, AI tools, frontend studies and client work. Open a project to see how it works, the technology I used and the public source code where available.",
} as const;

export const homeBuilds = personalProjects.slice(0, 12);
export const homeProjects = [...clientProjects, ...homeBuilds];

export const otherRepositories = [
  { name: "GitHub profile README", url: "https://github.com/coderhormaz/coderhormaz" },
  { name: "SWOT · fork of the academic domain list", url: "https://github.com/coderhormaz/swot" },
];
export const projects = [...clientProjects, ...personalProjects];
export const projectGroups = [
  { label: "Apps, tools and prototypes", projects: personalProjects },
  { label: "Client and campus work", projects: clientProjects },
];

export type Hackathon = {
  name: string;
  result: string;
  kind: "first" | "bounty" | "selected" | "participant";
};

export const hackathons: Hackathon[] = [
  { name: "ETHMumbai 2026", result: "ENS pool prize · Team Code Blockerz", kind: "bounty" },
  { name: "Industrial Hackathon 2026", result: "1st Place · StackFlow", kind: "first" },
  { name: "Smart India Hackathon", result: "Main Event Shortlist · 2×", kind: "selected" },
  { name: "ETHGlobal New Delhi 2025", result: "Participant", kind: "participant" },
  { name: "ETHOnline 2025", result: "Participant · StackFlow", kind: "participant" },
  { name: "BNB Hackathon", result: "Participant", kind: "participant" },
  { name: "UniChain Internal", result: "Participant", kind: "participant" },
];

export const skillGroups = [
  {
    title: "Core Engineering",
    skills: [
      { name: "Next.js / React", level: 95 },
      { name: "TypeScript", level: 90 },
      { name: "PostgreSQL", level: 88 },
      { name: "Python", level: 86 },
    ],
  },
  {
    title: "Immersive & Web3",
    skills: [
      { name: "React Native / Expo", level: 88 },
      { name: "Three.js / GSAP", level: 82 },
      { name: "Web3 / Solidity", level: 85 },
      { name: "Generative AI", level: 90 },
    ],
  },
  {
    title: "Design & Ops",
    skills: [
      { name: "Figma / Framer", level: 92 },
      { name: "Tailwind / Bootstrap", level: 94 },
      { name: "VPS / DevOps", level: 84 },
      { name: "Adobe XD / PS", level: 78 },
    ],
  },
];

export const education = [
  {
    degree: "B.Tech – Information Technology",
    school: "Shah & Anchor Kutchhi Engineering College",
    period: "2026 – Present",
  },
  {
    degree: "Diploma – Information Technology",
    school: "Vidyalankar Polytechnic",
    period: "2023 – 2026",
  },
  {
    degree: "HSC",
    school: "Sharda Mandir High School",
    period: "2016 – 2023",
  },
];

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Stack", href: "#stack" },
  { label: "Work", href: "#work" },
  { label: "Builds", href: "#builds" },
  { label: "Case studies", href: "#case-studies" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "#contact" },
];
