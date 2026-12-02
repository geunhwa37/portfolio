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
        <strong>다국어 상품 탐색 · AI 상담</strong>
        <span>검색·챗봇 중심 구조</span>
      </div>
      <div className="rw-services">
        <div><strong>React</strong><small>검색 · 챗봇 · 포인트 · 지도</small></div>
        <ArrowRight size={16} className="rw-node-arrow" />
        <div style={{ borderColor: "var(--portfolio-accent)" }}>
          <strong>Spring Boot</strong><small>검색 API · Spring AI</small>
        </div>
        <ArrowRight size={16} className="rw-node-arrow" />
        <div><strong>검색 · 문맥 조회</strong><small>ES · BM25 / HNSW / RRF</small></div>
      </div>
      <div className="rw-data">
        <Database size={16} />
        <span>PostgreSQL · 상품 / 포인트 / FAQ 원본 데이터</span>
      </div>
      <div className="rw-ci">
        <Network size={19} />
        <div>
          <strong>검색어 → 언어별 인덱스 → 가중치·필터 → 상품 목록</strong>
          <p>상담 질문 → Hybrid Search → RRF → 근거 기반 답변 → 출처 검증</p>
        </div>
      </div>
      <figcaption>상품 원본은 PostgreSQL에 유지하고, 상품 목록과 RAG의 키워드·벡터 검색은 Elasticsearch에서 처리합니다.</figcaption>
    </figure>
  );
}

export function PeekPickDetail({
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
        <p className="rw-kicker">MULTILINGUAL SEARCH · SHOPPING ASSISTANT</p>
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
                {item.verification && <div><dt>검증</dt><dd>{item.verification}</dd></div>}
                {item.limitation && <div><dt>한계</dt><dd>{item.limitation}</dd></div>}
              </dl>
              {item.comparison && (
                <figure className="mt-5 overflow-hidden rounded-xl border border-border">
                  <figcaption className="border-b border-border px-4 py-3 text-sm font-medium">{item.comparison.caption}</figcaption>
                  <div className="overflow-x-auto">
                    <table className="w-full min-w-[310px] text-left text-xs sm:text-sm">
                      <thead className="bg-muted/50"><tr>{item.comparison.columns.map(column => <th key={column} scope="col" className="px-3 py-3 font-medium">{column}</th>)}</tr></thead>
                      <tbody>{item.comparison.rows.map(row => <tr key={row[0]} className="border-t border-border">{row.map((cell, index) => index === 0 ? <th key={index} scope="row" className="px-3 py-3 font-medium">{cell}</th> : <td key={index} className="px-3 py-3 tabular-nums">{cell}</td>)}</tr>)}</tbody>
                    </table>
                  </div>
                  <p className="border-t border-border px-4 py-3 text-xs leading-relaxed text-muted-foreground">{item.comparison.note}</p>
                </figure>
              )}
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
      <Section number="05" id="reflection" title="결과와 회고">
        <div className="rw-reflection">
          <p>{brief.reflection?.result}</p>
          <p>{brief.reflection?.learning}</p>
          <p className="rw-improvement">
            <strong>개선할 점</strong>
            {brief.reflection?.improvement}
          </p>
        </div>
      </Section>
      <Section number="06" id="references" title="관련 자료">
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
