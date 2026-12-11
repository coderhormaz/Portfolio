import { SITE_URL } from "@/lib/site";
import { priceSpecification, pricingTiers } from "@/data/pricing";

export async function GET() {
  const lines = pricingTiers.map((tier) =>
    JSON.stringify({
      "@context": "https://schema.org",
      "@type": "Offer",
      name: tier.name,
      priceSpecification: priceSpecification(tier),
      url: `${SITE_URL}/pricing`,
    }),
  );
  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "application/x-ndjson; charset=utf-8" },
  });
}
