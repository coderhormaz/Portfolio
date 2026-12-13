import { SITE_HOST } from "@/lib/site";
import {
  aiSkoolStudy, caseStudies, caseStudyIndex, chainAgentStudy, parsiCalendarListing, parsiCalendarStudy,
  stackFlowRepo, stackFlowStudy, stackFlowSubmission, techShalaBrief, techShalaStudy,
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
  linkLabel?: string;
  featured?: boolean;
  image?: string;
  video?: string;
  /** Explicit poster override. Otherwise derived: /x.mp4 -> /posters/x.jpg */
  poster?: string;
  award?: "bounty" | "first" | null;
  /** year shipped */
  year?: string;
  /** what I owned on the build */
  role?: string;
  /** case-study detail lines, shown in the overlay */
  highlights?: string[];
  metrics?: { v: string; l: string }[];
};

/**
 * Poster shown before a demo video loads any bytes.
 * Convention: /x.mp4 -> /posters/x.jpg (explicit `poster` wins).
 * Cards use preload="none" + poster so crawlers and visitors never
 * download video until they choose to play it.
 */
export function posterFor(p: { video?: string; poster?: string }): string | undefined {
  if (p.poster) return p.poster;
  if (!p.video) return undefined;
  return p.video.replace(/\.mp4$/i, ".jpg").replace(/^\//, "/posters/");
}

export function projectAnchor(project: Project) {
  return "project-" + project.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/-$/, "");
}

export function projectPath(project: Project) {
  return project.caseStudy ?? `${caseStudyIndex.path}#${projectAnchor(project)}`;
}

export function matchesProject(project: Project, query: string) {
  const study = caseStudies.find((item) => item.path === project.caseStudy);
  return [
    project.title, project.subtitle, project.description, project.repo, project.role, ...project.tags,
    ...(project.aliases ?? []), ...(study ? ["case study", study.headline, ...study.topics] : []),
  ]
    .join(" ").toLowerCase().includes(query.toLowerCase());
}

export const clientProjects: (Project & { image: string; link: string })[] = [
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
    title: "Auranext",
    subtitle: "Skin clinic & online shop",
    description:
      "Patients can book a consultation with Dr. Tarannum Khan or order skincare products. The clinic can track orders, stock and revenue.",
    tags: ["Next.js", "Supabase", "Razorpay"],
    link: "https://www.tarannumkhan.in/",
    linkLabel: "tarannumkhan.in",
    featured: true,
    image: "/auranext.jpg",
    video: "/tarannumkhan.mp4",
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
    title: "Language Seva",
    subtitle: "Language training",
    description:
      "Learners can compare classes, sign in and verify their certificates. Businesses can request translation and interpreting services.",
    tags: ["Next.js", "Prisma", "PostgreSQL"],
    link: "https://languageseva.com/",
    linkLabel: "languageseva.com",
    image: "/language-seva.jpg",
    year: "2026",
    role: "Full-stack development and design",
  },
  {
    title: techShalaStudy.name,
    subtitle: "Campus events",
    description:
      "I built event pages and an admin dashboard for Vidyalankar Polytechnic’s student committee to manage workshops, attendance and certificates.",
    tags: ["Next.js", "Supabase", "TypeScript"],
    link: techShalaBrief.url,
    linkLabel: "Project brief",
    image: "/techshala-community.png",
    caseStudy: techShalaStudy.path,
    institutional: true,
    year: "2025–2026",
    role: "IT Department Head and platform developer",
  },
];

export const stackFlow = {
  title: stackFlowStudy.name,
  aliases: ["Global Borderless Payments"],
  subtitle: "ETHGlobal · ETHOnline 2025",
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
} satisfies Project;

