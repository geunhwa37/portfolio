import { PeekPickDetail } from "@/components/peek-pick-detail";
import { DATA } from "@/data/resume";
import { ProjectMedia } from "@/components/project-media";
import { RunwayDetail } from "@/components/runway-detail";
import { StarlightDetail } from "@/components/starlight-detail";
import { MedicalDetail } from "@/components/medical-detail";
import { RokiDetail } from "@/components/roki-detail";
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

function ReferenceLinks({
  links,
}: {
  links: readonly { label: string; url: string }[];
}) {
  return (
    <ul className="flex flex-wrap gap-2">
      {links.map((link) => (
        <li key={link.url}>
          <a
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex rounded-md border border-border px-3 py-1.5 text-xs text-muted-foreground underline-offset-4 transition-colors hover:text-foreground hover:underline focus-visible:outline-2"
          >
            {link.label} ↗
          </a>
        </li>
      ))}
    </ul>
  );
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

  if (project.slug === "runway") {
    return <RunwayDetail project={project} next={next} />;
  }
  if (project.slug === "starlight-news") {
    return (
      <StarlightDetail project={project} previous={previous} next={next} />
    );
  }
  if (project.slug === "peek-pick") {
    return <PeekPickDetail project={project} previous={previous} next={next} />;
  }
  if (project.slug === "medical-monitoring") {
    return <MedicalDetail project={project} previous={previous} next={next} />;
  }
  if (project.slug === "roki") {
    return <RokiDetail project={project} previous={previous} next={next} />;
  }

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
        {brief.references && <ReferenceLinks links={brief.references} />}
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
        <SectionTitle>
          {brief.scope ? "내 담당 범위" : "수행 역할"}
        </SectionTitle>
        {brief.scope ? (
          <dl className="divide-y divide-border rounded-xl border border-border">
            {brief.scope.map((item) => (
              <div
                key={item.area}
                className="grid gap-2 p-4 sm:grid-cols-[7rem_1fr]"
              >
                <dt className="text-sm font-semibold">{item.area}</dt>
                <dd className="text-sm leading-relaxed text-muted-foreground">
                  {item.description}
                </dd>
              </div>
            ))}
          </dl>
        ) : (
          <ul className="flex list-disc flex-col gap-1.5 pl-5 text-muted-foreground marker:text-border">
            {brief.roles.map((role) => (
              <li key={role}>{role}</li>
            ))}
          </ul>
        )}
      </section>

      <section className="flex flex-col gap-3">
        <SectionTitle>핵심 문제 해결 사례</SectionTitle>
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
              <dl className="grid grid-cols-1 gap-x-4 gap-y-2 text-sm leading-relaxed sm:grid-cols-[4.5rem_1fr]">
                <dt className="font-semibold text-muted-foreground">문제</dt>
                <dd className="text-muted-foreground">{item.problem}</dd>
                {item.decision && (
                  <>
                    <dt className="mt-3 font-semibold">설계 이유</dt>
                    <dd className="sm:mt-3">{item.decision}</dd>
                  </>
                )}
                <dt className="mt-3 font-semibold">구현</dt>
                <dd className="flex flex-col gap-4 sm:mt-3">
                  <p>{item.solution}</p>
                  {item.flow && (
                    <ol
                      aria-label={`${item.title} 흐름`}
                      className="flex flex-col gap-2 rounded-lg bg-muted/60 p-3 sm:flex-row sm:flex-wrap"
                    >
                      {item.flow.map((step, i) => (
                        <li
                          key={step}
                          className="flex items-start gap-2 text-xs leading-relaxed"
                        >
                          <span className="font-mono text-muted-foreground">
                            0{i + 1}
                          </span>
                          <span>{step}</span>
                          {i < item.flow!.length - 1 && (
                            <span
                              aria-hidden="true"
                              className="hidden text-muted-foreground sm:inline"
                            >
                              →
                            </span>
                          )}
                        </li>
                      ))}
                    </ol>
                  )}
                  {item.steps && (
                    <ul className="flex list-disc flex-col gap-2 pl-4 text-muted-foreground">
                      {item.steps.map((step) => (
                        <li key={step}>{step}</li>
                      ))}
                    </ul>
                  )}
                </dd>
                {item.result && (
                  <>
                    <dt className="mt-3 font-semibold">구현 결과</dt>
                    <dd className="sm:mt-3">{item.result}</dd>
                  </>
                )}
                {item.verification && (
                  <>
                    <dt className="mt-3 font-semibold">검증 근거</dt>
                    <dd className="text-muted-foreground sm:mt-3">
                      {item.verification}
                    </dd>
                  </>
                )}
                {item.limitation && (
                  <>
                    <dt className="mt-3 font-semibold">한계</dt>
                    <dd className="text-muted-foreground sm:mt-3">
                      {item.limitation}
                    </dd>
                  </>
                )}
              </dl>
              {item.references && (
                <div className="mt-3 border-t border-border pt-3">
                  <ReferenceLinks links={item.references} />
                </div>
              )}
            </li>
          ))}
        </ol>
      </section>

      {brief.operations && (
        <section className="flex flex-col gap-3">
          <SectionTitle>백업 · 모니터링 운영 구성</SectionTitle>
          <div className="grid gap-3 sm:grid-cols-2">
            {brief.operations.map((item) => (
              <article
                key={item.title}
                className="rounded-xl border border-border p-4"
              >
                <h3 className="mb-2 text-sm font-semibold">{item.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </section>
      )}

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
