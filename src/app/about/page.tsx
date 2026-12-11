import Link from "next/link";
import { ABOUT_DESCRIPTION, ABOUT_TITLE, pageMetadata, PERSON_ID, SITE_URL, WEBSITE_ID } from "@/lib/site";
import { profile, education } from "@/data/portfolio";
import { chainAgentStudy, techShalaStudy } from "@/data/case-studies";

export const metadata = pageMetadata("/about", ABOUT_TITLE, ABOUT_DESCRIPTION);

export default function AboutPage() {
  const profilePageJsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "@id": `${SITE_URL}/about#profile`,
    url: `${SITE_URL}/about`,
    name: "About Hormaz Daruwala",
    isPartOf: { "@id": WEBSITE_ID },
    mainEntity: { "@id": PERSON_ID },
  };

  return (
    <section className="mx-auto w-full max-w-3xl px-5 py-28 sm:px-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(profilePageJsonLd).replace(/</g, "\\u003c") }}
      />
      <p className="font-mono text-[11px] uppercase tracking-[0.35em] text-[#ff4d00]">About · Hormaz Daruwala</p>
      <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">About Hormaz Daruwala</h1>
      <h2 className="mt-8 text-2xl font-bold">Who is Hormaz Daruwala?</h2>
      <p className="mt-3 leading-relaxed text-white/70">
        Hormaz Daruwala (coderhormaz) is a full-stack developer based in Mumbai, India,
        who builds web platforms with Next.js, TypeScript and PostgreSQL. At Vidyalankar
        Polytechnic, he helped build TechShala’s student platform, including tools for managing
        events, attendance and teams. His Web3 work includes ChainAgent, a team project
        built at ETHMumbai 2026.
      </p>
      <h2 className="mt-8 text-2xl font-bold">Next.js and PostgreSQL development</h2>
      <p className="mt-3 leading-relaxed text-white/70">
        My full-stack work includes authentication, role-based access, backend APIs and admin
        dashboards. At AISkool I worked on authentication and the move from Supabase to
        self-hosted PostgreSQL. Client work also includes consultation booking, eCommerce and
        corporate content management. See my{" "}
        <Link className="underline" href="/#work">selected web projects</Link> or{" "}
        <Link className="underline" href="/pricing">freelance Next.js pricing</Link>.
      </p>
      <h2 className="mt-8 text-2xl font-bold">What did I build for TechShala?</h2>
      <p className="mt-3 leading-relaxed text-white/70">
        I worked with the TechShala Committee to build Vidyalankar Polytechnic’s student platform,
        including events, an admin dashboard and attendance tools. Read the{" "}
        <Link className="underline" href={techShalaStudy.path}>TechShala case study</Link>.
      </p>
      <h2 className="mt-8 text-2xl font-bold">How does ChainAgent use ENS and x402?</h2>
      <p className="mt-3 leading-relaxed text-white/70">
        Our ETHMumbai 2026 team used ENS to help clients find providers and x402 to request
        per-query USDC payments. The{" "}
        <Link className="underline" href={chainAgentStudy.path}>ChainAgent case study</Link>{" "}
        explains the Base Sepolia payment flow and the team’s ENS pool prize.
      </p>
      <h2 className="mt-8 text-2xl font-bold">Education</h2>
      <ul className="mt-3 space-y-2 text-white/70">
        {education.map((e) => (
          <li key={e.degree}>{e.degree} — {e.school} ({e.period})</li>
        ))}
      </ul>
      <p className="mt-6 text-white/60">
        <a className="underline" href={profile.github}>GitHub</a> ·{" "}
        <a className="underline" href={profile.linkedin}>LinkedIn</a> ·{" "}
        <a className="underline" href={profile.devfolio}>Devfolio</a> ·{" "}
        <Link className="underline" href="/contact">Contact Hormaz</Link> ·{" "}
        <Link className="underline" href="/developers">Developer resources</Link>
      </p>
    </section>
  );
}
