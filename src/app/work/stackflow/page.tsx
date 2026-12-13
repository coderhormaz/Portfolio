import ProjectCaseStudy from "@/components/ProjectCaseStudy";
import { stackFlowStudy } from "@/data/case-studies";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata(
  stackFlowStudy.path, stackFlowStudy.title, stackFlowStudy.description,
  "article", stackFlowStudy.image,
);

export default function StackFlowPage() {
  return <ProjectCaseStudy study={stackFlowStudy} />;
}
