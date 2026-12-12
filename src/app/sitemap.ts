import type { MetadataRoute } from "next";
import { aiSkoolStudy } from "@/data/case-studies";
import { PAGE_MARKDOWN, SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return Object.keys(PAGE_MARKDOWN).map((path) => ({
    url: `${SITE_URL}${path}`,
    ...(path === "/" && {
      images: [
        `${SITE_URL}${aiSkoolStudy.image.src}`,
        `${SITE_URL}/ai-trading-agent.png`,
        `${SITE_URL}/vibe-tune-ai.jpeg`,
      ],
    }),
    ...(path === aiSkoolStudy.path && {
      images: [`${SITE_URL}${aiSkoolStudy.image.src}`],
    }),
  }));
}
