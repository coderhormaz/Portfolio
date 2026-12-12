import { HOME_MARKDOWN, LLMS_TXT, PORTFOLIO_UPDATED, fm } from "@/lib/markdown";
import { SITE_URL } from "@/lib/site";

export async function GET() {
  const head = fm(
    "Hormaz Daruwala — Agent manual (llms.md)",
    "Combined homepage summary and agent navigation index.",
    `${SITE_URL}/llms.md`,
    PORTFOLIO_UPDATED,
  );
  return new Response(`${head}${HOME_MARKDOWN.replace(/^---\n[\s\S]*?---\n/, "")}\n---\n${LLMS_TXT}`, {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
