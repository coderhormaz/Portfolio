import { markdownFor } from "@/lib/markdown";

export function GET() {
  return new Response(markdownFor("/sandbox"), {
    headers: { "Content-Type": "text/markdown; charset=utf-8" },
  });
}
