import ProjectCaseStudy from "@/components/ProjectCaseStudy";
import { aiSkoolStudy } from "@/data/case-studies";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata(
  aiSkoolStudy.path, aiSkoolStudy.title, aiSkoolStudy.description, "article", aiSkoolStudy.image,
);

export default function AiSkoolPage() {
  return <ProjectCaseStudy study={aiSkoolStudy} />;
}
