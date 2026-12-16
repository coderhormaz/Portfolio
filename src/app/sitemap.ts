import type { MetadataRoute } from "next";
import { homeBuilds, projects, projectIndex } from "@/data/portfolio";
import { caseStudies } from "@/data/case-studies";
import { blogIndex, posts } from "@/data/blog";
import { PAGE_MARKDOWN, SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return Object.keys(PAGE_MARKDOWN).map((path) => {
    const study = caseStudies.find((item) => item.path === path);
    const entry: MetadataRoute.Sitemap[number] = { url: `${SITE_URL}${path}` };
    const article = posts.find((item) => item.path === path);
    if (article) {
      entry.lastModified = article.published;
      entry.images = [SITE_URL + article.cover.src, ...article.sections.flatMap(
        ({ image }) => image ? [SITE_URL + image.src] : [],
      )];
    }
    if (path === blogIndex.path) {
      entry.lastModified = posts[0].published;
      entry.images = posts.map(({ cover }) => SITE_URL + cover.src);
    }
    if (study) {
      entry.lastModified = study.modifiedOn ?? study.publishedOn;
      if (study.image) entry.images = [`${SITE_URL}${study.image.src}`];
    }
    if (path === "/" || path === projectIndex.path) {
      const cards = path === "/" ? homeBuilds : projects;
      entry.images = cards.flatMap(({ image }) => image ? [SITE_URL + image] : []);
    }
    return entry;
  });
}
