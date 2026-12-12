import Link from "next/link";
import { aiSkoolStudy, parsiCalendarStudy } from "@/data/case-studies";
import { breadcrumbs, personSchema } from "@/lib/structured-data";
import { formatPrice, platformStartingPriceLabel, priceSpecification, pricingTiers } from "@/data/pricing";
import { pageMetadata, PERSON_ID, PRICING_DESCRIPTION, PRICING_TITLE, SITE_URL } from "@/lib/site";

export const metadata = pageMetadata("/pricing", PRICING_TITLE, PRICING_DESCRIPTION);

export default function PricingPage() {
  const url = `${SITE_URL}/pricing`;
  const service = {
    "@type": "Service",
    "@id": `${url}#service`,
    name: "Freelance Next.js, Web3 and mobile development",
    provider: { "@id": PERSON_ID },
    areaServed: "Worldwide",
    url,
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Freelance development services",
      itemListElement: pricingTiers.map((tier) => ({
        "@type": "Offer",
        name: tier.name,
        url,
        itemOffered: { "@type": "Service", name: tier.name, description: tier.scope.join(" · ") },
        priceSpecification: priceSpecification(tier),
        seller: { "@id": PERSON_ID },
      })),
    },
  };
  const schema = {
    "@context": "https://schema.org",
    "@graph": [personSchema, service, breadcrumbs("Pricing", url)],
  };
  return (
    <section className="mx-auto w-full max-w-4xl px-5 py-28 sm:px-6">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      <p className="font-mono text-[11px] uppercase tracking-[0.35em] text-[#ff4d00]">Pricing · Hormaz Daruwala</p>
      <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">Freelance development pricing</h1>
      <h2 className="mt-8 text-2xl font-bold">How much does a full-stack Next.js project cost?</h2>
      <p className="mt-3 max-w-2xl leading-relaxed text-white/75">
        I charge from <strong className="text-white">{platformStartingPriceLabel}</strong> for a Next.js platform with
        PostgreSQL, login, staff permissions, an admin panel and APIs. I work remotely from Mumbai.
        The final quote depends on what you need to build, which systems it connects to and your timeline.
      </p>
      <table className="mt-8 w-full table-fixed text-left text-sm">
        <caption className="caption-top pb-3 text-left text-sm text-white/65">Published prices in US dollars</caption>
        <thead className="border-y border-white/15 text-white/80">
          <tr>
            <th scope="col" className="w-[28%] py-3 pr-2">Service</th>
            <th scope="col" className="w-[27%] py-3 pr-2">Price</th>
            <th scope="col" className="py-3">Included scope</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-white/15">
          {pricingTiers.map((tier) => (
            <tr key={tier.name} className="align-top">
              <th scope="row" className="py-4 pr-2 font-semibold">{tier.name}</th>
              <td className="break-words py-4 pr-2 font-semibold text-accent-soft">{formatPrice(tier)}</td>
              <td className="py-4 leading-relaxed text-white/75">{tier.scope.join(" · ")}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <h2 className="mt-9 text-2xl font-bold">Which scope fits my project?</h2>
      <p className="mt-3 max-w-2xl leading-relaxed text-white/75">
        A course page with an enquiry form fits the landing page package. If students need
        accounts and teachers need to publish lessons, look at the full-stack package.
        My <Link className="underline" href={aiSkoolStudy.path}>AI Skool case study</Link> shows how those pieces work together.
        For a mobile app with reminders and widgets, see <Link className="underline" href={parsiCalendarStudy.path}>Parsi Calendar</Link>.
      </p>
      <h2 className="mt-8 text-2xl font-bold">What happens after I get in touch?</h2>
      <p className="mt-3 max-w-2xl leading-relaxed text-white/75">
        We can start with a free 30-minute call. I put the scope in writing, show you progress
        each week and hand over the source code. For project builds, payment is split equally
        between the start of work and launch.
      </p>
      <Link href="/contact" className="mt-7 inline-flex min-h-11 items-center rounded-full bg-bone px-5 font-bold text-ink hover:bg-accent-soft">
        Request a quote
      </Link>
    </section>
  );
}
