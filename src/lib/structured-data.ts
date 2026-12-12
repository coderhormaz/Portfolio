import { profile } from "@/data/portfolio";
import { aiSkoolCredit } from "@/data/case-studies";
import { officialProfiles } from "@/data/profile-content";
import { PERSON_ID, SITE_DESCRIPTION, SITE_NAME, SITE_URL, WEBSITE_ID } from "@/lib/site";

export const personSchema = {
  "@type": "Person",
  "@id": PERSON_ID,
  name: profile.name,
  alternateName: "coderhormaz",
  givenName: "Hormaz",
  familyName: "Daruwala",
  url: `${SITE_URL}/about`,
  description: SITE_DESCRIPTION,
  jobTitle: "Full-Stack Developer",
  alumniOf: { "@type": "EducationalOrganization", name: "Vidyalankar Polytechnic" },
  subjectOf: { "@type": "WebPage", name: aiSkoolCredit.label, url: aiSkoolCredit.url },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Mumbai",
    addressRegion: "Maharashtra",
    addressCountry: "IN",
  },
  knowsAbout: ["Next.js", "TypeScript", "PostgreSQL", "Learning management systems", "React Native", "Solidity", "ENS", "x402"],
  sameAs: officialProfiles.map(({ url }) => url),
};

export const websiteSchema = {
  "@type": "WebSite",
  "@id": WEBSITE_ID,
  name: SITE_NAME,
  url: `${SITE_URL}/`,
  publisher: { "@id": PERSON_ID },
  inLanguage: "en",
};

export function breadcrumbs(name: string, url: string) {
  return {
    "@type": "BreadcrumbList",
    "@id": `${url}#breadcrumb`,
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
      { "@type": "ListItem", position: 2, name, item: url },
    ],
  };
}
