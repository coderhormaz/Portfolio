import { PERSON_ID, SITE_URL } from "@/lib/site";
import { pricingAnswer, services } from "@/data/pricing";

export async function GET() {
  const lines = services.map(({ name, scope }) =>
    JSON.stringify({
      "@context": "https://schema.org",
      "@type": "Service",
      name,
      description: `${pricingAnswer} ${scope}`,
      provider: { "@id": PERSON_ID },
      url: `${SITE_URL}/pricing`,
    }),
  );
  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "application/x-ndjson; charset=utf-8" },
  });
}
