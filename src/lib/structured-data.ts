import { profile, projectAnchor, projectPath, type Project } from "@/data/portfolio";
import { aiSkoolCredit, caseStudyIndex, type CaseStudy } from "@/data/case-studies";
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

export function projectSchema(project: Project) {
  const { title, description, tags, repo, link, caseStudy } = project;
  return {
    "@type": "CreativeWork",
    "@id": `${SITE_URL}/#${projectAnchor(project)}`,
    name: title,
    description,
    url: SITE_URL + projectPath(project),
    contributor: { "@id": PERSON_ID, "@type": "Person", name: SITE_NAME },
    alternateName: project.aliases,
    keywords: tags.join(", "),
    sameAs: link && !project.institutional ? [link] : undefined,
    hasPart: repo ? { "@type": "SoftwareSourceCode", codeRepository: repo } : undefined,
    subjectOf: caseStudy ? { "@id": `${SITE_URL}${caseStudy}#article` } : undefined,
  };
}

export function articleReference(study: CaseStudy) {
  const url = SITE_URL + study.path;
  return {
    "@type": "Article",
    "@id": `${url}#article`,
    url,
    headline: study.headline,
    author: { "@id": PERSON_ID },
    datePublished: study.publishedOn,
    dateModified: study.modifiedOn ?? study.publishedOn,
    image: study.image && SITE_URL + study.image.src,
  };
}

export function breadcrumbs(name: string, url: string, inCollection = false) {
  const items = [{ name: "Home", item: `${SITE_URL}/` }];
  if (inCollection) items.push({ name: "Case studies", item: SITE_URL + caseStudyIndex.path });
  items.push({ name, item: url });
  return {
    "@type": "BreadcrumbList",
    "@id": `${url}#breadcrumb`,
    itemListElement: items.map((item, i) => ({ "@type": "ListItem", position: i + 1, ...item })),
  };
}
