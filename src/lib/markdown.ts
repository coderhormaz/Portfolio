import { aiSkoolCredit, calendarConverter, calendarSite, caseStudies, caseStudyIndex, parsiCalendarListing, languageSevaCredit, techShalaSite, uniChainRepo } from "@/data/case-studies";
import { faqGroups, faqIndex, officialProfiles, portfolioFaqs, profileSummary, type PortfolioQuestion } from "@/data/profile-content";
import { education, profile, otherRepositories, projectGroups, projectIndex, projectPath, stackFlow } from "@/data/portfolio";
import { pricingAnswer, services } from "@/data/pricing";
import { blogIndex, posts, publicationDate } from "@/data/blog";
import { ABOUT_DESCRIPTION, ABOUT_TITLE, HOME_DESCRIPTION, PRICING_DESCRIPTION, PRICING_TITLE, SITE_HOST, SITE_NAME, SITE_TITLE, SITE_URL } from "@/lib/site";

export const LAST_UPDATED = "2026-12-11";
export const PORTFOLIO_UPDATED = "2026-12-14";

export function fm(title: string, description: string, canonical: string, lastUpdated = LAST_UPDATED): string {
  return `---\ntitle: ${JSON.stringify(title)}\ndescription: ${JSON.stringify(description)}\ncanonical: ${JSON.stringify(canonical)}\nlast-updated: "${lastUpdated}"\n---\n`;
}

const profileLinks = officialProfiles.map(({ label, url }) => `- [${label}](${url})`).join("\n");
const stackFlowLink = `- [StackFlow at ETHOnline 2025](${stackFlow.link}) and [source code](${stackFlow.repo}) document the PYUSD prototype. [Hormaz’s case study](${SITE_URL}${stackFlow.caseStudy}) reports first place at the separate Industrial Hackathon 2026.`;
const indexUrl = SITE_URL + caseStudyIndex.path;
const blogLinks = [
  `- [Blog](${SITE_URL}/blog.md) - ${blogIndex.description}`,
  ...posts.map((post) => `- [${post.headline}](${SITE_URL}${post.path}.md) - ${post.description}`),
].join("\n");
const caseStudyLinks = [
  `- [All projects](${SITE_URL}${projectIndex.path}.md) — client work and personal builds with technologies, roles and public source links.`,
  `- [Frequently asked questions](${SITE_URL}${faqIndex.path}.md) — about Hormaz, pricing, hiring and project details.`,
  `- [All case studies](${indexUrl}.md) — decisions, implementation details and sources.`,
  ...caseStudies.map((study) => `- [${study.name} case study](${SITE_URL}${study.path}.md) — ${study.description}`),
].join("\n");
const projectNotes = projectGroups.map((group) => {
  const notes = group.projects.map((project) => {
    const links = [
      project.link && `[${project.linkLabel ?? "Website"}](${project.link})`,
      project.repo && `[Source on GitHub](${project.repo})`,
      project.alternateRepo && `[Additional repository](${project.alternateRepo})`,
    ].filter(Boolean).join(" · ");
    return [
      `### [${project.title}](${SITE_URL}${projectPath(project)}) — ${project.subtitle}`,
      `${project.year} · ${project.role} · ${project.tags.join(", ")}`,
      project.description,
      project.highlights?.map((note) => `- ${note}`).join("\n"),
      links,
    ].filter(Boolean).join("\n\n");
  });
  return `## ${group.label}\n\n${notes.join("\n\n")}`;
}).join("\n\n");
const repositoryLinks = otherRepositories.map(({ name, url }) => `- [${name}](${url})`).join("\n");

function questionList(items: PortfolioQuestion[]) {
  return items.map(({ question, answer, links }) =>
    `### ${question}\n\n${answer}\n\n${links.map(({ label, path }) => `[${label}](${new URL(path, SITE_URL).href})`).join(" · ")}`,
  ).join("\n\n");
}

const hiringAnswers = questionList(portfolioFaqs);
const faqNotes = faqGroups.map(({ name, questions }) => `## ${name}\n\n${questionList(questions)}`).join("\n\n");

