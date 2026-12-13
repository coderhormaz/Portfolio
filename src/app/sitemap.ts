import type { MetadataRoute } from "next";
import { aiSkoolStudy, caseStudies, caseStudyIndex, stackFlowStudy } from "@/data/case-studies";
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
    if (path === "/") {
      entry.images = [
        `${SITE_URL}${aiSkoolStudy.image.src}`,
        SITE_URL + stackFlowStudy.image.src,
        `${SITE_URL}/ai-trading-agent.png`,
        `${SITE_URL}/vibe-tune-ai.jpeg`,
      ];
    }
    return entry;
  });
}
