import { caseStudies } from "@/data/case-studies";
import { clientProjects, personalProjects, profile, experiences } from "@/data/portfolio";
import { pricingAnswer } from "@/data/pricing";
import { profileSummary } from "@/data/profile-content";
import { SITE_URL } from "@/lib/site";

const projects = [...clientProjects, ...personalProjects];
const about = { title: "About Hormaz Daruwala", url: `${SITE_URL}/about` };
const contact = { title: "Contact Hormaz Daruwala", url: `${SITE_URL}/contact` };
const pricing = { title: "Pricing and scope", url: `${SITE_URL}/pricing` };

function answerQuery(q: string) {
  const query = q.toLowerCase().trim();
  if (/\b(costs?|prices?|pricing|rates?|quote|budget|how much)\b/.test(query)) {
    return {
      text: pricingAnswer,
      sources: [pricing, contact],
    };
  }
  if (/\b(contact|hire|hiring|email|phone|available|availability|freelanc\w*)\b/.test(query)) {
    return {
      text: `${profile.name} works remotely from ${profile.location} and is open to freelance projects and full-time roles. Email ${profile.email} or use the contact form at ${contact.url}.`,
      sources: [contact, pricing],
    };
  }
  // Match complete topics before individual stack tags (e.g. React Native vs React).
  const words = ` ${query.replace(/[^a-z0-9]+/g, " ")} `;
  const matches = (term: string) => words.includes(` ${term.toLowerCase().replace(/[^a-z0-9]+/g, " ")} `);
  const namedProject = projects.find((project) =>
    matches(project.title) || project.aliases?.some(matches) ||
    (project.repo && matches(project.repo.slice(project.repo.lastIndexOf("/") + 1))),
  );
  const study = namedProject
    ? caseStudies.find(({ path }) => path === namedProject.caseStudy)
    : caseStudies.find(({ name }) => matches(name) || matches(name.replaceAll(" ", "")))
      ?? caseStudies.find(({ topics }) => topics.some((term) => term.includes(" ") && matches(term)))
      ?? caseStudies.find(({ topics }) => topics.some(matches));
  if (study) {
    return {
      text: `${profile.name} on ${study.name} — ${study.summary}`,
      sources: [
        { title: study.title, url: SITE_URL + study.path },
        ...study.sources.map(({ label, url }) => ({ title: label, url })),
      ],
    };
  }
  if (/\b(work history|experience|roles|employment)\b/.test(query)) {
    return {
      text: experiences.map((e) => `${e.role} at ${e.org} (${e.period})`).join(" · "),
      sources: [{ title: "Experience", url: `${SITE_URL}/#experience` }, about],
    };
  }
  const hits = namedProject ? [namedProject] : projects.filter((project) => project.tags.some(matches)).slice(0, 3);
  if (hits.length) {
    return {
      text: hits.map((p) => `${p.title} — ${p.description}`).join("\n"),
      sources: hits.flatMap((p) => {
        const url = p.caseStudy ? SITE_URL + p.caseStudy : p.link || p.repo || `${SITE_URL}/#builds`;
        return [
          { title: p.title, url },
          ...(p.repo && p.repo !== url ? [{ title: `${p.title} on GitHub`, url: p.repo }] : []),
        ];
      }),
    };
  }
  return { text: profileSummary, sources: [about, { title: "Selected work", url: `${SITE_URL}/#work` }] };
}

function payload(q: string) {
  const a = answerQuery(q);
  return {
    _meta: { response_type: "answer", version: "nlweb-1.0", site: SITE_URL },
    query: q,
    answer: a.text,
    results: a.sources,
  };
}

async function handleAsk(q: string, streaming: boolean) {
  const data = payload(q);
  if (!streaming) return Response.json(data);
  const enc = new TextEncoder();
  const stream = new ReadableStream({
    start(c) {
      c.enqueue(enc.encode(`event: start\ndata: ${JSON.stringify({ _meta: data._meta })}\n\n`));
      for (const r of data.results) {
        c.enqueue(enc.encode(`event: result\ndata: ${JSON.stringify(r)}\n\n`));
      }
      c.enqueue(enc.encode(`event: complete\ndata: ${JSON.stringify({ answer: data.answer })}\n\n`));
      c.close();
    },
  });
  return new Response(stream, {
    headers: { "Content-Type": "text/event-stream; charset=utf-8", "Cache-Control": "no-cache" },
  });
}

export async function GET(req: Request) {
  const url = new URL(req.url);
  const q = url.searchParams.get("q") || url.searchParams.get("query") || "";
  const accept = req.headers.get("accept") || "";
  const streaming = url.searchParams.get("streaming") === "true" || accept.includes("text/event-stream");
  return handleAsk(q, streaming);
}

export async function POST(req: Request) {
  const { getIdempotentResult, idempotencyKeyFrom, storeIdempotentResult } = await import("@/lib/agent-auth");
  const idemKey = idempotencyKeyFrom(req);
  const replay = getIdempotentResult(idemKey);
  if (replay) return replay;

  let body: { q?: string; query?: string; "prefer.streaming"?: boolean; prefer?: { streaming?: boolean } } = {};
  try {
    body = await req.json();
  } catch {
    body = {};
  }
  const q = typeof body?.q === "string" ? body.q : typeof body?.query === "string" ? body.query : "";
  const streaming = Boolean(body?.["prefer.streaming"] || body?.prefer?.streaming);
  if (streaming) return handleAsk(q, true);
  const res = await handleAsk(q, false);
  if (idemKey) {
    const data = await res.clone().json().catch(() => null);
    storeIdempotentResult(idemKey, 200, data);
  }
  return res;
}

export async function OPTIONS() {
  return new Response(null, { status: 204, headers: { Allow: "GET, POST, OPTIONS" } });
}
