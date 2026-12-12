import Link from "next/link";
import { pageMetadata, SITE_URL, WEBSITE_ID } from "@/lib/site";
import { breadcrumbs, personSchema, websiteSchema } from "@/lib/structured-data";
import { profile } from "@/data/portfolio";
import { ContactForm } from "@/components/Contact";

export const metadata = pageMetadata(
  "/contact",
  "Contact Hormaz Daruwala | Freelance Projects & Roles",
  "Discuss a Next.js project, database migration, Android app or full-time role with Hormaz Daruwala. Send a brief or email him in Mumbai, India.",
);

export default function ContactPage() {
  const url = `${SITE_URL}/contact`;
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      websiteSchema,
      breadcrumbs("Contact", url),
      {
        "@type": "ContactPage",
        "@id": `${url}#page`,
        name: "Contact Hormaz Daruwala",
        url,
        isPartOf: { "@id": WEBSITE_ID },
        breadcrumb: { "@id": `${url}#breadcrumb` },
        mainEntity: { ...personSchema, email: profile.email, telephone: profile.phone },
      },
    ],
  };
  return (
    <section id="contact" className="mx-auto w-full max-w-3xl px-5 py-28 sm:px-6">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent-soft">{profile.location} · Remote</p>
      <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">Contact Hormaz Daruwala</h1>
      <p className="mt-5 leading-relaxed text-white/75">
        Tell me who will use your app, what they need to do and when you’d like to launch.
        If you’re hiring for a full-time role, send the job description and a little about the team.
      </p>
      <div className="mt-4 flex flex-wrap gap-x-5 gap-y-3 text-sm">
        <a className="underline underline-offset-4" href={`mailto:${profile.email}`}>{profile.email}</a>
        <a className="underline underline-offset-4" href={`tel:${profile.phone.replace(/\s/g, "")}`}>{profile.phone}</a>
        <Link href="/pricing" className="text-accent-soft underline underline-offset-4">Check project pricing</Link>
      </div>
      <div className="mt-8 rounded-3xl border border-white/15 bg-white/[0.03]">
        <ContactForm />
      </div>
      <nav aria-label="Profiles and resources" className="mt-6 flex flex-wrap gap-5 text-sm text-white/70">
        <a className="underline" rel="me" href={profile.github}>GitHub</a>
        <a className="underline" rel="me" href={profile.linkedin}>LinkedIn</a>
        <Link className="underline" href="/privacy">Privacy</Link>
        <Link className="underline" href="/docs">Portfolio API</Link>
      </nav>
    </section>
  );
}
