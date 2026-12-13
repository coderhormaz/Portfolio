import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import About from "@/components/About";
import Experience from "@/components/Experience";
import Work from "@/components/Work";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Faq from "@/components/Faq";
import Contact from "@/components/Contact";
import { marqueeItems, projects } from "@/data/portfolio";
import { caseStudyIndex } from "@/data/case-studies";
import { HOME_DESCRIPTION, pageMetadata, PERSON_ID, SITE_TITLE, SITE_URL, WEBSITE_ID } from "@/lib/site";
import { personSchema, projectSchema, websiteSchema } from "@/lib/structured-data";

export const metadata = pageMetadata("/", SITE_TITLE, HOME_DESCRIPTION);

export default function Home() {
  const websiteJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      websiteSchema,
      personSchema,
      {
        "@type": "WebPage",
        "@id": `${SITE_URL}/#page`,
        name: SITE_TITLE,
        description: HOME_DESCRIPTION,
        url: `${SITE_URL}/`,
        isPartOf: { "@id": WEBSITE_ID },
        mainEntity: { "@id": PERSON_ID },
        relatedLink: SITE_URL + caseStudyIndex.path,
        mentions: {
          "@type": "ItemList",
          name: "Client and personal projects",
          numberOfItems: projects.length,
          itemListElement: projects.map((p, i) => ({
            "@type": "ListItem", position: i + 1, item: projectSchema(p),
          })),
        },
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd).replace(/</g, "\\u003c") }}
      />
      <Hero />
      <Marquee items={marqueeItems} />
      <About />
      <Marquee
        dark
        items={["Available for freelance", "Web3 builds", "EdTech platforms", "Mobile apps", "Design systems", "VPS & DevOps", "AI agents"]}
      />
      <Experience />
      <Work />
      <Projects />
      <Skills />
      <Faq />
      <Contact />
      {/* Declarative WebMCP preview surface (programmatic registration lives in WebMCP.tsx).
          `hidden` keeps the tool markup in the DOM for scanners while removing it
          from the accessibility tree (no aria-hidden focusables). */}
      <form
        hidden
        {...{ toolname: "get_profile", tooldescription: "Get Hormaz Daruwala's public profile, roles, and availability." } as Record<string, string>}
        action="/api/profile"
        method="get"
      >
        <button type="submit" tabIndex={-1}>Get profile</button>
      </form>
      <form
        hidden
        {...{ toolname: "search_projects", tooldescription: "Search portfolio projects by kind and keyword." } as Record<string, string>}
        action="/api/projects"
        method="get"
      >
        <input type="text" name="q" aria-label="Project search query" tabIndex={-1} />
        <button type="submit" tabIndex={-1}>Search projects</button>
      </form>
    </>
  );
}
