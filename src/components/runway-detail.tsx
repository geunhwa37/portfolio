import { ProjectAwards } from "@/components/project-awards";
import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  Database,
  GitBranch,
  Server,
  Smartphone,
  Watch,
} from "lucide-react";
import { DATA } from "@/data/resume";
import { asset } from "@/lib/base-path";
import { ProjectMedia } from "@/components/project-media";

type Project = (typeof DATA.projects)[number];
type Reference = { label: string; url: string };

function References({ links }: { links: readonly Reference[] }) {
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
      <div className="rw-clients">
        <div>
          <Smartphone size={23} />
          <strong>모바일</strong>
          <span>러닝 계획 · 기록</span>
        </div>
        <span className="rw-connection">↔</span>
        <div>
          <Watch size={23} />
          <strong>Galaxy Watch</strong>
          <span>운동 측정 · 코칭</span>
        </div>
      </div>
      <div className="rw-architecture-arrow">
        <ArrowDown size={18} />
        <span>API · 데이터 연동</span>
      </div>
      <div className="rw-server-group">
        <div className="rw-server-label">
          <Server size={17} />
          <strong>EC2 · Docker Compose</strong>
          <span>담당: 서버 실행 환경 · 배포 · 운영</span>
        </div>
        <div className="rw-services">
          <div>
            <strong>Nginx</strong>
            <small>요청 전달</small>
          </div>
          <ArrowRight size={16} className="rw-node-arrow" />
          <div>
            <strong>Backend</strong>
            <small>서비스 API</small>
          </div>
          <ArrowRight size={16} className="rw-node-arrow" />
          <div>
            <strong>AI · Route</strong>
            <small>심박 · 페이스 · 코스</small>
          </div>
        </div>
        <div className="rw-data">
          <Database size={16} />
          <span>PostgreSQL / PostGIS · Redis</span>
        </div>
      </div>
      <div className="rw-ci">
        <GitBranch size={19} />
        <div>
          <strong>GitLab → Jenkins → 영역별 검사 · 빌드</strong>
          <p>서버 서비스 배포 · 복구 / 모바일 · 워치 APK 보관</p>
        </div>
      </div>
      <figcaption>
        서비스 연결을 요약한 구성도입니다. 서버 실행 환경과 CI/CD·운영을
        담당했습니다.
      </figcaption>
    </figure>
  );
}

export function RunwayDetail({
  project,
  next,
}: {
  project: Project;
  next: Project | null;
}) {
  const { brief } = project;
  const related: Reference[] = [
    ...(brief.references ?? []),
    {
      label: "발표자료",
      url: "https://lab.ssafy.com/s15-final/S15P31E105/-/blob/master/docs/assets/readme/RunWay-presentation.pptx",
    },
    { label: "소개 영상", url: asset(project.video!) },
  ];
  return (
    <main className="runway-detail">
      <header className="rw-header">
        <Link className="rw-back" href="/projects">
          <ChevronLeft size={15} />
          프로젝트 목록
        </Link>
        <p className="rw-kicker">MOBILE · WATCH RUNNING SERVICE</p>
        <div className="rw-title-row">
          <h1>RunWay</h1>
          <ProjectAwards slug={project.slug} />
        </div>
        <p className="rw-tagline">{project.tagline}</p>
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
        <a
          href={asset(project.video!)}
          target="_blank"
          rel="noopener noreferrer"
          className="rw-inline-link"
        >
          소개 영상 보기 <ArrowUpRight size={14} />
        </a>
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
                  <dt>{index === 1 ? "검증·한계" : "결과"}</dt>
                  <dd>{item.result}</dd>
                </div>
              </dl>
              {item.references && <References links={item.references} />}
            </article>
          ))}
        </div>
      </Section>
      <Section number="05" id="operations" title="운영 구성">
        <div className="rw-operation-list">
          {brief.operations?.map((item) => (
            <article key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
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
        <References links={related} />
      </Section>
      {next && (
        <Link className="rw-next" href={`/projects/${next.slug}`}>
          <span>
            다음 프로젝트<strong>{next.title}</strong>
          </span>
          <ArrowRight size={22} />
        </Link>
      )}
    </main>
  );
}
