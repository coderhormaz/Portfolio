import { aiSkoolStudy } from "@/data/case-studies";
import { markdownFor } from "@/lib/markdown";

export function GET() {
  return new Response(markdownFor(aiSkoolStudy.path), {
    headers: { "Content-Type": "text/markdown; charset=utf-8" },
  });
}
