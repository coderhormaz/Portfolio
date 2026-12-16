import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { genericMarkdownFor, markdownFor } from "@/lib/markdown";
import { PAGE_MARKDOWN, PRODUCTION_SITE_URL, SITE_DESCRIPTION, SITE_TITLE, SITE_URL } from "@/lib/site";
import { SKILL_DOCS } from "@/lib/skills";

const BOT_UAS = [
  "gptbot",
  "claudebot",
  "chatgpt-user",
  "perplexitybot",
  "google-extended",
  "applebot-extended",
  "ora-agent",
  "deepseekbot",
];

const REDIRECT_HOSTS = new Set([
  "hormaz.vercel.app",
  "hormazdaruwala.vercel.app",
  "www.hormazdaruwala.com",
]);
const productionHost = new URL(PRODUCTION_SITE_URL).hostname;
const markdownAlternates: Readonly<Record<string, string | undefined>> = PAGE_MARKDOWN;
const htmlPagesByMarkdown = new Map<string, string>(
  Object.entries(PAGE_MARKDOWN).map(([page, markdown]) => [markdown, page]),
);

function withDiscovery(res: NextResponse, path: string): NextResponse {
  const links = [
    `<${SITE_URL}/sitemap.xml>; rel="sitemap"`,
    `<${SITE_URL}/llms.txt>; rel="describedby"; type="text/plain"`,
    `<${SITE_URL}/openapi.json>; rel="service-desc"`,
    `<${SITE_URL}/.well-known/api-catalog>; rel="service-desc"`,
  ];
  const markdown = markdownAlternates[path];
  const html = htmlPagesByMarkdown.get(path);
  if (markdown) links.push(`<${SITE_URL}${markdown}>; rel="alternate"; type="text/markdown"`);
  if (html) links.push(`<${SITE_URL}${html}>; rel="canonical"`);
  res.headers.set("Link", links.join(", "));
  return res;
}

function markdownResponse(request: NextRequest, body: string, status = 200): NextResponse {
  return new NextResponse(request.method === "HEAD" ? null : body, {
    status,
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Cache-Control": "private, no-store",
      Vary: status === 404 ? "Accept, User-Agent" : "Accept",
    },
  });
}

function prefersMarkdown(accept: string): boolean {
  let markdownQuality = 0;
  let htmlQuality = 0;
  for (const value of accept.toLowerCase().split(",")) {
    const [type, ...parameters] = value.trim().split(";");
    const quality = parameters.find((parameter) => /^\s*q\s*=/.test(parameter));
    const weight = quality ? Number(quality.split("=")[1]?.trim()) : 1;
    if (!(weight > 0 && weight <= 1)) continue;
    if (type.trim() === "text/markdown") markdownQuality = Math.max(markdownQuality, weight);
    if (type.trim() === "text/html") htmlQuality = Math.max(htmlQuality, weight);
  }
  return markdownQuality > 0 && markdownQuality >= htmlQuality;
}

function isBot(ua: string): boolean {
  const l = ua.toLowerCase();
  return BOT_UAS.some((b) => l.includes(b));
}

