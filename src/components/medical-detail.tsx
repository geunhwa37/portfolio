import { ProjectAwards } from "@/components/project-awards";
import Link from "next/link";
import {
  ArrowRight,
  ChevronLeft,
  Database,
  Network,
} from "lucide-react";
import { DATA } from "@/data/resume";
import { ProjectMedia } from "@/components/project-media";

type Project = (typeof DATA.projects)[number];

function Section({
  number,
  id,
  title,
  children,
}: {
  number: string;
  id: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="rw-section">
      <div className="rw-section-title">
        <span>{number}</span>
        <h2>{title}</h2>
      </div>
      {children}
    </section>
  );
}

function Architecture() {
  return (
    <figure className="rw-architecture">
      <div className="rw-server-label">
        <Network size={18} />
        <strong>의료광고 영상 분석</strong>
        <span>영상 수집 → 표준화 → 병원별 분석</span>
      </div>
      <div className="rw-services">
        <div><strong>YouTube 영상</strong><small>Data API · Scheduler</small></div>
        <ArrowRight size={16} className="rw-node-arrow" />
        <div style={{ borderColor: "var(--portfolio-accent)" }}>
          <strong>STT · 용어 보정</strong><small>Whisper · N-gram · pg_trgm</small>
        </div>
        <ArrowRight size={16} className="rw-node-arrow" />
        <div><strong>병원별 모니터링</strong><small>집계 · 문맥 요약 · 트렌드</small></div>
      </div>
      <div className="rw-data">
        <Database size={16} />
        <span>PostgreSQL · KCD / HIRA 사전 · 원본 STT / 영상 ID · 분석 결과</span>
      </div>
      <div className="rw-ci">
        <Network size={19} />
        <div>
          <strong>표준 의료용어 탐지 + 병원 식별 → 병원별 관심 치료법 집계</strong>
          <p>탐지 문장과 주변 문맥 → GPT-4o-mini 요약 → 근거 영상과 함께 제공</p>
        </div>
      </div>
      <figcaption>
        모니터링 지표는 담당자가 검토할 병원의 우선순위를 정하는 데 사용합니다.
        의료 키워드의 전체 증가 추이는 별도의 트렌드 분석으로 제공합니다.
      </figcaption>
    </figure>
  );
}

export function MedicalDetail({
  project,
  previous,
  next,
}: {
  project: Project;
  previous: Project | null;
  next: Project | null;
}) {
  const { brief } = project;
  return (
    <main className="runway-detail">
      <header className="rw-header">
        <Link className="rw-back" href="/projects">
          <ChevronLeft size={15} />
          프로젝트 목록
        </Link>
        <p className="rw-kicker">MEDICAL VIDEO ANALYSIS · MONITORING</p>
        <div className="rw-title-row">
          <h1>{project.title}</h1>
          <ProjectAwards slug={project.slug} />
        </div>
        <p className="rw-tagline">
          {project.tagline}
        </p>
        <dl className="rw-meta">
          {[
            { label: "기간", value: project.dates },
            { label: "팀 구성", value: project.team },
            { label: "담당", value: project.role },
          ].filter((item) => item.value).map((item) => (
            <div key={item.label}>
              <dt>{item.label}</dt>
              <dd>{item.value}</dd>
            </div>
          ))}
        </dl>
      </header>
      <Section number="01" id="service" title="서비스 소개">
        <p className="rw-body">{brief.overview}</p>
        <ProjectMedia project={project} />
      </Section>
      <Section number="02" id="architecture" title="전체 구조와 담당 범위">
        <p className="rw-body">
          현업 인터뷰를 통해 분석 기준을 구체화하고, 영상 수집부터 의료용어 보정,
          병원별 집계와 대시보드로 이어지는 분석 파이프라인을 맡았습니다.
        </p>
        <Architecture />
        <dl className="rw-scope">
          {brief.scope?.map((item) => (
            <div key={item.area}>
              <dt>{item.area}</dt>
              <dd>{item.description}</dd>
            </div>
          ))}
        </dl>
      </Section>
      <Section number="03" id="technology" title="사용 기술">
        <dl className="rw-technology">
          {brief.technologyUsage?.map((item) => (
            <div key={item.tools}>
              <dt>{item.tools}</dt>
              <dd>{item.purpose}</dd>
            </div>
          ))}
        </dl>
      </Section>
      <Section number="04" id="cases" title="핵심 문제 해결">
        <div className="rw-case-list">
          {brief.cases.map((item, index) => (
            <article className="rw-case" key={item.title}>
              <h3>
                <span>0{index + 1}</span>
                {item.title}
              </h3>
              <dl>
                <div>
                  <dt>문제</dt>
                  <dd>{item.problem}</dd>
                </div>
                <div>
                  <dt>해결</dt>
                  <dd>{item.solution}</dd>
                </div>
                <div>
                  <dt>결과</dt>
                  <dd>{item.result}</dd>
                </div>
              </dl>
              {item.flow && (
                <ol
                  aria-label={`${item.title} 흐름`}
                  className="mt-5 flex flex-wrap gap-2"
                >
                  {item.flow.map((step, stepIndex) => (
                    <li
                      key={step}
                      className="rounded-lg border border-border px-3 py-2 text-xs text-muted-foreground"
                    >
                      <span className="mr-2 font-mono">0{stepIndex + 1}</span>
                      {step}
                    </li>
                  ))}
                </ol>
              )}
            </article>
          ))}
        </div>
      </Section>
      <Section number="05" id="analysis" title="분석 기준과 결과 활용">
        <div className="rw-reflection">
          {brief.operations?.map((item) => (
            <div key={item.title}>
              <h3 className="mb-1 text-sm font-semibold">{item.title}</h3>
              <p>{item.description}</p>
            </div>
          ))}
        </div>
      </Section>
      <Section number="06" id="reflection" title="결과와 회고">
        <dl className="mb-6 grid gap-3 sm:grid-cols-3">
          {brief.stats.map((stat) => (
            <div key={stat.label} className="rounded-xl border border-border p-4">
              <dt className="text-xs leading-relaxed text-muted-foreground">{stat.label}</dt>
              <dd className="mt-2 text-xl font-semibold">{stat.value}</dd>
            </div>
          ))}
        </dl>
        <div className="rw-reflection">
          <p>{brief.reflection?.result}</p>
          <p>{brief.reflection?.learning}</p>
          <p className="rw-improvement">
            <strong>개선할 점</strong>
            {brief.reflection?.improvement}
          </p>
        </div>
      </Section>
      <nav
        className="flex flex-col gap-3 sm:flex-row"
        aria-label="다른 프로젝트"
      >
        {previous && (
          <Link className="rw-next flex-1" href={`/projects/${previous.slug}`}>
            <span>
              이전 프로젝트<strong>{previous.title}</strong>
            </span>
            <ArrowRight className="rotate-180" size={20} />
          </Link>
        )}
        {next && (
          <Link className="rw-next flex-1" href={`/projects/${next.slug}`}>
            <span>
              다음 프로젝트<strong>{next.title}</strong>
            </span>
            <ArrowRight size={20} />
          </Link>
        )}
      </nav>
    </main>
  );
}