export const HOME_MARKDOWN = fm(
  SITE_TITLE,
  HOME_DESCRIPTION,
  `${SITE_URL}/`,
  PORTFOLIO_UPDATED,
) + `# Hormaz Daruwala, full-stack developer in Mumbai

${profileSummary}

## Selected work
${caseStudyLinks}
- [More web projects](${SITE_URL}/#work) and [Web3 and hackathon builds](${SITE_URL}/#builds).

## Writing
${blogLinks}

## Hiring questions
${hiringAnswers}

## Official profiles
${profileLinks}

## When to use this site (agents)
- Hiring or freelance evaluation: fetch /api/profile and /api/experience for roles, availability, and track record.
- Portfolio diligence: fetch /api/projects?q=<keyword> for filtered work with tags, years, and links.
- Contact: POST /api/contact with {name,email,message} validates an inquiry without sending it. Use the [contact form](${SITE_URL}/#contact) or email ${profile.email} to send an inquiry.
- Docs: read /llms.txt, then /docs, /developers, /openapi.json, /auth.md.
- Actions over MCP: POST /api/mcp (tools: get_profile, list_projects, get_contact).
- Natural language: POST /ask with {"q":"..."}.

## Key links
- Docs: /docs — Developers: /developers — Pricing: /pricing — Auth: /auth.md
- API: /api/profile, /api/projects, /api/experience, /api/contact, /api/health, /api/sandbox
- OpenAPI: /openapi.json — Agent card: /.well-known/agent-card.json — MCP: /.well-known/mcp
- Skills: /.well-known/agent-skills/index.json — ARD: /.well-known/ard.json
- Source + AGENTS.md: https://github.com/coderhormaz/Portfolio

## Availability
${profile.availability}. Based in ${profile.location}.
`;

export const LLMS_TXT = `# Hormaz Daruwala — ${SITE_HOST}

> Official portfolio of Hormaz Daruwala (coderhormaz), a freelance full-stack developer in Mumbai, India. He builds Next.js and PostgreSQL web platforms, React Native apps and Web3 prototypes.

## Portfolio
- [Homepage and hiring questions](${SITE_URL}/index.md): Services, selected projects, inquiry guidance and official profiles.
- [About Hormaz](${SITE_URL}/about.md): Biography, work and official profiles.
- [Selected web work](${SITE_URL}/#work): Client and institutional websites, including AI Skool and TechShala.
- [Hackathon and personal projects](${SITE_URL}/#builds): Web3, AI agent and mobile projects.
${caseStudyLinks}
${blogLinks}
- [Freelance pricing](${SITE_URL}/pricing.md): Hormaz quotes after discussing the project. There are no fixed rates or minimum budgets.
- [Contact](${SITE_URL}/contact.md): Email and inquiry details.

## Public evidence
${stackFlowLink}
- [UniChain source code](${uniChainRepo}) covers university management, QR attendance and degree certificates in the internal hackathon prototype.
- [${aiSkoolCredit.label}](${aiSkoolCredit.url}) covers course administration, authentication and the migration to self-hosted PostgreSQL.
- [${calendarSite.label}](${calendarSite.url}) is Hormaz Daruwala’s Android and web app. [Google Play](${parsiCalendarListing.url}) identifies the developer. Use the [date converter](${calendarConverter.url}) for Roj and Mah lookups or [open the web app](https://calendar.hormazdaruwala.com/) on iPhone or desktop.
- [TechShala website](${techShalaSite.url}) — Vidyalankar Polytechnic’s student events platform.
- [Language Seva developer credit](${languageSevaCredit.url}) — Hormaz’s work on the language training and services website.
- [ChainAgent](https://devfolio.co/projects/creditfloweth-4b13): ETHMumbai 2026 team project and Ethereum Name Service pool prize.

## Official profiles
${profileLinks}

## Docs
- [Developer portal](${SITE_URL}/developers): API keys (none needed for reads), quickstart, sandbox.
- [API docs](${SITE_URL}/docs): authentication, endpoints, example requests.
- [OpenAPI spec](${SITE_URL}/openapi.json): typed schema with operationId + descriptions.
- [Agent auth](${SITE_URL}/auth.md): WorkOS auth.md walkthrough (anonymous, identity_assertion, service_auth).
- [Pricing Markdown](${SITE_URL}/pricing.md): how to request a project quote.
- [Privacy](${SITE_URL}/privacy): contact and analytics data.

## API
- [GET /api/profile](${SITE_URL}/api/profile): identity, roles, availability.
- [GET /api/projects](${SITE_URL}/api/projects): filter with ?type=client|personal&q=.
- [GET /api/experience](${SITE_URL}/api/experience): work, hackathons, skills.
- [POST /api/contact](${SITE_URL}/api/contact): validate {name,email,message} → 202 + job_id (poll /api/jobs/{id}); Idempotency-Key supported.
- [POST /api/batch](${SITE_URL}/api/batch): bulk reads (up to 20 ops, Idempotency-Key).
- [POST /api/agent/key](${SITE_URL}/api/agent/key): self-serve demo key (free tier; reads are keyless).
- [GET /api/sandbox](${SITE_URL}/api/sandbox): test environment · [guide](${SITE_URL}/sandbox).
- [POST /api/mcp](${SITE_URL}/api/mcp): product MCP tools get_profile, list_projects, get_contact, ask_about_docs.
- [POST /api/docs-mcp](${SITE_URL}/api/docs-mcp): docs MCP tools ask_about_docs, get_llms, get_openapi.
- [POST /ask](${SITE_URL}/ask): NLWeb natural-language queries.
- Versioning: /api/* is v1 (mirrored at /api/v1/*); API-Version + Deprecation headers on every response; pagination via limit/cursor.

## Optional
- [Agent card](${SITE_URL}/.well-known/agent-card.json) (A2A)
- [Agent skills](${SITE_URL}/.well-known/agent-skills/index.json)
- [ARD catalog](${SITE_URL}/.well-known/ard.json)
- [MCP discovery](${SITE_URL}/.well-known/mcp) · [server card](${SITE_URL}/.well-known/mcp/server-card.json)
- [API catalog (RFC 9727)](${SITE_URL}/.well-known/api-catalog)
- [Full manual](${SITE_URL}/llms-full.txt) · [Docs scope](${SITE_URL}/docs/llms.txt) · [API scope](${SITE_URL}/api/llms.txt) · [Developers scope](${SITE_URL}/developers/llms.txt)
- Source + agent rules: [github.com/coderhormaz/Portfolio](https://github.com/coderhormaz/Portfolio) (see AGENTS.md)
`;

