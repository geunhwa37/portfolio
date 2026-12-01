"use client";
/* eslint-disable @next/next/no-img-element */
import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import {
  ArrowDown,
  ArrowUpRight,
  Check,
  Copy,
  GitBranch,
  Server,
  ShieldCheck,
  Workflow,
} from "lucide-react";
import Link from "next/link";
import Markdown from "react-markdown";
import { DATA } from "@/data/resume";
import { asset } from "@/lib/base-path";

const stages = [
  {
    name: "COMMIT",
    title: "변경된 영역부터 확인합니다.",
    body: "RunWay에서는 다섯 영역의 변경을 판별해 필요한 검사만 실행하도록 CI를 구성했습니다.",
    icon: GitBranch,
  },
  {
    name: "BUILD",
    title: "각 영역에 맞는 빌드 환경.",
    body: "빌드 도구가 다른 영역을 위해 전용 에이전트를 분리하고, 영역별 검사 결과를 MR에서 확인할 수 있게 했습니다.",
    icon: Workflow,
  },
  {
    name: "DEPLOY",
    title: "교체 전후의 상태를 확인합니다.",
    body: "Docker Compose로 이미지를 교체하고 readiness 검사를 거쳐 새 버전이 준비되었는지 확인합니다.",
    icon: Server,
  },
  {
    name: "RECOVER",
    title: "실패한 다음까지 설계합니다.",
    body: "상태 검사를 통과하지 못하면 이전 이미지로 복구합니다. 백업도 임시 컨테이너에 실제로 복원해 검증했습니다.",
    icon: ShieldCheck,
  },
];

