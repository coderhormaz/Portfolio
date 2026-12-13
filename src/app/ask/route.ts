import { caseStudies, caseStudyIndex, stackFlowStudy } from "@/data/case-studies";
import { projects, projectIndex, personalProjects, clientProjects, projectPath, profile, experiences } from "@/data/portfolio";
import { pricingAnswer } from "@/data/pricing";
import { allFaqs, faqIndex, profileSummary } from "@/data/profile-content";
import { SITE_URL } from "@/lib/site";

const collection = { title: caseStudyIndex.title, url: SITE_URL + caseStudyIndex.path };
const catalogue = { title: projectIndex.title, url: SITE_URL + projectIndex.path };
const faq = { title: faqIndex.title, url: SITE_URL + faqIndex.path };
const about = { title: "About Hormaz Daruwala", url: `${SITE_URL}/about` };
const contact = { title: "Contact Hormaz Daruwala", url: `${SITE_URL}/contact` };
const pricing = { title: "Pricing and scope", url: `${SITE_URL}/pricing` };

function answerQuery(q: string) {
  const query = q.toLowerCase().trim();
  const entry = allFaqs.find(({ question }) => question.toLowerCase().replace(/\?$/, "") === query.replace(/\?$/, ""));
  if (entry) {
    return {
      text: entry.answer,
      sources: [
        { title: entry.question, url: faq.url + "#" + entry.id },
        ...entry.links.map(({ label, path }) => ({ title: label, url: new URL(path, SITE_URL).href })),
      ],
    };
  }
  if (/\b(faqs?|frequently asked questions)\b/.test(query)) {
    return { text: faqIndex.intro, sources: [faq] };
  }
  if (/\b(all projects|all builds|project list|portfolio projects|public (github )?(repos(itories)?|projects)|selected work)\b/.test(query) || query === "projects") {
    return {
      text: `${profile.name} lists ${personalProjects.length} builds and ${clientProjects.length} client and campus projects. The catalogue includes roles, technologies and links to public repositories.`,
      sources: [catalogue, collection, { title: "GitHub", url: profile.github }],
    };
  }
  // A question about a token price isn't a request for a freelance quote.
  if (/\bpyth\b/.test(query) || (/\b(stackflow|pyusd)\b/.test(query) && /\b(prices?|pricing|valuation|invested)\b/.test(query))) {
    return {
      text: stackFlowStudy.checklist.points.join(" "),
      sources: [{ title: stackFlowStudy.checklist.heading, url: SITE_URL + stackFlowStudy.path + "#" + stackFlowStudy.checklist.id }],
    };
  }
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
  const namedProject = projects.find((project) => {
    if (project.title === "Portfolio") return /^(portfolio|this portfolio)$|\bportfolio (site|website|repo|source code)\b/.test(query);
    return matches(project.title) || project.aliases?.some(matches) ||
      [project.repo, project.alternateRepo].some((url) => url && matches(url.slice(url.lastIndexOf("/") + 1)));
  });
  if (namedProject && /\b(stack|technolog(?:y|ies)|tools|built with|frameworks?|role|contribution)\b/.test(query)) {
    return {
      text: `${namedProject.title} uses ${namedProject.tags.join(", ")}.\n${profile.name} · ${namedProject.role ?? "Project contributor"}`,
      sources: [
        { title: namedProject.title, url: SITE_URL + projectPath(namedProject) },
        ...(namedProject.repo ? [{ title: `${namedProject.title} on GitHub`, url: namedProject.repo }] : []),
      ],
    };
  }
  const study = namedProject
    ? caseStudies.find(({ path }) => path === namedProject.caseStudy)
    : caseStudies.find(({ name }) => matches(name) || matches(name.replaceAll(" ", "")))
      ?? caseStudies.find(({ topics }) => topics.some((term) => term.includes(" ") && matches(term)))
      ?? caseStudies.find(({ topics }) => topics.some(matches));
  if (study) {
    const article = { title: study.title, url: SITE_URL + study.path };
    if (study === stackFlowStudy && /\b(won|win|winner|award|first place|industrial hackathon)\b/.test(query)) {
      return {
        text: "Hormaz Daruwala reports that his team won first place at Industrial Hackathon 2026 with StackFlow. The team also submitted the PYUSD payments prototype to ETHOnline 2025. The submission is on ETHGlobal.",
        sources: [article, about],
      };
    }
    return {
      text: `${profile.name} on ${study.name} — ${study.summary}`,
      sources: [
        article,
        ...study.sources.map(({ label, url }) => ({ title: label, url })),
      ],
    };
  }
  if (!namedProject && /\b(case stud(y|ies))\b/.test(query)) {
    return {
      text: `${profile.name} has published case studies on ${caseStudies.map((s) => s.name).join(", ")}.`,
      sources: [collection, catalogue, ...caseStudies.map((s) => ({ title: s.headline, url: SITE_URL + s.path }))],
    };
  }
  if (!namedProject && /\b(work history|experience|roles|employment)\b/.test(query)) {
    return {
      text: experiences.map((e) => `${e.role} at ${e.org} (${e.period})`).join(" · "),
      sources: [{ title: "Experience", url: `${SITE_URL}/#experience` }, about],
    };
  }
  const hits = namedProject ? [namedProject] : projects.filter((project) =>
    project.tags.some(matches) || (matches("ETHGlobal") && (project.linkLabel === "ETHGlobal" || project.subtitle.includes("ETHGlobal"))),
  ).slice(0, 3);
  if (hits.length) {
    return {
      text: hits.map((p) => `${p.title} — ${p.description} Built with ${p.tags.join(", ")}.`).join("\n"),
      sources: hits.flatMap((p) => [
        { title: p.title, url: SITE_URL + projectPath(p) },
        ...(p.link ? [{ title: `${p.title} · ${p.linkLabel ?? "Website"}`, url: p.link }] : []),
        ...(p.repo ? [{ title: `${p.title} on GitHub`, url: p.repo }] : []),
      ]),
    };
  }
  return { text: profileSummary, sources: [about, collection] };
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