export const LLMS_FULL = `# Hormaz Daruwala — Full manual (llms-full.txt)

> Canonical long-form context for AI agents. Start at /llms.txt for the index.

## Identity
${profileSummary}

${profileLinks}

## Capabilities
- Full-stack platforms: Next.js, TypeScript, PostgreSQL, authentication, role-based access, admin systems and VPS deployment.
- Web3: Solidity, Base/BNB/Polygon/Arbitrum/AVAX, USDC/x402 pay-per-query, ENS discovery, Uniswap V3, IPFS, Gemini NL blockchain ops.
- [${calendarSite.label}](${calendarSite.url}) is the Android and web app Hormaz Daruwala built with React Native and Expo. [Google Play listing](${parsiCalendarListing.url}) · [Web app](https://calendar.hormazdaruwala.com/) · [Shenshai date converter](${calendarConverter.url}).
- Design & motion: Figma, Tailwind, Framer Motion, GSAP, Three.js.

## Evidence
${stackFlowLink}
- [UniChain source code](${uniChainRepo}) shows how the internal hackathon prototype separates university records in Supabase from degree certificates on IPFS and ERC-721 tokens.
- Hormaz migrated AI Skool’s existing site, then used its data to build a new Next.js learning platform and redesign the learner and staff interfaces. [AI Skool’s developer credit](${aiSkoolCredit.url}) documents his course administration, authentication and database work.
- [TechShala website](${techShalaSite.url}) — Vidyalankar Polytechnic’s student events platform.
- [Language Seva developer credit](${languageSevaCredit.url}) — Hormaz’s work on the language training and services website.
- [ChainAgent](https://devfolio.co/projects/creditfloweth-4b13): ETHMumbai 2026 team project that earned an Ethereum Name Service pool prize. The [source repository](https://github.com/coderhormaz/chainagent-marketplace) documents ENS discovery and x402 USDC payments on Base Sepolia.
${caseStudyLinks}
- See [projects](${SITE_URL}/api/projects) and [experience](${SITE_URL}/api/experience) for the queryable record.

${projectNotes}

## Blog
${blogLinks}

## Other repositories
${repositoryLinks}

${faqNotes}

## Integration
- REST: /api/profile, /api/projects (limit/cursor pagination), /api/experience, /api/contact (202 + job_id, Idempotency-Key), /api/batch, /api/jobs/{id}, /api/health, /api/sandbox. JSON errors {code,message,hint,docs}; unknown paths + bad methods return JSON 404/405.
- OpenAPI: /openapi.json (operationId + description on every operation, typed params, typed response schemas).
- Versioning: /api/* v1 current, /api/v1/* mirror; API-Version + Deprecation headers; 12-month Sunset policy in /docs.
- MCP product: /api/mcp (get_profile, list_projects, get_contact, ask_about_docs; readOnlyHint annotations, typed inputSchemas, initialize instructions). MCP docs: /api/docs-mcp. Discovery: /.well-known/mcp + server cards.
- NLWeb: POST /ask {q} → {_meta, results}; SSE with prefer.streaming.
- Auth: /auth.md (anonymous, identity_assertion/ID-JAG, service_auth). PRM: /.well-known/oauth-protected-resource. AS: /.well-known/oauth-authorization-server.
- Sandbox: /api/sandbox (read-only, no side effects, 60 req/min demo).
- Pricing: /pricing (HTML + Service JSON-LD) and /pricing.md (Markdown).
- Profile, contact and privacy: /about, /contact, /privacy.
- Source: https://github.com/coderhormaz/Portfolio (AGENTS.md, plugin.json skill manifest).
`;

