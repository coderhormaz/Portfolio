import type { MetadataRoute } from "next";
import { PAGE_MARKDOWN, SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return Object.keys(PAGE_MARKDOWN).map((path) => ({
    url: `${SITE_URL}${path}`,
    ...(path === "/" && {
      images: [
        `${SITE_URL}/aiskool.png`,
        `${SITE_URL}/decentralised-ai-agent-marketplace.png`,
        `${SITE_URL}/ai-trading-agent.png`,
        `${SITE_URL}/vibe-tune-ai.jpeg`,
      ],
    }),
  }));
}
