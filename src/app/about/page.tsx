import { Fragment } from "react";
import Link from "next/link";
import { ABOUT_DESCRIPTION, ABOUT_TITLE, pageMetadata, SITE_URL, WEBSITE_ID } from "@/lib/site";
import { education } from "@/data/portfolio";
import { aiSkoolCredit, aiSkoolStudy, calendarConverter, calendarSite, caseStudyIndex, chainAgentStudy, languageSevaStudy, parsiCalendarListing, parsiCalendarStudy, stackFlowStudy, techShalaStudy } from "@/data/case-studies";
import { officialProfiles } from "@/data/profile-content";
import { breadcrumbs, personSchema, websiteSchema } from "@/lib/structured-data";

export const metadata = pageMetadata("/about", ABOUT_TITLE, ABOUT_DESCRIPTION);

export default function AboutPage() {
  const url = `${SITE_URL}/about`;
  const profilePage = {
    "@type": "ProfilePage",
    "@id": `${url}#profile`,
    url,
    name: "About Hormaz Daruwala",
    description: ABOUT_DESCRIPTION,
    isPartOf: { "@id": WEBSITE_ID },
    breadcrumb: { "@id": `${url}#breadcrumb` },
    mainEntity: personSchema,
  };
  const profilePageJsonLd = {
    "@context": "https://schema.org",
    "@graph": [websiteSchema, profilePage, breadcrumbs("About", url)],
  };

  return (
    <section className="mx-auto w-full max-w-3xl px-5 py-28 sm:px-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(profilePageJsonLd).replace(/</g, "\\u003c") }}
      />
      <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent-soft">Mumbai, India · @coderhormaz</p>
      <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">About Hormaz Daruwala</h1>
      <p className="mt-5 text-lg leading-relaxed text-white/80">
        I’m Hormaz, a freelance full-stack developer in Mumbai. I build web apps in Next.js,
        TypeScript and PostgreSQL. I especially enjoy working on the tools people use behind
        the scenes, like the screen where a teacher publishes a lesson or a clinic checks
        tomorrow’s appointments.
      </p>
      <h2 className="mt-8 text-2xl font-bold">From campus events to online courses</h2>
      <p className="mt-3 leading-relaxed text-white/70">
        At Vidyalankar Polytechnic, I led the IT department of the student committee
        and worked on <Link className="underline" href={techShalaStudy.path}>TechShala’s event platform</Link>.
        Organisers needed to publish workshops, take attendance and check certificates.
        I built the dashboard and APIs for those jobs.
      </p>
      <p className="mt-3 leading-relaxed text-white/70">
        AI Skool already had courses and student accounts. I migrated the database to
        self-hosted PostgreSQL, then built a new site around those records. The{" "}
        <Link className="underline" href={aiSkoolStudy.path}>migration case study</Link>{" "}
        shows the new course catalogue and includes a checklist for teams planning a similar move.
        AI Skool also <a className="underline" href={aiSkoolCredit.url}>documents my role</a>.
      </p>
      <p className="mt-3 leading-relaxed text-white/70">
        For <Link className="underline" href={languageSevaStudy.path}>Language Seva</Link>, I designed separate routes
        for learners comparing courses and businesses requesting translation or interpretation. The public
        certificate checker lets an employer verify a learner’s course record.
      </p>
      <h2 className="mt-8 text-2xl font-bold">An Android app for the Parsi community</h2>
      <p className="mt-3 leading-relaxed text-white/70">
        I built <a className="underline" href={calendarSite.url}>Parsi Calendar - Shenshai</a> with React Native and Expo.
        Read <Link className="underline" href={parsiCalendarStudy.path}>how the app handles birthdays</Link>,{" "}
        <a className="underline" href={calendarConverter.url}>look up today’s Roj and Mah</a> or get the app on{" "}
        <a className="underline" href={parsiCalendarListing.url}>Google Play</a>.
      </p>
      <h2 className="mt-8 text-2xl font-bold">From StackFlow to ChainAgent</h2>
      <p className="mt-3 leading-relaxed text-white/70">
        At the ETHOnline 2025 hackathon, I worked on{" "}
        <Link className="underline" href={stackFlowStudy.path}>StackFlow</Link>, a prototype for
        sending PYUSD by handle, payment link or QR code. Our team went on to win first place
        at Industrial Hackathon 2026 with the project.
      </p>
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
      <h2 className="mt-8 text-2xl font-bold">Find my work</h2>
      <p className="mt-3 leading-relaxed text-white/70">
        <Link className="underline" href={caseStudyIndex.path}>All case studies and projects</Link> ·{" "}
        {officialProfiles.map(({ label, url }) => (
          <Fragment key={url}>
            <a rel="me" className="underline" href={url}>{label}</a> ·{" "}
          </Fragment>
        ))}
        <Link className="underline" href="/developers">Developer resources</Link>
      </p>
      <div className="mt-8 flex flex-wrap items-center gap-5">
        <Link href="/contact" className="rounded-full bg-bone px-5 py-3 font-bold text-ink hover:bg-accent-soft">Contact me</Link>
        <Link href="/pricing" className="underline underline-offset-4">Freelance pricing and scope</Link>
      </div>
    </section>
  );
}