const KNOWN_EXACT = new Set([
  ...Object.keys(PAGE_MARKDOWN),
  ...Object.values(PAGE_MARKDOWN),
  ...Object.keys(SKILL_DOCS).map((name) => `/skills/${name}.md`),
  "/ask",
  "/openapi.json",
  "/schemamap.xml",
  "/sitemap.xml",
  "/robots.txt",
  "/llms.txt",
  "/llms-full.txt",
  "/llms.md",
  "/auth.md",
  "/agents.md",
  "/agent.md",
  "/developer.md",
  "/api.md",
  "/skill.md",
  "/api",
  "/api/v1",
  "/v1",
  "/v2",
  "/agent/identity",
  "/agent/auth",
  "/api/profile",
  "/api/projects",
  "/api/experience",
  "/api/contact",
  "/api/health",
  "/api/sandbox",
  "/api/batch",
  "/api/mcp",
  "/api/docs-mcp",
  "/api/docs-mcp/server-card",
  "/api/mcp/server-card",
  "/api/agent/identity",
  "/api/agent/claim",
  "/api/agent/events",
  "/api/agent/key",
  "/api/llms.txt",
  "/plugin.json",
  "/docs/llms.txt",
  "/developers/llms.txt",
  "/.well-known/ard.json",
  "/.well-known/agent-card.json",
  "/.well-known/agent-skills/index.json",
  "/.well-known/mcp",
  "/.well-known/mcp/server-card.json",
  "/.well-known/mcp/docs-server-card.json",
  "/.well-known/api-catalog",
  "/.well-known/oauth-protected-resource",
  "/.well-known/oauth-authorization-server",
  "/.well-known/http-message-signatures-directory",
  "/.well-known/ai-catalog.json",
  "/.well-known/llms.txt",
  "/.well-known/jwks.json",
  "/feeds/projects.jsonl",
  "/feeds/profile.jsonl",
  "/feeds/pricing.jsonl",
]);

function isDocumented(path: string): boolean {
  return KNOWN_EXACT.has(path) ||
    /^\/api\/(?:jobs\/[^/]+|v1\/(?:profile|projects|experience|contact|health|sandbox))$/.test(path);
}

// Serve only our exact IndexNow verification file. Keep its location and key
// out of the public repository. Rotate this digest together with the local key.
const INDEXNOW_KEY_SHA256 = "fc764c47a271f183680224cb768ee2167fbc07acc5fbdfa103bf828cb99ac384";

