import Link from "next/link";
import { ArrowUpRight, Code2 } from "lucide-react";
import type { Project } from "@/data/portfolio";

const linkStyle = "relative z-20 inline-flex min-h-11 items-center gap-1.5 hover:text-accent-soft";

export default function ProjectLinks({ project, showRepoName = false }: { project: Project; showRepoName?: boolean }) {
  const { caseStudy, title, link, linkLabel, repo } = project;
  return (
    <>
      {caseStudy && (
        <Link href={caseStudy} aria-label={`Read the ${title} case study`} className={linkStyle}>
          Case study <ArrowUpRight aria-hidden="true" className="size-4 text-accent-soft" />
        </Link>
      )}
      {link && (
        <a href={link} target="_blank" rel="noreferrer" aria-label={`${linkLabel ?? "Demo"} for ${title}`} className={linkStyle}>
          {linkLabel ?? "Demo"} <ArrowUpRight aria-hidden="true" className="size-4 text-accent-soft" />
        </a>
      )}
      {showRepoName && project.alternateRepo && (
        <a href={project.alternateRepo} target="_blank" rel="noreferrer" className={linkStyle}>
          GitHub · {project.alternateRepo.split("/").at(-1)}
        </a>
      )}
      {repo && (
        <a href={repo} target="_blank" rel="noreferrer" title={repo.replace("https://github.com/", "")}
          aria-label={`${title} on GitHub, ${repo.split("/").at(-1)}`} className={linkStyle}>
          <Code2 aria-hidden="true" className="size-4 shrink-0 text-accent-soft" />
          {showRepoName ? `GitHub · ${repo.split("/").at(-1)}` : "GitHub"}
        </a>
      )}
    </>
  );
}
