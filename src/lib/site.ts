import type { Metadata } from "next";

export const PRODUCTION_SITE_URL = "https://hormazdaruwala.com";

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "") || PRODUCTION_SITE_URL;

export const SITE_HOST = new URL(SITE_URL).host;
export const SITE_NAME = "Hormaz Daruwala";
export const SITE_TITLE = "Hormaz Daruwala | Full-Stack Developer in Mumbai";
export const SITE_DESCRIPTION =
  "Hormaz Daruwala is a Mumbai full-stack developer who builds Next.js and PostgreSQL platforms, React Native apps, and Web3 projects with AI agents.";
export const HOME_DESCRIPTION =
  "Explore Hormaz Daruwala’s Next.js and PostgreSQL work in Mumbai, including TechShala’s student platform and ChainAgent, an ETHMumbai 2026 team project.";
export const ABOUT_TITLE = "About Hormaz Daruwala | Mumbai Full-Stack Developer";
export const ABOUT_DESCRIPTION =
  "Get to know Hormaz Daruwala, a Mumbai full-stack developer. See his work on TechShala and ChainAgent, plus his education and official profiles.";
export const PRICING_TITLE = "Freelance Next.js Pricing | Hormaz Daruwala";
export const PRICING_DESCRIPTION =
  "See starting prices and scope for freelance Next.js platforms, landing pages, Web3 builds and mobile apps. Contact Hormaz Daruwala for a project quote.";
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
  "/work/aiskool": "/work/aiskool.md",
  "/work/techshala": "/work/techshala.md",
  "/work/chainagent": "/work/chainagent.md",
} as const;

export function pageAlternates(path: keyof typeof PAGE_MARKDOWN) {
  return {
    canonical: `${SITE_URL}${path}`,
    types: { "text/markdown": `${SITE_URL}${PAGE_MARKDOWN[path]}` },
  };
}

export function pageMetadata(
  path: keyof typeof PAGE_MARKDOWN,
  title: string,
  description: string,
  type: "website" | "article" = "website",
  image = { src: "/og-image.jpg", width: 1200, height: 630, alt: SITE_NAME },
): Metadata {
  const alternates = pageAlternates(path);
  const { src, width, height, alt } = image;
  const imageUrl = `${SITE_URL}${src}`;
  return {
    title: { absolute: title },
    description,
    alternates,
    openGraph: {
      type,
      title,
      description,
      url: alternates.canonical,
      siteName: SITE_NAME,
      locale: "en_IN",
      images: [{ url: imageUrl, width, height, alt }],
    },
    twitter: { card: "summary_large_image", title, description, images: [{ url: imageUrl, alt }] },
  };
}
