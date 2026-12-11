# Portfolio — Hormaz Daruwala

My current personal portfolio site. Built with Next.js 16 and React 19, with smooth scrolling, animated project modals and a custom cursor.

## Features

- Project showcase with animated project detail modals
- Custom cursor
- Smooth scrolling with Lenis
- Motion throughout via Framer Motion
- SEO metadata set up for the site

## Tech Stack

- Next.js 16, React 19, TypeScript
- Tailwind CSS 4
- Framer Motion
- Lenis (smooth scroll)
- vinext on Cloudflare Workers (deployment, see below)

## Getting Started

Prerequisites: Node.js and npm.

```bash
npm install
npm run dev
```

Open http://localhost:3000 to view it locally.

Production build:

```bash
npm run build
npm run start
```

## Deployment — Cloudflare Workers (git push)

The site also deploys to Cloudflare Workers via [vinext](https://vinext.dev),
which builds the same Next.js app (`src/app`, `next.config.ts`, `src/proxy.ts`
included) for the Workers runtime. Config lives in `cloudflare.config.ts`
(Worker name `portfolio`, self-contained Response Store cache,
Images binding) and `vite.config.ts`. The Next.js/Vercel path above is
unchanged.

Local Cloudflare commands (Node 22, see `.nvmrc`):

```bash
npm run dev:vinext     # dev server on http://localhost:3001
npm run build:vinext   # production Worker build
npm run start:vinext   # preview the built Worker locally (workerd)
npm run deploy:vinext  # build + deploy to Cloudflare Workers
```

First deploy needs auth: `npx cf auth login`, or set `CLOUDFLARE_API_TOKEN`
and `CLOUDFLARE_ACCOUNT_ID` in CI. The Response Store R2 bucket
(`hormazdaruwala-portfolio-response-store-cache-bodies`) is provisioned
automatically on first deploy.

### Automatic deploys on push (Workers Builds)

In the Cloudflare dashboard, connect this GitHub repo to the
`portfolio` Worker (Workers & Pages → that Worker →
Settings → Build) and set:

| Setting | Value |
| --- | --- |
| Build command | *(empty — leave blank)* |
| Deploy command | `npm run deploy:vinext` |
| Preview command | `npm exec -- vinext-cloudflare previews deploy` |

Every push to the production branch then builds and deploys automatically;
other branches get Preview deployments. The Worker connected in the dashboard
must have the same name as in `cloudflare.config.ts`
(`portfolio`), since the deploy command targets that name. (Workers Builds
overrides the Worker name with the connected Worker's name, and the Response
Store Durable Object binding references its class by script name — a mismatch
fails the deploy with API error 10061.)

Notes:

- The Next.js and Workers builds both default to `https://hormazdaruwala.com`
  in `src/lib/site.ts`. Attach the apex to the `portfolio` Worker under
  Settings → Domains & Routes. Remove any stale production override for
  `NEXT_PUBLIC_SITE_URL`.
- Requests reaching the app on the legacy Vercel hosts or
  `www.hormazdaruwala.com` receive a permanent redirect that preserves
  the path and query. The legacy Vercel deployment must be active to
  serve its redirects. Route `www` to the Worker or configure the
  equivalent redirect at Cloudflare.
- No file in `public/` may exceed 25 MiB (Workers Static Assets limit).
- `vinext build` rewrites `.next/types/routes.d.ts`; run `npm run build`
  (Next.js) after it before a standalone `npx tsc --noEmit`.
