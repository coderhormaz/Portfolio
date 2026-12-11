import { profile } from "@/data/portfolio";
import { officialProfiles } from "@/data/profile-content";
import { PERSON_ID, SITE_DESCRIPTION, SITE_URL } from "@/lib/site";

export const personSchema = {
  "@type": "Person",
  "@id": PERSON_ID,
  name: profile.name,
  alternateName: "coderhormaz",
  url: `${SITE_URL}/about`,
  description: SITE_DESCRIPTION,
  jobTitle: "Full-Stack Developer",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Mumbai",
    addressRegion: "Maharashtra",
    addressCountry: "IN",
  },
  knowsAbout: ["Next.js", "TypeScript", "PostgreSQL", "React Native", "Solidity", "ENS", "x402"],
  sameAs: officialProfiles.map(({ url }) => url),
};
