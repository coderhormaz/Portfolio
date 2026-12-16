import type { Metadata } from "next";
import { posts } from "@/data/blog";
import { SITE_URL } from "./origin";

export { PRODUCTION_SITE_URL, SITE_URL, SITE_HOST } from "./origin";
export const SITE_NAME = "Hormaz Daruwala";
export const SITE_TITLE = "Hormaz Daruwala | Freelance Full-Stack Developer in Mumbai";
export const SITE_DESCRIPTION =
  "Hormaz Daruwala is a freelance full-stack developer in Mumbai. His work includes AI Skool’s learning platform, Parsi Calendar for Android and the ChainAgent team prototype.";
export const HOME_DESCRIPTION =
  "Hire Hormaz Daruwala, a freelance Next.js and PostgreSQL developer in Mumbai. Explore AI Skool’s platform rebuild and discuss your project for a custom quote.";
export const ABOUT_TITLE = "About Hormaz Daruwala | Mumbai Full-Stack Developer";
export const ABOUT_DESCRIPTION =
  "Meet Hormaz Daruwala (coderhormaz), the Mumbai developer behind Parsi Calendar. Read his AI Skool and TechShala case studies and find his official profiles.";
export const PRICING_TITLE = "Freelance Next.js Development Pricing | Hormaz Daruwala";
export const PRICING_DESCRIPTION =
  "Hormaz Daruwala quotes each web, mobile or Web3 project after a conversation about your goals, existing systems and timeline. No minimum budget or fixed rates.";
export const PERSON_ID = `${SITE_URL}/#person`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

const articleMarkdown: Record<`/blog/${string}`, string> = Object.fromEntries(
  posts.map(({ path }) => [path, `${path}.md`]),
);

export const PAGE_MARKDOWN = Object.assign({
  "/": "/index.md",
  "/about": "/about.md",
  "/contact": "/contact.md",
  "/privacy": "/privacy.md",
  "/pricing": "/pricing.md",
  "/docs": "/docs.md",
  "/developers": "/developers.md",
  "/sandbox": "/sandbox.md",
  "/case-studies": "/case-studies.md",
  "/blog": "/blog.md",
  "/projects": "/projects.md",
  "/faq": "/faq.md",
  "/work/language-seva": "/work/language-seva.md",
  "/work/stackflow": "/work/stackflow.md",
  "/work/aiskool": "/work/aiskool.md",
  "/work/techshala": "/work/techshala.md",
  "/work/chainagent": "/work/chainagent.md",
  "/work/unichain": "/work/unichain.md",
  "/work/parsi-calendar": "/work/parsi-calendar.md",
} as const, articleMarkdown);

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
  image = {
    src: "/hormaz-daruwala-studio.jpg", width: 1200, height: 630,
    alt: "Hormaz Daruwala, full-stack developer in Mumbai, beside a night-time studio illustration",
  },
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
