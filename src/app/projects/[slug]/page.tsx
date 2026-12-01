import { DATA } from "@/data/resume";
import { ProjectMedia } from "@/components/project-media";
import { asset } from "@/lib/base-path";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";

export const dynamicParams = false;

export function generateStaticParams() {
  return DATA.projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata | undefined> {
  const { slug } = await params;
  const project = DATA.projects.find((p) => p.slug === slug);

  if (!project) {
    return undefined;
  }

  return {
    title: project.title,
    description: project.brief.overview,
    openGraph: {
      title: project.title,
      description: project.brief.overview,
      type: "article",
      images: [{ url: `${DATA.url}${project.brief.cover}` }],
    },
  };
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return <h2 className="text-lg font-bold">{children}</h2>;
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const index = DATA.projects.findIndex((p) => p.slug === slug);
  const project = DATA.projects[index];

  if (!project) {
    notFound();
  }

  const { brief } = project;
  const previous = index > 0 ? DATA.projects[index - 1] : null;
  const next =
    index < DATA.projects.length - 1 ? DATA.projects[index + 1] : null;

  return (
    <main className="flex flex-col gap-10">
      <div className="flex flex-col gap-4">
        <Link
          href="/projects"
          className="inline-flex w-fit items-center gap-1 rounded-lg border border-border px-2 py-1 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <ChevronLeft className="size-3" aria-hidden />
          프로젝트 목록
        </Link>
        <div className="flex flex-col gap-1">
          <h1 className="text-3xl font-semibold tracking-tight md:text-4xl">
            {project.title}
          </h1>
          <p className="text-muted-foreground">{project.tagline}</p>
        </div>
        <dl className="grid grid-cols-3 gap-3 rounded-xl border border-border p-4">
          {[
            { label: "기간", value: project.dates },
            { label: "인원", value: project.team },
            { label: "역할", value: project.role },
          ]
            .filter((item) => item.value)
            .map((item) => (
              <div key={item.label} className="flex flex-col gap-1">
                <dt className="text-xs text-muted-foreground">{item.label}</dt>
                <dd className="text-sm font-medium">{item.value}</dd>
              </div>
            ))}
        </dl>
      </div>

      <div className="flex flex-col gap-2">
        <ProjectMedia project={project} />
        {project.video && (
          <a
            href={asset(project.video)}
            target="_blank"
            rel="noopener noreferrer"
            className="w-fit text-sm text-muted-foreground underline underline-offset-4 hover:text-foreground"
          >
            소개 영상 보기
          </a>
        )}
      </div>

      <section className="flex flex-col gap-3">
        <SectionTitle>프로젝트 개요</SectionTitle>
        <p className="leading-relaxed text-muted-foreground text-pretty">
          {brief.overview}
        </p>
      </section>

      <section className="flex flex-col gap-3">
        <SectionTitle>사용 기술</SectionTitle>
        <ul className="flex flex-wrap gap-1.5">
          {project.technologies.map((tech) => (
            <li
              key={tech}
              className="rounded-md border border-border px-2 py-1 text-sm font-medium"
            >
              {tech}
            </li>
          ))}
        </ul>
      </section>

      <section className="flex flex-col gap-3">
        <SectionTitle>수행 역할</SectionTitle>
        <ul className="flex list-disc flex-col gap-1.5 pl-5 text-muted-foreground marker:text-border">
          {brief.roles.map((role) => (
            <li key={role}>{role}</li>
          ))}
        </ul>
      </section>

      <section className="flex flex-col gap-3">
        <SectionTitle>문제 해결 사례</SectionTitle>
        <ol className="flex flex-col gap-3">
          {brief.cases.map((item, caseIndex) => (
            <li
              key={item.title}
              className="flex flex-col gap-2 rounded-xl border border-border p-4"
            >
              <h3 className="font-semibold">
                <span className="mr-2 font-mono text-xs font-normal text-muted-foreground">
                  {String(caseIndex + 1).padStart(2, "0")}
                </span>
                {item.title}
              </h3>
              <dl className="grid grid-cols-[2.5rem_1fr] gap-x-2 gap-y-1.5 text-sm leading-relaxed">
                <dt className="font-semibold text-muted-foreground">문제</dt>
                <dd className="text-muted-foreground">{item.problem}</dd>
                <dt className="font-semibold">해결</dt>
                <dd>{item.solution}</dd>
              </dl>
            </li>
          ))}
        </ol>
      </section>

      <nav
        className="flex flex-col justify-between gap-3 sm:flex-row"
        aria-label="다른 프로젝트"
      >
        {previous ? (
          <Link
            href={`/projects/${previous.slug}`}
            className="flex flex-1 flex-col gap-1 rounded-lg border border-border p-4 transition-colors hover:bg-accent/50"
          >
            <span className="flex items-center gap-1 text-xs text-muted-foreground">
              <ChevronLeft className="size-3" aria-hidden />
              이전 프로젝트
            </span>
            <span className="text-sm font-medium">{previous.title}</span>
          </Link>
        ) : (
          <div className="hidden flex-1 sm:block" />
        )}
        {next ? (
          <Link
            href={`/projects/${next.slug}`}
            className="flex flex-1 flex-col gap-1 rounded-lg border border-border p-4 text-right transition-colors hover:bg-accent/50"
          >
            <span className="flex items-center justify-end gap-1 text-xs text-muted-foreground">
              다음 프로젝트
              <ChevronRight className="size-3" aria-hidden />
            </span>
            <span className="text-sm font-medium">{next.title}</span>
          </Link>
        ) : (
          <div className="hidden flex-1 sm:block" />
        )}
      </nav>
    </main>
  );
}
