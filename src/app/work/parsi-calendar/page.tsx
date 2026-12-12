import ProjectCaseStudy from "@/components/ProjectCaseStudy";
import { parsiCalendarStudy } from "@/data/case-studies";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata(parsiCalendarStudy.path, parsiCalendarStudy.title, parsiCalendarStudy.description, "article");

export default function ParsiCalendarPage() {
  return <ProjectCaseStudy study={parsiCalendarStudy} />;
}
