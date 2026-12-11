import ProjectCaseStudy from "@/components/ProjectCaseStudy";
import { techShalaStudy } from "@/data/case-studies";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata(techShalaStudy.path, techShalaStudy.title, techShalaStudy.description, "article");

export default function TechShalaPage() {
  return <ProjectCaseStudy study={techShalaStudy} />;
}
