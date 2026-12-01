/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import Markdown from "react-markdown";
import { DATA } from "@/data/resume";
import { ProjectMedia } from "@/components/project-media";
import { asset } from "@/lib/base-path";

/**
 * PDF 저장용 페이지. 표지 1쪽 + 프로젝트마다 1쪽으로 구성합니다.
 * 내용은 src/data/resume.tsx 의 각 프로젝트 `brief` 에서 고칩니다.
 * 브라우저에서 /print 를 열고 Ctrl+P → "PDF로 저장"을 누르면 됩니다.
 */
export const metadata: Metadata = {
  title: "포트폴리오 (PDF용)",
  robots: { index: false, follow: false },
};

type Project = (typeof DATA.projects)[number];

const stripProtocol = (url: string) => url.replace(/^https?:\/\//, "");

function Label({ children }: { children: React.ReactNode }) {
  return (
    <h3 className="text-[0.7rem] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
      {children}
    </h3>
  );
}

function ProjectPage({ project, index }: { project: Project; index: number }) {
  const { brief } = project;

  return (
    <article className="break-before-page mt-12 flex flex-col gap-4 border-t border-border pt-12 print:mt-0 print:border-0 print:pt-0">
      <header className="flex items-end justify-between gap-4 border-b-2 border-foreground pb-3">
        <div className="flex flex-col gap-1">
          <p className="text-[0.7rem] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
            Project {String(index + 1).padStart(2, "0")}
          </p>
          <h2 className="text-3xl font-semibold tracking-tight leading-none">
            {project.title}
          </h2>
          <p className="text-sm text-muted-foreground">{project.tagline}</p>
        </div>
        <dl className="flex flex-none gap-5 text-right">
          {[
            { label: "기간", value: project.dates },
            { label: "인원", value: project.team },
            { label: "역할", value: project.role },
          ]
            .filter((item) => item.value)
            .map((item) => (
              <div key={item.label} className="flex flex-col gap-0.5">
                <dt className="text-[0.7rem] text-muted-foreground">
                  {item.label}
                </dt>
                <dd className="text-sm font-semibold">{item.value}</dd>
              </div>
            ))}
        </dl>
      </header>

      <ProjectMedia project={project} />

      <ul className="grid grid-cols-3 gap-2">
        {brief.stats.map((stat) => (
          <li
            key={stat.label}
            className="flex flex-col gap-0.5 rounded-lg bg-muted px-3 py-2"
          >
            <span className="text-xl font-semibold tracking-tight tabular-nums">
              {stat.value}
            </span>
            <span className="text-xs text-muted-foreground">{stat.label}</span>
          </li>
        ))}
      </ul>

      <section className="flex flex-col gap-1.5">
        <Label>프로젝트 개요</Label>
        <p className="text-sm leading-relaxed text-pretty">{brief.overview}</p>
      </section>

      <div className="grid grid-cols-5 gap-5">
        <section className="col-span-2 flex flex-col gap-1.5">
          <Label>사용 기술</Label>
          <ul className="flex flex-wrap gap-1">
            {project.technologies.map((tech) => (
              <li
                key={tech}
                className="rounded-md border border-border px-1.5 py-0.5 text-xs font-medium"
              >
                {tech}
              </li>
            ))}
          </ul>
        </section>
        <section className="col-span-3 flex flex-col gap-1.5">
          <Label>수행 역할</Label>
          <ul className="flex flex-col gap-0.5 text-sm">
            {brief.roles.map((role) => (
              <li key={role} className="flex gap-2">
                <span className="text-muted-foreground" aria-hidden>
                  ·
                </span>
                {role}
              </li>
            ))}
          </ul>
        </section>
      </div>

      <section className="flex flex-col gap-2">
        <Label>문제 해결 사례</Label>
        <ol className="flex flex-col gap-2">
          {brief.cases.map((item, caseIndex) => (
            <li
              key={item.title}
              className="break-inside-avoid rounded-lg border border-border px-3 py-2.5"
            >
              <p className="text-sm font-semibold">
                <span className="mr-2 font-mono text-xs text-muted-foreground">
                  {String(caseIndex + 1).padStart(2, "0")}
                </span>
                {item.title}
              </p>
              <dl className="mt-1.5 grid grid-cols-[2.5rem_1fr] gap-x-2 gap-y-1 text-sm leading-relaxed">
                <dt className="font-semibold text-muted-foreground">문제</dt>
                <dd className="text-muted-foreground">{item.problem}</dd>
                <dt className="font-semibold">해결</dt>
                <dd>{item.solution}</dd>
              </dl>
            </li>
          ))}
        </ol>
      </section>

      {brief.flow && brief.layout !== "side" && (
        <section className="flex flex-col gap-1.5">
          <Label>배포 흐름</Label>
          <ol className="flex flex-wrap items-center gap-x-1.5 gap-y-1 text-xs">
            {brief.flow.map((step, stepIndex) => (
              <li key={step} className="flex items-center gap-1.5">
                {stepIndex > 0 && (
                  <span className="text-muted-foreground" aria-hidden>
                    →
                  </span>
                )}
                <span className="rounded-md border border-border px-1.5 py-0.5 font-medium">
                  {step}
                </span>
              </li>
            ))}
          </ol>
        </section>
      )}
    </article>
  );
}

export default function PrintPage() {
  const github = DATA.contact.social.GitHub?.url;

  return (
    <main className="flex flex-col">
      <p className="print:hidden mb-8 rounded-lg border border-border bg-muted/50 px-4 py-3 text-sm text-muted-foreground">
        PDF 저장용 페이지입니다. <kbd className="font-mono">Ctrl + P</kbd>를
        누르고 대상을 &quot;PDF로 저장&quot;으로 선택하세요.
      </p>

      <section className="flex flex-col gap-6">
        <header className="flex flex-col gap-3 border-b-2 border-foreground pb-5">
          <p className="text-[0.7rem] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
            Portfolio · {DATA.role}
          </p>
          <h1 className="text-5xl font-semibold tracking-tight leading-none">
            {DATA.name}
          </h1>
          <p className="max-w-xl text-lg text-muted-foreground text-pretty">
            {DATA.description}
          </p>
          <ul className="flex flex-wrap gap-x-6 gap-y-1 pt-1 text-sm">
            <li>
              <span className="text-muted-foreground">Email </span>
              <a href={`mailto:${DATA.contact.email}`} className="font-medium">
                {DATA.contact.email}
              </a>
            </li>
            {github && (
              <li>
                <span className="text-muted-foreground">GitHub </span>
                <a href={github} className="font-medium">
                  {stripProtocol(github)}
                </a>
              </li>
            )}
          </ul>
        </header>

        <section className="flex flex-col gap-2">
          <Label>About</Label>
          <div className="prose max-w-full text-sm text-pretty font-sans leading-relaxed text-muted-foreground">
            <Markdown
              components={{
                // 문서 안에서는 이동할 수 없으므로 내부 링크는 글자만 남깁니다.
                a: ({ children }) => (
                  <span className="font-medium text-foreground">
                    {children}
                  </span>
                ),
              }}
            >
              {DATA.summary}
            </Markdown>
          </div>
        </section>

        <section className="flex flex-col gap-2.5">
          <Label>Projects</Label>
          <ol className="grid grid-cols-3 gap-3">
            {DATA.projects.map((project, index) => (
              <li
                key={project.slug}
                className="flex flex-col overflow-hidden rounded-xl border border-border"
              >
                <div className="relative aspect-[2/1] border-b border-border bg-muted">
                  <img
                    src={asset(project.brief.cover)}
                    alt={project.brief.images[0].alt}
                    className="absolute inset-0 size-full object-cover object-top"
                  />
                </div>
                <div className="flex flex-1 flex-col gap-1 p-3">
                  <p className="font-semibold leading-tight">
                    <span className="mr-1.5 font-mono text-[0.7rem] font-normal text-muted-foreground">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    {project.title}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {project.tagline}
                  </p>
                  <p className="mt-auto pt-2 text-xs font-medium">
                    {project.role}
                  </p>
                  <p className="text-xs text-muted-foreground tabular-nums">
                    {[project.dates, project.team].filter(Boolean).join(" · ")}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="flex flex-col gap-2">
          <Label>Skills</Label>
          <dl className="flex flex-col divide-y divide-border rounded-xl border border-border">
            {DATA.skills.map((group) => (
              <div
                key={group.category}
                className="flex gap-4 px-3 py-1.5 text-sm"
              >
                <dt className="w-24 flex-none font-semibold">
                  {group.category}
                </dt>
                <dd className="flex-1 text-muted-foreground">
                  {group.items.join(" · ")}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="flex flex-col gap-2">
          <Label>Education</Label>
          <ul className="flex flex-col gap-1.5 text-sm">
            {DATA.education.map((education) => (
              <li
                key={education.school}
                className="flex items-baseline justify-between gap-4"
              >
                <p>
                  <span className="font-semibold">{education.school}</span>
                  {education.degree && (
                    <span className="ml-2 text-muted-foreground">
                      {education.degree}
                    </span>
                  )}
                </p>
                {education.period && (
                  <p className="flex-none text-xs tabular-nums text-muted-foreground">
                    {education.period}
                  </p>
                )}
              </li>
            ))}
          </ul>
        </section>
      </section>

      {DATA.projects.map((project, index) => (
        <ProjectPage key={project.slug} project={project} index={index} />
      ))}
    </main>
  );
}
