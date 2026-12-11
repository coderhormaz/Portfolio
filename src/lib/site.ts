export const PRODUCTION_SITE_URL = "https://hormazdaruwala.com";

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "") || PRODUCTION_SITE_URL;

export const SITE_HOST = new URL(SITE_URL).host;
export const SITE_NAME = "Hormaz Daruwala";
export const SITE_TITLE = "Hormaz Daruwala | Full-Stack Developer in Mumbai";
export const SITE_DESCRIPTION =
  "Hormaz Daruwala is a Mumbai full-stack developer who builds Next.js and PostgreSQL platforms, React Native apps, and Web3 projects with AI agents.";
export const PERSON_ID = `${SITE_URL}/#person`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

export const PAGE_MARKDOWN = {
  "/": "/index.md",
  "/about": "/about.md",
  "/contact": "/contact.md",
  "/privacy": "/privacy.md",
  "/pricing": "/pricing.md",
  "/docs": "/docs.md",
  "/developers": "/developers.md",
  "/sandbox": "/sandbox.md",
} as const;

export function pageAlternates(path: keyof typeof PAGE_MARKDOWN) {
  return {
    canonical: `${SITE_URL}${path}`,
    types: { "text/markdown": `${SITE_URL}${PAGE_MARKDOWN[path]}` },
  };
}
