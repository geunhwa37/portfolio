import { ProjectAwards } from "@/components/project-awards";
/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  Database,
  Network,
} from "lucide-react";
import { DATA } from "@/data/resume";
import { asset } from "@/lib/base-path";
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
        <strong>기사 분석 · 그래프 · 추천</strong>
        <span>담당: 분석 파이프라인 구축 · FastAPI</span>
      </div>
      <div className="rw-services">
        <div>
          <strong>Spring Boot</strong>
          <small>기사 · 사용자 · 배치</small>
        </div>
        <ArrowRight size={16} className="rw-node-arrow" />
        <div style={{ borderColor: "var(--portfolio-accent)" }}>
          <strong>FastAPI</strong>
          <small>분석 조율 · 통합 · 추천</small>
        </div>
        <ArrowRight size={16} className="rw-node-arrow" />
        <div>
          <strong>AI Worker</strong>
          <small>분류 · KG · 임베딩</small>
        </div>
      </div>
      <div className="rw-data">
        <Database size={16} />
        <span>FastAPI ↔ Neo4j · 뉴스 지식 / 사용자 행동 그래프</span>
      </div>
      <div className="rw-ci">
        <Network size={19} />
        <div>
          <strong>
            기사 입력 → AI 분석 → 결과 검증 → Event·Story 통합 → 적재
          </strong>
          <p>사용자 행동 그래프 → 개인화 추천 → 가중치 평가</p>
        </div>
      </div>
      <figcaption>
        FastAPI는 AI Worker의 분석 결과를 받아 Neo4j에 반영합니다. Spring은
        Neo4j를 읽고, 그래프 쓰기는 FastAPI가 담당합니다.
      </figcaption>
    </figure>
  );
}

export function StarlightDetail({
  project,
  previous,
  next,
}: {
  project: Project;
  previous: Project | null;
  next: Project | null;
}) {
  const { brief } = project;
  const caseImages = [
    {
      src: "/projects/starlight/presentation-kg-merge.png",
      alt: "여러 기사에서 추출된 같은 사건을 병합하는 흐름",
      caption: "기사 간 사건 통합 · 팀 발표 자료",
    },
    {
      src: "/projects/starlight/presentation-holdout.png",
      alt: "소비 이력 일부를 정답으로 숨겨 추천을 평가하는 흐름",
      caption: "Holdout 추천 평가 · 팀 발표 자료",
    },
  ];
  return (
    <main className="runway-detail">
      <header className="rw-header">
        <Link className="rw-back" href="/projects">
          <ChevronLeft size={15} />
          프로젝트 목록
        </Link>
        <p className="rw-kicker">KNOWLEDGE GRAPH · NEWS RECOMMENDATION</p>
        <div className="rw-title-row">
          <h1>{project.title}</h1>
          <ProjectAwards slug={project.slug} />
        </div>
        <p className="rw-tagline">
          흩어진 뉴스를 사건의 맥락으로 연결하는 서비스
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
          기사 입력부터 AI 분석, 사건 통합, Neo4j 적재까지 이어지는 분석
          파이프라인을 구축했습니다. 사용자 행동 그래프를 기반으로 개인화 추천과
          가중치 평가 기능을 구현했습니다.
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
                  <dt>{index === 1 ? "결과·한계" : "결과"}</dt>
                  <dd>{item.result}</dd>
                </div>
              </dl>
              <figure className="mt-6">
                <img
                  src={asset(caseImages[index].src)}
                  alt={caseImages[index].alt}
                  loading="lazy"
                  className="h-auto w-full rounded-lg border border-border"
                />
                <figcaption className="mt-2 text-xs text-muted-foreground">
                  {caseImages[index].caption}
                </figcaption>
              </figure>
              {item.references && <References links={item.references} />}
            </article>
          ))}
        </div>
      </Section>
      <Section number="05" id="reliability" title="안정적인 분석·추천 처리">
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
