import { markdownFor } from "@/lib/markdown";

export function GET() {
  return new Response(markdownFor("/work/chainagent"), {
    headers: { "Content-Type": "text/markdown; charset=utf-8" },
  });
}