export const personalProjects: Project[] = [
  {
    title: uniChainStudy.name,
    aliases: ["University Management on Blockchain"],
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
  stackFlow,
  {
    title: "ChainAgent Marketplace",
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
    title: "Avalanche AI Assistant",
    subtitle: "Blockchain commands",
    description:
      "A chat interface for sending AVAX, creating tokens and minting NFTs with metadata stored on IPFS.",
    tags: ["TypeScript", "React", "Avalanche", "IPFS", "Gemini"],
    video: "/avaxai.mp4",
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
    title: parsiCalendarStudy.name,
    subtitle: "Shenshai calendar for Android",
    description:
      "A React Native app for Parsi dates, festivals and family events. Check the Shenshai date on a home-screen widget or set a reminder for an upcoming Navjote.",
    link: parsiCalendarListing.url,
    linkLabel: "View on Google Play",
    caseStudy: parsiCalendarStudy.path,
    tags: ["React Native", "Expo", "TypeScript", "Mobile"],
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
    title: "AI Trading Agent",
    aliases: ["AI DeFi Trading Assistant"],
    subtitle: "ETHGlobal New Delhi 2025",
    description:
      "A chat prototype that uses Gemini to turn a swap request into a Uniswap V3 trade on Polygon for the user to review.",
    tags: ["React", "TypeScript", "Gemini", "Polygon", "Uniswap V3"],
    image: "/ai-trading-agent.png",
    repo: "https://github.com/coderhormaz/ai-trading-agent",
    year: "2025",
    role: "Full-stack development and swap integration",
    highlights: [
      "The interface asks the user to confirm a proposed swap before execution.",
      "Transaction links open on Polygonscan.",
      "This hackathon prototype is for demonstration only. Keep real wallets and funds out of the demo.",
    ],
  },
  {
    title: "Vibe Tune AI",
    subtitle: "Music recommendations",
    description:
      "A music player that suggests tracks based on facial expressions. Voice controls handle search and playback, and a timeline shows changes in mood.",
    tags: ["React", "TypeScript", "Vite", "Spotify API"],
    image: "/vibe-tune-ai.jpeg",
    repo: "https://github.com/coderhormaz/vibe-tune-ai",
    link: "https://vibe-tune-ai.vercel.app/",
    linkLabel: "Demo",
    year: "2025",
    role: "Full-stack development and ML integration",
    highlights: [
      "Facial analysis informs the music recommendations.",
      "Voice commands control search and playback.",
      "The timeline groups mood readings so listeners can see how they changed during a session.",
    ],
  },
  {
    title: "opBNB AI Assistant",
    aliases: ["AI Smart Contract Deployer"],
    subtitle: "BNB hackathon",
    description:
      "A BNB hackathon project for asking questions about opBNB and deploying smart contracts through a chat interface.",
    tags: ["TypeScript", "React", "opBNB", "ethers.js", "Supabase", "Zustand"],
    video: "/bnbai.mp4",
    year: "2025",
    role: "Full-stack development and design",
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
    title: "Sepolia Token & NFT Creator",
    aliases: ["TokenPlusNFT Launcher"],
    subtitle: "Drawing board & minting",
    description:
      "A drawing board for creating NFT artwork, with a wallet connection and a separate flow for launching ERC-20 tokens.",
    tags: ["React", "Solidity", "ethers.js", "MetaMask"],
    video: "/basenft.mp4",
    year: "2025",
    role: "Smart contracts and frontend",
    repo: "https://github.com/coderhormaz/sepolia-token-nft-creator",
    link: "https://kingsdontquit.netlify.app/",
    linkLabel: "Base demo",
    highlights: [
      "The drawing board supports colour selection, brush sizes and undo.",
      "The public repository documents Ethereum Sepolia. The hosted demo and video show the Base version.",
      "The token creation form is separate from the artwork and NFT workflow.",
    ],
  },
  {
    title: "Lightship Clone",
    subtitle: "Animation study",
    description:
      "A frontend practice project that uses a sequence of 92 van images to animate the Lightship landing page as you scroll.",
    tags: ["HTML", "CSS", "JavaScript"],
    video: "/Lightship.mp4",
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
    subtitle: "Animation · responsive rebuild",
    description:
      "A single-page design study exploring how images, large type and scroll transitions work together on the Selemen website.",
    tags: ["HTML", "CSS", "JavaScript"],
    video: "/selemen.mp4",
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
    title: "Mental Wellness Companion App",
    subtitle: "Mobile app · Private repository",
    description:
      "A mobile app for daily mood check-ins and AI text chat. People can look back at their mood history and pick up a previous conversation.",
    tags: ["React Native", "Expo", "TypeScript", "Supabase", "OpenRouter"],
    image: "/mental-wellness-companion.jpg",
    year: "2025",
    role: "Mobile development and product design",
    highlights: [
      "Supabase handles sign-in and stores chat messages and daily mood entries in PostgreSQL.",
      "The text chat uses Llama 3.3 70B through OpenRouter. A separate keyword check displays helpline information when it finds a match.",
      "Zustand manages interface state and React Query handles data from the server.",
      "The app supports personal check-ins. It does not replace professional mental health care.",
    ],
  },
];

export const projects = [...clientProjects, ...personalProjects];
export const projectGroups = [
  { id: "client-projects", label: "More client work", projects: clientProjects.filter((p) => !p.caseStudy) },
  { id: "other-builds", label: "More apps and experiments", projects: personalProjects.filter((p) => !p.caseStudy) },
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
  { label: "Work", href: "#work" },
  { label: "Builds", href: "#builds" },
  { label: "Case studies", href: "/case-studies" },
  { label: "Stack", href: "#stack" },
  { label: "Contact", href: "#contact" },
];