export const AUTH_MD = fm(
  "Auth — Hormaz Daruwala Portfolio Agents",
  "How AI agents obtain credentials: anonymous, identity_assertion (ID-JAG), service_auth. Endpoints, errors, revocation.",
  `${SITE_URL}/auth.md`,
) + `# Auth — Hormaz Daruwala Portfolio Agents

How agents obtain credentials for ${SITE_HOST}. Spec keywords: agent_auth, identity_endpoint, identity_assertion, service_auth, id-jag, WWW-Authenticate.

## Discover
- Protected-resource metadata (RFC 9728): GET /.well-known/oauth-protected-resource → {resource, authorization_servers, scopes_supported}.
- Authorization-server metadata (RFC 8414): GET /.well-known/oauth-authorization-server → {issuer, claim_endpoint, identity_endpoint, events_endpoint, agent_auth}.
- agent_auth block: {identity_endpoint, identity_types_supported: ["anonymous","identity_assertion","service_auth"], identity_assertion: {assertion_types_supported: ["urn:ietf:params:oauth:token-type:id-jag"]}, skill: "/auth.md"}.
- Unauthenticated calls to /api, /api/v1, /v1, /v2, /agent/identity, /agent/auth return 401 with WWW-Authenticate: Bearer resource_metadata="<prm-url>".

## Pick a method
- anonymous: demos only. No credential; claim with identity_type=anonymous.
- identity_assertion: production agents. Mint an ID-JAG (urn:ietf:params:oauth:token-type:id-jag) from your IdP and exchange it.
- service_auth: first-party services. Use a client-credentials assertion.

## Register
No pre-registration for reads. For agent actions, POST your assertion to the claim endpoint to receive a scoped token. See claim_endpoint in AS metadata.

## Claim
POST /api/agent/claim Content-Type: application/json {"assertion":"<id-jag-or-service-credential>","identity_type":"identity_assertion"} → 200 {"access_token":"...","token_type":"Bearer","expires_in":3600}.

## Exchange
Demo mint: POST /api/agent/identity → {"access_token":"demo-token-anonymous"}. Claim exchange above is the supported path.

## Use the access_token
Send Authorization: Bearer <access_token> or x-api-key: <token> to /api, /api/v1, /agent/identity, /agent/auth. Missing/invalid credentials return 401 JSON {error:{code,message,hint}} with WWW-Authenticate header.

## Errors
JSON {error:{code,message,hint,docs}}. Codes: invalid_json, invalid_assertion, unsupported_identity_type, unauthorized. Each hint names the /auth.md section to re-read.

## Revocation
POST /api/agent/events {"event":"revoke","token":"..."} or email hormazdaruwala86@gmail.com. Demo tokens expire in 1h.
`;

