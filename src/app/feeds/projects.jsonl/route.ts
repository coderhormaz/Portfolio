import { clientProjects, personalProjects } from "@/data/portfolio";
import { SITE_URL } from "@/lib/site";

export async function GET() {
  const lines = [...clientProjects, ...personalProjects].map((p) =>
    JSON.stringify({
      "@context": "https://schema.org",
      "@type": "Project",
      name: p.title,
      description: p.description,
      url: p.caseStudy ? SITE_URL + p.caseStudy : p.link || p.repo || `${SITE_URL}/#builds`,
      alternateName: p.aliases,
      sameAs: p.link || p.repo ? [p.link, p.repo].filter(Boolean) : undefined,
      keywords: p.tags.join(", "),
    }),
  );
  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "application/x-ndjson; charset=utf-8" },
  });
}
