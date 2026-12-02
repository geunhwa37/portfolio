import { ProjectAwards } from "@/components/project-awards";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  Database,
  Network,
} from "lucide-react";
import { DATA } from "@/data/resume";
import { ProjectMedia } from "@/components/project-media";

type Project = (typeof DATA.projects)[number];

function References({
  links,
}: {
  links: readonly { label: string; url: string }[];
}) {
  return (
    <ul className="rw-reference-links">
      {links.map((link) => (
        <li key={link.url}>
          <a href={link.url} target="_blank" rel="noopener noreferrer">
            {link.label}
            <ArrowUpRight size={14} />
          </a>
        </li>
      ))}
    </ul>
  );
}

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
        <strong>로봇 제어 · 실시간 관제</strong>
        <span>담당: Spring Boot 백엔드 · 로봇 연동</span>
      </div>
      <div className="rw-services">
        <div>
          <strong>관제 웹</strong>
          <small>JWT · REST / SSE</small>
        </div>
        <ArrowRight size={16} className="rw-node-arrow" />
        <div style={{ borderColor: "var(--portfolio-accent)" }}>
          <strong>Spring Boot</strong>
          <small>인증 · 순찰 · 이벤트</small>
        </div>
        <ArrowRight size={16} className="rw-node-arrow" />
        <div>
          <strong>Jetson 로봇</strong>
          <small>MQTT · 로봇 토큰 REST</small>
        </div>
      </div>
      <div className="rw-data">
        <Database size={16} />
        <span>MySQL · 로봇 / 순찰 / 탐지 이벤트 / 알림 이력</span>
      </div>
      <div className="rw-ci">
        <Network size={19} />
        <div>
          <strong>관제 요청 → MQTT 명령 → 로봇 ACK → 순찰 상태 반영</strong>
          <p>위치·상태 / 탐지 이벤트 → 서버 저장 → SSE 관제 갱신</p>
        </div>
      </div>
      <figcaption>
        로봇의 주행·탐지는 IoT·AI 파트가 담당합니다. 백엔드는 명령과 응답을
        연결하고 순찰 이력, 탐지 이벤트, 관리자 접근 권한을 관리합니다.
      </figcaption>
    </figure>
  );
}

export function RokiDetail({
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
        <p className="rw-kicker">ROBOT CONTROL · REAL-TIME MONITORING</p>
        <div className="rw-title-row">
          <h1>{project.title}</h1>
          <ProjectAwards slug={project.slug} />
        </div>
        <p className="rw-tagline">
          로봇의 순찰과 관리자의 대응을 연결하는 관제 서비스
        </p>
        <dl className="rw-meta">
          {[
            { label: "기간", value: project.dates },
            { label: "팀 구성", value: project.team },
            { label: "담당", value: project.role },
          ].map((item) => (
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
          로봇·순찰·탐지 이벤트 API와 MQTT 연동을 맡았습니다. 관제 웹의 요청을
          로봇 명령으로 전달하고, 로봇의 응답과 텔레메트리를 서버 상태에
          반영했습니다.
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
              {item.references && <References links={item.references} />}
            </article>
          ))}
        </div>
      </Section>
      <Section number="05" id="reliability" title="연결 장애와 외부 알림 처리">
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
        <div className="rw-reflection">
          <p>{brief.reflection?.result}</p>
          <p>{brief.reflection?.learning}</p>
          <p className="rw-improvement">
            <strong>개선할 점</strong>
            {brief.reflection?.improvement}
          </p>
        </div>
      </Section>
      <Section number="07" id="references" title="관련 자료">
        <References links={brief.references ?? []} />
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
