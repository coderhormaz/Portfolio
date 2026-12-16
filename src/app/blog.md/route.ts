import { markdownFor } from "@/lib/markdown";

export function GET() {
  return new Response(markdownFor("/blog"), {
    headers: { "Content-Type": "text/markdown; charset=utf-8" },
  });
}