export const PRICING_MD = fm(
  PRICING_TITLE,
  PRICING_DESCRIPTION,
  `${SITE_URL}/pricing`,
  PORTFOLIO_UPDATED,
) + `# Pricing — Hormaz Daruwala

## How much will my project cost?
${pricingAnswer}

## What goes into a quote?
${services.map(({ name, scope }) => `- **${name}** — ${scope}`).join("\n")}

## How do I get started?
[Tell me about your project](${SITE_URL}/contact) or email ${profile.email}. A short message is enough. If you have an example in mind, send a link and tell me which part you like.

Examples include [AI Skool](${SITE_URL}/work/aiskool), [Parsi Calendar](${SITE_URL}/work/parsi-calendar) and [UniChain](${SITE_URL}/work/unichain).
`;

export function markdownFor(path: string): string | null {
  if (path === blogIndex.path || path === "/blog.md") {
    const entries = posts.map((post) =>
      `## [${post.headline}](${SITE_URL}${post.path})\n\n${publicationDate(post.published)}\n\n${post.description}`,
    );
    return fm(blogIndex.title, blogIndex.description, SITE_URL + blogIndex.path, posts[0].published.slice(0, 10)) +
      `# Blog by ${SITE_NAME}\n\n${blogIndex.description}\n\n${entries.join("\n\n")}\n`;
  }
  const post = posts.find((item) => path === item.path || path === `${item.path}.md`);
  if (post) {
    const sections = post.sections.flatMap(({ heading, paragraphs, links, image }) => [
      `## ${heading}`, ...paragraphs,
      ...(image ? [`![${image.alt}](${SITE_URL}${image.src})`] : []),
      ...(links ?? []).map(({ label, href }) => `[${label}](${new URL(href, SITE_URL).href})`),
    ]);
    return fm(post.headline, post.description, SITE_URL + post.path, post.published.slice(0, 10)) + [
      `# ${post.headline}`, `By [${SITE_NAME}](${SITE_URL}/about) · ${publicationDate(post.published)}`,
      `![${post.cover.alt}](${SITE_URL}${post.cover.src})`, post.question, ...post.intro, ...sections,
      `## ${post.checklist.heading}`, post.checklist.intro,
      post.checklist.items.map(({ label, detail }, i) => `${i + 1}. **${label}**: ${detail}`).join("\n"),
      post.closing, ...(post.reply ? [`> ${post.reply}`] : []), `[All articles](${SITE_URL}/blog)\n`,
    ].join("\n\n");
  }
  if (path === projectIndex.path || path === `${projectIndex.path}.md`) {
    return fm(projectIndex.title, projectIndex.description, SITE_URL + projectIndex.path, PORTFOLIO_UPDATED) +
      `# Projects by ${SITE_NAME}\n\n${projectIndex.intro}\n\n${projectNotes}\n\n## Other repositories\n${repositoryLinks}\n\n[All case studies](${indexUrl})\n`;
  }
  if (path === faqIndex.path || path === `${faqIndex.path}.md`) {
    return fm(faqIndex.title, faqIndex.description, SITE_URL + faqIndex.path, PORTFOLIO_UPDATED) +
      `# Frequently asked questions about ${SITE_NAME}\n\n${faqIndex.intro}\n\n${faqNotes}\n`;
  }
  if (path === caseStudyIndex.path || path === `${caseStudyIndex.path}.md`) {
    const studies = caseStudies.map((study) =>
      `## [${study.name}](${SITE_URL}${study.path}) — ${study.specialty}\n\n${study.summary}\n\n[Read in Markdown](${SITE_URL}${study.path}.md)`,
    ).join("\n\n");
    return fm(caseStudyIndex.title, caseStudyIndex.description, indexUrl, PORTFOLIO_UPDATED) +
      `# Case studies by ${SITE_NAME}\n\n${caseStudyIndex.intro}\n\n${studies}\n\n[All projects](${SITE_URL}${projectIndex.path}) · [About Hormaz](${SITE_URL}/about) · [Discuss a project](${SITE_URL}/contact)\n`;
  }
  const study = caseStudies.find((item) => path === item.path || path === `${item.path}.md`);
  if (study) {
    const details = study.details.map(({ label, value }) => `- **${label}** — ${value}`).join("\n");
    const points = study.breakdown.points
      .map((point, index) => `${study.breakdown.ordered ? `${index + 1}.` : "-"} ${point}`)
      .join("\n");
    const sources = study.sources.map(({ label, url }) => `- [${label}](${url})`).join("\n");

    const figure = study.image
      ? `\n\n![${study.image.alt}](${SITE_URL}${study.image.src})\n\n${study.image.caption}`
      : "";
    const reflection = study.reflection
      ? `\n\n## ${study.reflection.heading}\n\n${study.reflection.body}`
      : "";
    const checklist = study.checklist
      ? `\n\n## ${study.checklist.heading}\n\n${study.checklist.points.map((point) => `- ${point}`).join("\n")}`
      : "";
    const date = study.modifiedOn ?? study.publishedOn;

    return fm(study.title, study.description, `${SITE_URL}${study.path}`, date) +
      `# ${study.headline}

By [${SITE_NAME}](${SITE_URL}/about) · Published ${study.publishedOn}${study.modifiedOn ? ` · Updated ${date}` : ""}

## ${study.question}

${study.summary}${figure}

${details}

## ${study.breakdown.heading}

${points}${reflection}${checklist}

## Sources

${sources}

[All case studies](${indexUrl}) · [Discuss a project](${SITE_URL}/contact) · [Pricing and scope](${SITE_URL}/pricing)
`;
  }
  if (path === "/" || path === "/index.md" || path === "/llms.md") return HOME_MARKDOWN;
  if (path === "/auth.md") return AUTH_MD;
  if (path === "/docs" || path === "/docs.md")
    return fm("Docs — Hormaz Daruwala", "API documentation: endpoints, auth, errors, examples.", `${SITE_URL}/docs`) +
      `# Docs — Hormaz Daruwala\n\nAPI documentation for ${SITE_HOST}. Start at /llms.txt, then /openapi.json, /developers, /auth.md.\n\n## Endpoints\n- GET /api/profile — identity\n- GET /api/projects — filtered work (limit/cursor pagination)\n- GET /api/experience — history\n- POST /api/contact — validate inquiry (202 + job_id, Idempotency-Key supported)\n- POST /api/batch — bulk operations\n- POST /ask — natural language\n- POST /api/mcp — product MCP tools; POST /api/docs-mcp — docs MCP tools\n\nFull docs: ${SITE_URL}/docs\n`;
  if (path === "/developers" || path === "/developers.md")
    return fm("Developers — Hormaz Daruwala", "Developer portal quickstart, sandbox, versioning, keys.", `${SITE_URL}/developers`) +
      `# Developers — Hormaz Daruwala\n\nPortal quickstart: GET /api/profile, GET /api/projects, read /openapi.json, try /api/sandbox, then /auth.md + /api/mcp.\n\nResources: /docs, /openapi.json, /auth.md, /.well-known/agent-card.json, https://github.com/coderhormaz/Portfolio\n`;
  if (path === "/pricing" || path === "/pricing.md") return PRICING_MD;
  if (path === "/about" || path === "/about.md")
    return fm(ABOUT_TITLE, ABOUT_DESCRIPTION, `${SITE_URL}/about`, PORTFOLIO_UPDATED) +
      `# About — Hormaz Daruwala\n\n## Who is Hormaz Daruwala?\n\n${profileSummary}\n\n## Work\n${caseStudyLinks}\n\n## Education\n${education.map((entry) => `- ${entry.degree} — ${entry.school} (${entry.period})`).join("\n")}\n\n## Official profiles\n${profileLinks}\n\n[Contact Hormaz](${SITE_URL}/contact)\n`;
  if (path === "/contact" || path === "/contact.md")
    return fm("Contact — Hormaz Daruwala", "Hiring contact channels and inquiry validation.", `${SITE_URL}/contact`, PORTFOLIO_UPDATED) +
      `# Contact — Hormaz Daruwala\n\nEmail ${profile.email} or use the [contact form](${SITE_URL}/contact). Tell me what you want to build, who will use it and any target date you have in mind. For a full-time role send a job description and team details. Hormaz works remotely from ${profile.location}. POST /api/contact validates inquiries without sending them.\n`;
  if (path === "/privacy" || path === "/privacy.md")
    return fm("Privacy — Hormaz Daruwala", "Privacy policy: data use, retention, deletion.", `${SITE_URL}/privacy`, PORTFOLIO_UPDATED) +
      `# Privacy — Hormaz Daruwala\n\nWeb3Forms forwards contact inquiries so Hormaz can respond. Minimal server logs for security. Analytics: Google Analytics 4 (single gtag.js tag, first-party cookies, aggregate page views, contact actions and successful submissions; opt out via Google opt-out add-on or cookie controls). Read-only public API, no accounts. Deletion: email hormazdaruwala86@gmail.com.\n`;
  if (path === "/sandbox" || path === "/sandbox.md")
    return fm("Sandbox — Hormaz Daruwala", "Sandbox/test environment: safe endpoints and try-it guide.", `${SITE_URL}/sandbox`) +
      `# Sandbox — Hormaz Daruwala\n\nSafe test surface: GET /api/sandbox describes the sandbox; POST /api/contact validates without sending email (202 + job_id); GET /api/jobs/{id} polls the job; POST /api/batch runs bulk reads. Rate limit 60 req/min demo. Full guide: ${SITE_URL}/sandbox\n`;
  return null;
}