export default function Page() {
  const [stage, setStage] = useState(0);
  const [selected, setSelected] = useState("runway");
  const [filter, setFilter] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const reduceMotion = useReducedMotion();
  const project = DATA.projects.find((item) => item.slug === selected)!;
  const matches = (technology: string, technologies: readonly string[]) =>
    technologies.some((item) =>
      item.toLowerCase().includes(technology.split(" (")[0].toLowerCase()),
    );
  const visibleProjects = DATA.projects.filter(
    (item) => !filter || matches(filter, item.technologies),
  );
  const chooseSkill = (skill: string) => {
    const next = filter === skill ? null : skill;
    setFilter(next);
    const match = DATA.projects.find(
      (item) => !next || matches(next, item.technologies),
    );
    if (match) setSelected(match.slug);
    document
      .getElementById("projects")
      ?.scrollIntoView({ behavior: reduceMotion ? "instant" : "smooth" });
  };
  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(DATA.contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${DATA.contact.email}`;
    }
  };
  const reveal = {
    initial: { opacity: 0, y: reduceMotion ? 0 : 24 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.12 },
    transition: { duration: reduceMotion ? 0 : 0.6 },
  };

  return (
    <main className="portfolio-home">
      <section className="pf-hero pf-container" id="hero">
        <div className="pf-hero-meta">
          <span>
            <i /> BACKEND & INFRASTRUCTURE
          </span>
          <span>API → DELIVERY → OPERATIONS</span>
        </div>
        <motion.div {...reveal} className="pf-hero-copy">
          <p className="pf-eyebrow">이근화 · DEVELOPER PORTFOLIO</p>
          <h1>
            Built to run.
            <br />
            <span>Ready for</span>
            <br className="pf-mobile-break" />
            <span> what’s next.</span>
          </h1>
          <div className="pf-hero-bottom">
            <p>
              코드가 서비스가 되는 과정.
              <br />
              API부터 배포, 그리고 안정적인 운영까지 만듭니다.
            </p>
            <a className="pf-round-link" href="#projects">
              프로젝트 살펴보기 <ArrowDown size={18} />
            </a>
          </div>
        </motion.div>
        <div className="pf-pipeline" aria-label="RunWay 배포 파이프라인 탐색">
          <div className="pf-pipeline-top">
            <span>HOW I BUILD / RUNWAY</span>
            <span>단계를 눌러 살펴보세요 ↗</span>
          </div>
          <div className="pf-stage-track">
            {stages.map((item, i) => (
              <button
                key={item.name}
                type="button"
                aria-pressed={stage === i}
                onClick={() => setStage(i)}
                className={stage === i ? "is-active" : ""}
              >
                <item.icon size={21} />
                <span>{item.name}</span>
                <small>0{i + 1}</small>
              </button>
            ))}
          </div>
          <div className="pf-stage-detail" aria-live="polite">
            <span className="pf-stage-number">0{stage + 1}</span>
            <div>
              <h2>{stages[stage].title}</h2>
              <p>{stages[stage].body}</p>
            </div>
            <ArrowUpRight className="pf-stage-arrow" />
          </div>
        </div>
        <div className="pf-scroll-note">
          <span>SCROLL TO EXPLORE</span>
          <ArrowDown size={14} />
          <span>01 — 05</span>
        </div>
      </section>
      <section id="about" className="pf-about pf-container pf-section">
        <motion.div {...reveal} className="pf-section-heading">
          <p className="pf-eyebrow">01 / ABOUT ME</p>
          <h2>
            작동하게 만들고,
            <br />
            <span>계속 작동하게 만듭니다.</span>
          </h2>
        </motion.div>
        <motion.div {...reveal} className="pf-about-body">
          <div className="pf-about-intro">
            <span className="pf-monogram">
              GH<span>↗</span>
            </span>
            <p>{DATA.description}</p>
          </div>
          <div className="pf-about-summary">
            <Markdown>{DATA.summary}</Markdown>
          </div>
          <div className="pf-principles">
            <span>
              01 <b>Build</b> API와 데이터 흐름
            </span>
            <span>
              02 <b>Connect</b> 서비스와 시스템 연결
            </span>
            <span>
              03 <b>Operate</b> 배포와 복구, 운영
            </span>
          </div>
        </motion.div>
      </section>
      <section id="skills" className="pf-container pf-section pf-skills">
        <motion.div {...reveal} className="pf-section-heading">
          <p className="pf-eyebrow">02 / MY TOOLKIT</p>
          <h2>
            문제에 맞는 도구를
            <br />
            <span>선택합니다.</span>
          </h2>
          <p className="pf-section-desc">
            기술을 누르면 관련 프로젝트로 연결됩니다.
          </p>
        </motion.div>
        <div className="pf-skill-groups">
          {DATA.skills.map((group, i) => (
            <div key={group.category} className="pf-skill-row">
              <div>
                <span className="pf-eyebrow">0{i + 1}</span>
                <h3>{group.category}</h3>
              </div>
              <div>
                {group.items.map((skill) => (
                  <button
                    key={skill}
                    aria-pressed={filter === skill}
                    onClick={() => chooseSkill(skill)}
                  >
                    {skill}
                    <ArrowUpRight size={14} />
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
      <section id="projects" className="pf-work pf-section">
        <div className="pf-container">
          <motion.div {...reveal} className="pf-work-heading">
            <div>
              <p className="pf-eyebrow">03 / SELECTED WORK</p>
              <h2>
                직접 만든 것들<span className="pf-blue">.</span>
              </h2>
            </div>
            <p>
              각 프로젝트에서 맡았던 역할과
              <br />
              해결한 문제를 소개합니다.
            </p>
          </motion.div>
          {filter && (
            <div className="pf-filter-status" aria-live="polite">
              <span>
                {filter}를 사용한 프로젝트 · {visibleProjects.length}개
              </span>
              <button onClick={() => setFilter(null)}>필터 해제 ×</button>
            </div>
          )}
          <div
            className="pf-project-tabs"
            role="group"
            aria-label="프로젝트 선택"
          >
            {visibleProjects.map((item) => (
              <button
                key={item.slug}
                aria-pressed={selected === item.slug}
                onClick={() => setSelected(item.slug)}
                className={selected === item.slug ? "is-active" : ""}
              >
                <span>0{DATA.projects.indexOf(item) + 1}</span>
                {item.title}
                <ArrowUpRight size={19} />
              </button>
            ))}
          </div>
          {visibleProjects.length === 0 ? (
            <div className="pf-empty">
            이 기술이 명시된 프로젝트가 없습니다. 다른 기술을 선택해 살펴보세요.
              <button onClick={() => setFilter(null)}>
                모든 프로젝트 보기 ↗
              </button>
            </div>
          ) : (
            <motion.article
              key={project.slug}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: reduceMotion ? 0 : 0.3 }}
              className={`pf-project pf-project-${project.slug}`}
            >
              <Link
                href={`/projects/${project.slug}`}
                className="pf-project-visual"
                aria-label={`${project.title} 프로젝트 상세 보기`}
              >
                <div className="pf-project-visual-top">
                  <span>{project.role}</span>
                  <ArrowUpRight size={22} />
                </div>
                <div className="pf-project-images">
                  {project.brief.layout === "phones" ? (
                    project.brief.images
                      .slice(0, 3)
                      .map((image, i) => (
                        <img
                          key={image.src}
                          src={asset(image.src)}
                          alt={image.alt}
                          loading="lazy"
                          className={`pf-phone pf-phone-${i}`}
                        />
                      ))
                  ) : (
                    <img
                      src={asset(project.brief.cover)}
                      alt={project.tagline}
                      loading="lazy"
                      className="pf-desktop-image"
                    />
                  )}
                </div>
                <span className="pf-visual-caption">
                  {project.title.toUpperCase()} / {project.dates}
                </span>
              </Link>
              <div className="pf-project-copy">
                <p className="pf-eyebrow">
                  {project.dates} · {project.team} 팀 프로젝트
                </p>
                <h3>{project.title}</h3>
                <p className="pf-project-tagline">{project.tagline}</p>
                <p className="pf-project-overview">{project.brief.overview}</p>
                <div className="pf-tech-tags">
                  {project.technologies.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>
                <div className="pf-project-stats">
                  {project.brief.stats.slice(0, 2).map((stat) => (
                    <div key={stat.label}>
                      <strong>{stat.value}</strong>
                      <span>{stat.label}</span>
                    </div>
                  ))}
                </div>
                <Link
                  className="pf-primary-link"
                  href={`/projects/${project.slug}`}
                >
                  역할과 문제 해결 과정 보기 <ArrowUpRight size={18} />
                </Link>
              </div>
            </motion.article>
          )}
        </div>
      </section>
      <section id="education" className="pf-container pf-section pf-education">
        <motion.div {...reveal}>
          <p className="pf-eyebrow">04 / EDUCATION</p>
          <h2>
            배우고, 만들고,
            <br />
            <span>다시 배웁니다.</span>
          </h2>
        </motion.div>
        <div>
          {DATA.education.map((item) => (
            <div className="pf-education-row" key={item.school}>
              <span>{item.period || "EDUCATION"}</span>
              <h3>{item.school}</h3>
              {item.degree && <p>{item.degree}</p>}
            </div>
          ))}
        </div>
      </section>
      <section id="contact" className="pf-contact">
        <div className="pf-container">
          <p className="pf-eyebrow">05 / WHAT’S NEXT?</p>
          <h2>
            다음 이야기를
            <br />
            함께 만들어가요<span>↗</span>
          </h2>
          <div className="pf-contact-bottom">
            <a href={`mailto:${DATA.contact.email}`}>
              {DATA.contact.email}
              <ArrowUpRight />
            </a>
            <button onClick={copyEmail} aria-label="이메일 주소 복사">
              {copied ? <Check size={18} /> : <Copy size={18} />}
              <span aria-live="polite">
                {copied ? "복사했어요" : "이메일 복사"}
              </span>
            </button>
            <a
              href={DATA.contact.social.GitHub.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub <ArrowUpRight size={18} />
            </a>
            <Link href="/print">
              PDF / 이력서 <ArrowUpRight size={18} />
            </Link>
          </div>
          <footer>
            <span>© {new Date().getFullYear()} GEUNHWA LEE</span>
            <a href="#hero">BACK TO TOP ↑</a>
            <span>BUILT WITH PURPOSE.</span>
          </footer>
        </div>
      </section>
    </main>
  );
}
