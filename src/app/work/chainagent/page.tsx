import ProjectCaseStudy from "@/components/ProjectCaseStudy";
import { chainAgentStudy } from "@/data/case-studies";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata(
  chainAgentStudy.path, chainAgentStudy.title, chainAgentStudy.description, "article", chainAgentStudy.image,
);

export default function ChainAgentPage() {
  return <ProjectCaseStudy study={chainAgentStudy} />;
}
