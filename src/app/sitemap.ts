import type { MetadataRoute } from "next";
import { homeProjects, personalProjects, projectIndex } from "@/data/portfolio";
import { caseStudies, caseStudyIndex, stackFlowStudy } from "@/data/case-studies";
import { PAGE_MARKDOWN, SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return Object.keys(PAGE_MARKDOWN).map((path) => {
    const study = caseStudies.find((item) => item.path === path);
    const entry: MetadataRoute.Sitemap[number] = { url: `${SITE_URL}${path}` };
    if (study) {
      entry.lastModified = study.modifiedOn ?? study.publishedOn;
      if (study.image) entry.images = [`${SITE_URL}${study.image.src}`];
    }
    if (path === caseStudyIndex.path) {
      entry.images = [SITE_URL + stackFlowStudy.image.src];
    }
    if (path === "/" || path === projectIndex.path) {
      const cards = path === "/" ? homeProjects : personalProjects;
      entry.images = cards.map((project) => SITE_URL + project.image);
    }
    return entry;
  });
}
