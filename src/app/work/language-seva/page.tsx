import ProjectCaseStudy from "@/components/ProjectCaseStudy";
import { languageSevaStudy as study } from "@/data/case-studies";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata(study.path, study.title, study.description, "article", study.image);

export default function LanguageSevaPage() {
  return <ProjectCaseStudy study={study} />;
}