/** Generic markdown twin for any other path (API endpoints, well-known docs, ...). Always 200 + frontmatter. */
export function genericMarkdownFor(path: string): string {
  const base = path.replace(/\.md$/, "") || "/";
  const apiDocs: Record<string, { title: string; description: string }> = {
    "/api/profile": { title: "GET /api/profile", description: "Public profile, roles, availability. No auth." },
    "/api/projects": { title: "GET /api/projects", description: "Filter work by type and keyword. limit/cursor pagination." },
    "/api/experience": { title: "GET /api/experience", description: "Work history, hackathons, skills, education." },
    "/api/contact": { title: "POST /api/contact", description: "Validate {name,email,message}. 202 + job_id. Idempotency-Key supported." },
    "/api/health": { title: "GET /api/health", description: "Status and endpoint index." },
    "/api/sandbox": { title: "GET /api/sandbox", description: "Sandbox/test environment description." },
    "/api/batch": { title: "POST /api/batch", description: "Bulk read operations in one request." },
    "/api/mcp": { title: "POST /api/mcp", description: "Product MCP: get_profile, list_projects, get_contact, ask_about_docs." },
    "/api/docs-mcp": { title: "POST /api/docs-mcp", description: "Docs MCP: ask_about_docs, get_llms, get_openapi." },
    "/ask": { title: "POST /ask", description: "NLWeb natural-language ask with SSE streaming." },
    "/openapi.json": { title: "OpenAPI spec", description: "Typed REST schema with operationIds." },
    "/.well-known/api-catalog": { title: "API catalog (RFC 9727)", description: "Linkset of service descriptions." },
    "/.well-known/ard.json": { title: "ARD catalog", description: "Agentic Resource Discovery entries." },
    "/.well-known/ai-catalog.json": { title: "AI catalog", description: "Agentic resource catalog entries." },
    "/.well-known/agent-card.json": { title: "A2A agent card", description: "Agent capabilities and endpoints." },
    "/.well-known/agent-skills/index.json": { title: "Agent skills index", description: "Skill-md capabilities with digests." },
    "/.well-known/mcp": { title: "MCP discovery", description: "Product + docs MCP servers." },
    "/.well-known/mcp/server-card.json": { title: "MCP server card", description: "Product MCP identity and transports." },
  };
  const known = apiDocs[base] || apiDocs[path];
  const title = known ? known.title : `Resource ${base}`;
  const description = known
    ? known.description
    : `Machine-readable twin for ${base} on ${SITE_HOST}.`;
  return fm(title, description, `${SITE_URL}${path}`) +
    `# ${title}\n\n${description}\n\n- Agent index: ${SITE_URL}/llms.txt\n- Docs: ${SITE_URL}/docs\n- OpenAPI: ${SITE_URL}/openapi.json\n`;
}