export async function proxy(request: NextRequest) {
  const url = request.nextUrl;
  const path = url.pathname;
  const host = request.headers.get("host")?.split(":")[0].toLowerCase() || url.hostname;
  const protocol = request.headers.has("cf-ray")
    ? request.headers.get("x-forwarded-proto") || url.protocol.slice(0, -1)
    : url.protocol.slice(0, -1);
  if (REDIRECT_HOSTS.has(host) || (host === productionHost && protocol === "http")) {
    const destination = new URL(PRODUCTION_SITE_URL);
    destination.pathname = path;
    destination.search = url.search;
    return NextResponse.redirect(destination, 308);
  }
  const canRead = request.method === "GET" || request.method === "HEAD";
  if (canRead && /^\/[a-f0-9]{48}\.txt$/.test(path)) {
    const key = path.slice(1, -4);
    const bytes = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(key));
    const digest = Array.from(new Uint8Array(bytes), (b) => b.toString(16).padStart(2, "0")).join("");
    if (digest === INDEXNOW_KEY_SHA256) {
      return new NextResponse(request.method === "HEAD" ? null : key, {
        headers: { "Content-Type": "text/plain; charset=utf-8", "X-Robots-Tag": "noindex" },
      });
    }
  }
  const wantsMarkdown = canRead && prefersMarkdown(request.headers.get("accept") || "");

  const notFound = () => withDiscovery(
    markdownResponse(
      request,
      `# Not found\n\nSee the [agent index](${SITE_URL}/llms.txt), [docs](${SITE_URL}/docs), or [sitemap](${SITE_URL}/sitemap.xml).\n`,
      404,
    ),
    path,
  );

  // ?mode=agent on homepage -> structured machine-readable view
  if (canRead && path === "/" && url.searchParams.get("mode") === "agent") {
    const res = NextResponse.json({
      site: SITE_URL,
      name: SITE_TITLE,
      description: SITE_DESCRIPTION,
      api_base: `${SITE_URL}/api`,
      endpoints: {
        profile: `${SITE_URL}/api/profile`,
        projects: `${SITE_URL}/api/projects?type=client&q=next`,
        experience: `${SITE_URL}/api/experience`,
        contact: `${SITE_URL}/api/contact`,
        health: `${SITE_URL}/api/health`,
        sandbox: `${SITE_URL}/api/sandbox`,
        mcp: `${SITE_URL}/api/mcp`,
        ask: `${SITE_URL}/ask`,
      },
      authentication: {
        required_for_reads: false,
        gated: [`${SITE_URL}/api`, `${SITE_URL}/api/v1`],
        hint: '401 + WWW-Authenticate: Bearer resource_metadata="<prm>"',
        resource_metadata: `${SITE_URL}/.well-known/oauth-protected-resource`,
        walkthrough: `${SITE_URL}/auth.md`,
      },
      docs: {
        llms: `${SITE_URL}/llms.txt`,
        full: `${SITE_URL}/llms-full.txt`,
        docs: `${SITE_URL}/docs`,
        developers: `${SITE_URL}/developers`,
        openapi: `${SITE_URL}/openapi.json`,
        pricing: `${SITE_URL}/pricing.md`,
      },
      auth: {
        walkthrough: `${SITE_URL}/auth.md`,
        resource_metadata: `${SITE_URL}/.well-known/oauth-protected-resource`,
        authorization_server: `${SITE_URL}/.well-known/oauth-authorization-server`,
        schemes: ["anonymous", "identity_assertion", "service_auth"],
      },
      docs_portal: `${SITE_URL}/developers`,
      capabilities: ["profile.lookup", "projects.search", "contact.validate", "ask.answer", "mcp.tools"],
    });
    res.headers.set("X-Robots-Tag", "noindex");
    res.headers.set("Cache-Control", "private, no-store");
    return withDiscovery(res, path);
  }

  const markdown = markdownAlternates[path];
  // Published posts use a dynamic page, so serve their exact .md twins before routing.
  if (canRead && path.startsWith("/blog/") && htmlPagesByMarkdown.has(path)) {
    const doc = markdownFor(path);
    return doc ? withDiscovery(markdownResponse(request, doc), path) : notFound();
  }
  if (markdown) {
    if (wantsMarkdown) {
      const doc = markdownFor(path);
      if (doc) return withDiscovery(markdownResponse(request, doc), path);
    }
    const res = NextResponse.next();
    res.headers.set("Vary", "Accept");
    // Next can replace Vary while rendering App Router HTML. Revalidate cached
    // HTML so a later explicit Markdown request can reach negotiation.
    res.headers.set("Cache-Control", "no-cache");
    return withDiscovery(res, path);
  }

  if (canRead && path.endsWith(".md") && !KNOWN_EXACT.has(path)) {
    const base = path.slice(0, -3);
    return isDocumented(base)
      ? withDiscovery(markdownResponse(request, genericMarkdownFor(path)), path)
      : notFound();
  }

  // Real API routes retain their JSON errors for every Accept header.
  if (
    canRead && !isDocumented(path) &&
    !/^\/(?:api|\.well-known|feeds|_next)\//.test(path) &&
    !/\.(?:css|js|mjs|png|webp|avif|jpg|jpeg|svg|ico|mp4|pdf|webmanifest|xml|json|woff2|glb|txt)$/.test(path) &&
    (wantsMarkdown || isBot(request.headers.get("user-agent") || ""))
  ) {
    return notFound();
  }

  // JSON 405 (not HTML) for unsupported API methods
  if (
    (path === "/api" || path.startsWith("/api/")) &&
    !["GET", "POST", "OPTIONS", "HEAD"].includes(request.method)
  ) {
    const res = NextResponse.json(
      {
        error: {
          code: "method_not_allowed",
          message: `Method ${request.method} is not supported on ${path}.`,
          hint: "Use GET for reads and POST for contact, batch, MCP, ask, and agent endpoints. See /docs.",
          docs: `${SITE_URL}/docs`,
        },
      },
      { status: 405 },
    );
    res.headers.set("Allow", "GET, POST, OPTIONS");
    return withDiscovery(res, path);
  }

  return withDiscovery(NextResponse.next(), path);
}

export const config = {
  matcher: [
    {
      source: "/:path*",
      has: [{ type: "host", value: "(?:hormaz\\.vercel\\.app|hormazdaruwala\\.vercel\\.app|www\\.hormazdaruwala\\.com)" }],
    },
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:png|jpg|jpeg|svg|ico|mp4|pdf)$).*)",
  ],
};
