import { parsiCalendarStudy } from "@/data/case-studies";
import { markdownFor } from "@/lib/markdown";

export function GET() {
  return new Response(markdownFor(parsiCalendarStudy.path), {
    headers: { "Content-Type": "text/markdown; charset=utf-8" },
  });
}
