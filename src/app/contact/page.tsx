import Link from "next/link";
import { pageMetadata, SITE_URL } from "@/lib/site";
import { profile } from "@/data/portfolio";

export const metadata = pageMetadata(
  "/contact",
  "Contact | Hormaz Daruwala",
  "Email Mumbai-based developer Hormaz Daruwala about freelance Next.js and PostgreSQL projects or full-time roles. Include your scope, budget and timeline.",
);

export default function ContactPage() {
  return (
    <section className="mx-auto w-full max-w-3xl px-5 py-28 sm:px-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
              { "@type": "ListItem", position: 2, name: "Contact", item: `${SITE_URL}/contact` },
            ],
          }),
        }}
      />
      <p className="font-mono text-[11px] uppercase tracking-[0.35em] text-[#ff4d00]">Contact · Hormaz Daruwala</p>
      <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">Contact</h1>
      <p className="mt-4 leading-relaxed text-white/60">
        To discuss a freelance project or full-time role, email Hormaz at{" "}
        <a className="underline" href={`mailto:${profile.email}`}>{profile.email}</a>{" "}
        or use the <Link className="underline" href="/#contact">contact form</Link>.
        Include your scope, budget and target launch date. Hormaz works remotely
        from {profile.location}.
      </p>
      <ul className="mt-6 space-y-2 text-white/70">
        <li>Phone: {profile.phone}</li>
        <li><a className="underline" href={profile.github}>GitHub</a></li>
        <li><a className="underline" href={profile.linkedin}>LinkedIn</a></li>
      </ul>
      <p className="mt-6 text-sm text-white/65">
        Agents can validate an inquiry through the <Link className="underline" href="/docs">portfolio API</Link>.
        To send the inquiry, use email or the contact form.
      </p>
    </section>
  );
}
