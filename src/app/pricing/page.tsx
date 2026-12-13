import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { aiSkoolStudy, parsiCalendarStudy, uniChainStudy } from "@/data/case-studies";
import { breadcrumbs, personSchema } from "@/lib/structured-data";
import { pricingAnswer, services } from "@/data/pricing";
import { pageMetadata, PERSON_ID, PRICING_DESCRIPTION, PRICING_TITLE, SITE_URL } from "@/lib/site";

export const metadata = pageMetadata("/pricing", PRICING_TITLE, PRICING_DESCRIPTION);

export default function PricingPage() {
  const url = `${SITE_URL}/pricing`;
  const service = {
    "@type": "Service",
    "@id": `${url}#service`,
    name: "Freelance web, mobile and Web3 development",
    description: pricingAnswer,
    provider: { "@id": PERSON_ID },
    areaServed: "Worldwide",
    serviceType: services.map(({ name }) => name),
    url,
  };
  const schema = {
    "@context": "https://schema.org",
    "@graph": [personSchema, service, breadcrumbs("Pricing", url)],
  };
  return (
    <section className="mx-auto w-full max-w-5xl px-5 py-28 sm:px-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent-soft">Freelance development · Mumbai</p>
      <h1 className="font-display mt-5 text-balance text-5xl font-bold leading-[1.04] tracking-[-0.05em] sm:text-7xl">
        How much will <span className="font-serif-accent text-[#ff8049]">my project</span> cost?
      </h1>
      <p className="mt-6 max-w-[60ch] text-base leading-relaxed text-bone/80 sm:text-lg">{pricingAnswer}</p>
      <Link href="/contact" className="mt-7 inline-flex min-h-12 items-center gap-3 rounded-md bg-bone px-5 font-bold text-ink transition-colors hover:bg-accent-soft">
        Tell me about your project <ArrowUpRight aria-hidden="true" className="size-5" />
      </Link>

      <h2 className="font-display mt-16 text-3xl font-bold tracking-tight">What goes into a quote?</h2>
      <p className="mt-3 max-w-[62ch] leading-relaxed text-bone/75">
        A page that lists courses and takes enquiries is a different job from a school portal where teachers publish lessons and students sign in. A few details help me estimate the work.
      </p>
      <dl className="mt-6 divide-y divide-white/15 border-y border-white/15">
        {services.map(({ name, scope }) => (
          <div key={name} className="grid gap-2 py-5 sm:grid-cols-[32%_1fr] sm:gap-5">
            <dt className="font-display text-lg font-bold">{name}</dt>
            <dd className="max-w-[56ch] leading-relaxed text-bone/75">{scope}</dd>
          </div>
        ))}
      </dl>
      <h2 className="font-display mt-12 text-3xl font-bold tracking-tight">Still working out the details?</h2>
      <p className="mt-3 max-w-[62ch] leading-relaxed text-bone/75">
        A short message is enough. If you have an example in mind, send a link and tell me which part you like. You can also point to something from my work.
      </p>
      <nav aria-label="Project examples" className="mt-5 flex flex-wrap gap-x-6 gap-y-2">
        {[aiSkoolStudy, parsiCalendarStudy, uniChainStudy].map((study) => (
          <Link key={study.path} href={study.path} className="inline-flex min-h-11 items-center gap-1 text-sm text-bone underline underline-offset-4 hover:text-accent-soft">
            {study.name} <ArrowUpRight className="size-4 text-accent-soft" aria-hidden="true" />
          </Link>
        ))}
      </nav>
    </section>
  );
}
