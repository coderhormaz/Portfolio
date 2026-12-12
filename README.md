# Portfolio — Hormaz Daruwala

I’m [Hormaz Daruwala](https://hormazdaruwala.com/about), a freelance full-stack developer in Mumbai. This repository powers [my portfolio](https://hormazdaruwala.com/) and its public API.

## Project notes

- [Migrating AI Skool from Supabase to self-hosted PostgreSQL](https://hormazdaruwala.com/work/aiskool) covers the Next.js rebuild and includes a [checklist for testing learner and staff access](https://hormazdaruwala.com/work/aiskool#migration-checklist).
- [TechShala at Vidyalankar Polytechnic](https://hormazdaruwala.com/work/techshala) shows how campus events, attendance and certificate checks fit together.
- [ChainAgent at ETHMumbai](https://hormazdaruwala.com/work/chainagent) walks through our team’s ENS discovery and x402 payment flow on Base Sepolia.
- [Parsi Calendar for Android](https://hormazdaruwala.com/work/parsi-calendar) explains how I built a Shenshai calendar with React Native and Expo. [View the release on Google Play](https://play.google.com/store/apps/details?id=tech.hormaz.calendar).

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
  in `src/lib/site.ts`. The Worker uses wildcard routes for the proxied apex
  and `www` hostnames so all pages and static assets reach `portfolio`.
  Remove any stale production override for `NEXT_PUBLIC_SITE_URL`.
- Requests reaching the app on the legacy Vercel hosts or
  `www.hormazdaruwala.com` receive a permanent redirect that preserves
  the path and query. The legacy Vercel deployment must be active to
  serve its redirects.
- No file in `public/` may exceed 25 MiB (Workers Static Assets limit).
- `vinext build` rewrites `.next/types/routes.d.ts`; run `npm run build`
  (Next.js) after it before a standalone `npx tsc --noEmit`.

### Notifying search engines

After publishing a new article or making a material update, check the affected
paths against the live sitemap and the [IndexNow verification file](https://www.indexnow.org/documentation).
Run with Node 22 and the local, Git-ignored `.env.indexnow.local`.

```bash
node --env-file=.env.indexnow.local scripts/indexnow.mjs /work/aiskool
```

Append `--submit` once to notify participating search engines for those paths.
HTTP 200 or 202 acknowledges the request. Check actual indexing in webmaster tools.
To rotate a lost key, generate 24 random bytes as lowercase hex, set
`INDEXNOW_KEY` locally, and deploy the SHA-256 digest of that string as
`INDEXNOW_KEY_SHA256` in `src/proxy.ts`. Keep the key itself out of Git.
