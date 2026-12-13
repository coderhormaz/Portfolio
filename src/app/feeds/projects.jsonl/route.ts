import { projects } from "@/data/portfolio";
import { projectSchema } from "@/lib/structured-data";

export async function GET() {
  const lines = projects.map((p) =>
    JSON.stringify({ "@context": "https://schema.org", ...projectSchema(p) }),
  );
  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "application/x-ndjson; charset=utf-8" },
  });
}
