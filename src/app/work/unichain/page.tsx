import ProjectCaseStudy from "@/components/ProjectCaseStudy";
import { uniChainStudy } from "@/data/case-studies";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata(
  uniChainStudy.path, uniChainStudy.title, uniChainStudy.description,
  "article", uniChainStudy.image,
);

export default function UniChainPage() {
  return <ProjectCaseStudy study={uniChainStudy} />;
}
