/* eslint-disable @next/next/no-img-element */
import { DATA } from "@/data/resume";
import { ProjectAwards } from "@/components/project-awards";
import { asset } from "@/lib/base-path";
import Link from "next/link";

/** 프로젝트 카드 목록. 홈과 /projects 에서 같이 씁니다. */
export function ProjectList() {
  return (
    <ol className="grid grid-cols-1 gap-3 sm:grid-cols-3">
      {DATA.projects.map((project) => (
        <li key={project.slug}>
          <Link
            href={`/projects/${project.slug}`}
            className="flex h-full flex-col overflow-hidden rounded-xl border border-border transition-colors hover:bg-accent/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <div className="project-list-cover relative aspect-[2/1] border-b border-border bg-muted">
              <ProjectAwards slug={project.slug} compact />
              <img
                src={asset(project.brief.cover)}
                alt={project.brief.images[0].alt}
                className="absolute inset-0 size-full object-cover object-top"
              />
            </div>
            <div className="flex flex-1 flex-col gap-1 p-4">
              <h3 className="font-semibold leading-tight">{project.title}</h3>
              <p className="text-sm text-muted-foreground">{project.tagline}</p>
              <p className="mt-auto pt-3 text-sm font-medium">{project.role}</p>
              <p className="text-xs tabular-nums text-muted-foreground">
                {[project.dates, project.team].filter(Boolean).join(" · ")}
              </p>
            </div>
          </Link>
        </li>
      ))}
    </ol>
  );
}
