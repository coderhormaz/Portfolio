import { personSchema } from "@/lib/structured-data";

export async function GET() {
  const line = JSON.stringify({
    "@context": "https://schema.org",
    ...personSchema,
  });
  return new Response(`${line}\n`, {
    headers: { "Content-Type": "application/x-ndjson; charset=utf-8" },
  });
}
