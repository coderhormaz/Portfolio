import { markdownFor } from "@/lib/markdown";

export function GET() {
  return new Response(markdownFor("/work/language-seva"), {
    headers: { "Content-Type": "text/markdown; charset=utf-8" },
  });
}
