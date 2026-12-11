import Link from "next/link";
import { formatPrice, platformStartingPriceLabel, priceSpecification, pricingTiers } from "@/data/pricing";
import { pageMetadata, PERSON_ID, PRICING_DESCRIPTION, PRICING_TITLE, SITE_URL } from "@/lib/site";

export const metadata = pageMetadata("/pricing", PRICING_TITLE, PRICING_DESCRIPTION);

export default function PricingPage() {
  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Freelance Next.js, Web3 and mobile development",
    provider: { "@id": PERSON_ID },
    areaServed: "Worldwide",
    url: `${SITE_URL}/pricing`,
  };
  const offerJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: pricingTiers.map((tier, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "Offer",
        name: tier.name,
        url: `${SITE_URL}/pricing`,
        priceSpecification: priceSpecification(tier),
        seller: { "@id": PERSON_ID },
      },
    })),
  };
  return (
    <section className="mx-auto w-full max-w-4xl px-5 py-28 sm:px-6">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(offerJsonLd).replace(/</g, "\\u003c") }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd).replace(/</g, "\\u003c") }} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
              { "@type": "ListItem", position: 2, name: "Pricing", item: `${SITE_URL}/pricing` },
            ],
          }),
        }}
      />
      <p className="font-mono text-[11px] uppercase tracking-[0.35em] text-[#ff4d00]">Pricing · Hormaz Daruwala</p>
      <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">Freelance pricing</h1>
      <h2 className="mt-8 text-2xl font-bold">How much does a full-stack Next.js project cost?</h2>
      <p className="mt-3 max-w-2xl leading-relaxed text-white/75">
        A full-stack Next.js platform starts at {platformStartingPriceLabel}.
        The package includes PostgreSQL, authentication, role-based access, an admin panel
        and API development. The final quote depends on the scope, integrations and timeline.
        To request a quote, share which workflows you need, who will use them and your target launch date.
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
      <Link href="/contact" className="mt-7 inline-flex min-h-11 items-center rounded-full bg-bone px-5 font-bold text-ink hover:bg-accent-soft">
        Discuss your project
      </Link>
      <p className="mt-6 text-sm leading-relaxed text-white/65">
        Engagements include a written scope, weekly demos and source handover. The discovery call is free for 30 minutes.
        Payment is 50% upfront and 50% on launch, with sandbox demos before production changes.
        See the <a className="underline" href="/pricing.md">Markdown pricing guide</a> for machine-readable tiers and terms.
      </p>
    </section>
  );
}
