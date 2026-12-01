"use client";
/* eslint-disable @next/next/no-img-element */
import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import {
  ArrowUpRight,
  ChevronDown,
  Github,
  Mail,
  FileText,
  Code2,
  Database,
  Container,
  Coffee,
  Network,
  Terminal,
  Workflow,
  Cloud,
  Layers,
  ShieldCheck,
  Radio,
  Activity,
  GraduationCap,
  Trophy,
  Check,
  Copy,
} from "lucide-react";
import Link from "next/link";
import Markdown from "react-markdown";
import { DATA } from "@/data/resume";
import { asset } from "@/lib/base-path";

function SkillIcon({ name }: { name: string }) {
  const Icon = /Java|JUnit/.test(name)
    ? Coffee
    : /SQL|Neo4j|Redis|Flyway/.test(name)
      ? Database
      : /Docker/.test(name)
        ? Container
        : /Jenkins|GitLab/.test(name)
          ? Workflow
          : /AWS/.test(name)
            ? Cloud
            : /MQTT|SSE|Nginx/.test(name)
              ? Network
              : /JWT/.test(name)
                ? ShieldCheck
                : /Prometheus|Grafana|Loki/.test(name)
                  ? Activity
                  : /Python|FastAPI|pytest/.test(name)
                    ? Terminal
                    : /JPA/.test(name)
                      ? Layers
                      : /Jira/.test(name)
                        ? Radio
                        : Code2;
  return <Icon size={25} strokeWidth={1.8} aria-hidden="true" />;
}

function SocialLinks() {
  return (
    <div className="social-links">
      <a
        href={DATA.contact.social.GitHub.url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="GitHub 프로필"
        title="GitHub"
      >
        <Github />
      </a>
      <a
        href={`mailto:${DATA.contact.email}`}
        aria-label="이메일 보내기"
        title={DATA.contact.email}
      >
        <Mail />
      </a>
      <Link href="/print" aria-label="PDF 이력서" title="PDF 이력서">
        <FileText />
      </Link>
    </div>
  );
}

export default function Page() {
  const reduceMotion = useReducedMotion();
  const [typed, setTyped] = useState(0);
  const [filter, setFilter] = useState<string | null>(null);
  const [expanded, setExpanded] = useState<string[]>([]);
  const [copied, setCopied] = useState(false);
  const sentence = "서비스가 계속 작동하는 방법을 고민합니다.";
  useEffect(() => {
    if (reduceMotion) return;
    let count = 0;
    const timer = setInterval(() => {
      count += 1;
      setTyped(count);
      if (count >= sentence.length) clearInterval(timer);
    }, 95);
    return () => clearInterval(timer);
  }, [reduceMotion, sentence.length]);
  const reveal = {
    initial: { opacity: 0, y: reduceMotion ? 0 : 24 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.1 },
    transition: { duration: reduceMotion ? 0 : 0.65 },
  };
  const projects = DATA.projects.filter(
    (project) =>
      !filter ||
      project.technologies.some((technology) =>
        technology.toLowerCase().includes(filter.split(" (")[0].toLowerCase()),
      ),
  );
  const chooseSkill = (skill: string) => {
    setFilter(filter === skill ? null : skill);
    document
      .getElementById("projects")
      ?.scrollIntoView({ behavior: reduceMotion ? "instant" : "smooth" });
  };
  const toggleProject = (slug: string) =>
    setExpanded((items) =>
      items.includes(slug)
        ? items.filter((item) => item !== slug)
        : [...items, slug],
    );
  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(DATA.contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${DATA.contact.email}`;
    }
  };
  return (
    <main className="portfolio-home">
      <section id="hero" className="intro-hero">
        <div className="hero-wordfield" aria-hidden="true">
          <span>DEVELOPER</span>
          <span>INFRA</span>
          <span>API</span>
          <span>BACKEND</span>
        </div>
        <motion.div {...reveal} className="intro-identity">
          <p className="gradient-text">Backend & Infra Developer</p>
          <h1>{DATA.name}</h1>
          <div className="intro-contact">
            <span>CONTACT</span>
            <SocialLinks />
          </div>
        </motion.div>
        <a href="#about" className="intro-scroll" aria-label="소개로 내려가기">
          <ChevronDown size={25} />
        </a>
      </section>
      <section id="about" className="intro-about content-container">
        <motion.div {...reveal}>
          <h2 aria-label={sentence}>
            <span aria-hidden="true">
              {reduceMotion ? sentence : sentence.slice(0, typed)}
              <i className="typing-cursor" />
            </span>
          </h2>
          <p>{DATA.description}</p>
          <div className="about-summary">
            <Markdown>{DATA.summary}</Markdown>
          </div>
        </motion.div>
      </section>
      <section
        id="skills"
        className="skills-section content-container section-space"
      >
        <motion.h2 {...reveal} className="section-title">
          Skills
        </motion.h2>
        <div className="skill-columns">
          {DATA.skills.map((group) => (
            <div className="skill-column" key={group.category}>
              <h3>{group.category}</h3>
              <ul>
                {group.items.map((skill) => (
                  <li key={skill}>
                    <button
                      onClick={() => chooseSkill(skill)}
                      aria-pressed={filter === skill}
                      title={`${skill} 관련 프로젝트 보기`}
                    >
                      <SkillIcon name={skill} />
                      <span>{skill}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
      <section
        id="projects"
        className="projects-section content-container section-space"
      >
        <motion.h2 {...reveal} className="section-title">
          Projects
        </motion.h2>
        {filter && (
          <div className="project-filter" aria-live="polite">
            <span>
              {filter} · {projects.length}개 프로젝트
            </span>
            <button onClick={() => setFilter(null)}>전체 보기 ×</button>
          </div>
        )}
        <div className="project-stack">
          {projects.map((project) => {
            const open = expanded.includes(project.slug);
            return (
              <article className="project-card" key={project.slug}>
                <div className="project-card-main">
                  <div className="project-card-copy">
                    <h3>
                      {project.title}
                      <span> — {project.tagline}</span>
                    </h3>
                    {project.dates && (
                      <p className="project-date">{project.dates}</p>
                    )}
                    <div className="project-labels">
                      <span># {project.role}</span>
                      {project.team && (
                        <span># {project.team} 팀 프로젝트</span>
                      )}
                    </div>
                    <p className="project-short">{project.brief.roles[0]}</p>
                    <div className="project-tools">
                      {project.technologies.slice(0, 5).join(" · ")}
                    </div>
                    <div className="project-actions">
                      <button
                        onClick={() => toggleProject(project.slug)}
                        aria-expanded={open}
                        aria-controls={`detail-${project.slug}`}
                      >
                        {open ? "접기" : "자세히 보기"}
                        <ChevronDown
                          size={16}
                          className={open ? "is-rotated" : ""}
                        />
                      </button>
                      <Link href={`/projects/${project.slug}`}>
                        프로젝트 페이지 <ArrowUpRight size={15} />
                      </Link>
                    </div>
                  </div>
                  <Link
                    href={`/projects/${project.slug}`}
                    className={`project-card-image project-image-${project.brief.layout}`}
                    aria-label={`${project.title} 상세 페이지`}
                  >
                    <img
                      src={asset(project.brief.cover)}
                      alt={project.brief.images[0].alt}
                      loading="lazy"
                    />
                    {project.brief.layout === "phones" && (
                      <img
                        src={asset(project.brief.images[1].src)}
                        alt={project.brief.images[1].alt}
                        loading="lazy"
                      />
                    )}
                  </Link>
                </div>
                <div
                  id={`detail-${project.slug}`}
                  hidden={!open}
                  className="project-card-details"
                >
                  <p className="project-overview">{project.brief.overview}</p>
                  <div className="project-detail-stats">
                    {project.brief.stats.map((stat) => (
                      <div key={stat.label}>
                        <strong>{stat.value}</strong>
                        <span>{stat.label}</span>
                      </div>
                    ))}
                  </div>
                  <h4>담당한 일</h4>
                  <ul>
                    {project.brief.roles.map((role) => (
                      <li key={role}>{role}</li>
                    ))}
                  </ul>
                  <h4>문제 해결</h4>
                  <div className="project-cases">
                    {project.brief.cases.map((item) => (
                      <div key={item.title}>
                        <h5>{item.title}</h5>
                        <p>
                          <b>문제</b>
                          {item.problem}
                        </p>
                        <p>
                          <b>해결</b>
                          {item.solution}
                        </p>
                      </div>
                    ))}
                  </div>
                  <Link
                    className="detail-page-link"
                    href={`/projects/${project.slug}`}
                  >
                    전체 내용과 화면 보기 <ArrowUpRight size={16} />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
        {projects.length === 0 && (
          <div className="projects-empty">
            <p>이 기술이 명시된 프로젝트가 없습니다.</p>
            <button onClick={() => setFilter(null)}>모든 프로젝트 보기</button>
          </div>
        )}
      </section>
      <section
        id="awards"
        className="awards-section content-container section-space"
      >
        <motion.h2 {...reveal} className="section-title">
          Awards
        </motion.h2>
        <div className="awards-list">
          {DATA.awards.map((award) => (
            <article key={award.title} className="award-item">
              <span className="award-icon">
                <Trophy size={25} aria-hidden="true" />
              </span>
              <div className="award-copy">
                <h3>{award.title}</h3>
                <p>{award.organization}</p>
              </div>
              {award.date && <span className="award-date">{award.date}</span>}
            </article>
          ))}
        </div>
      </section>
      <section
        id="education"
        className="education-section content-container section-space"
      >
        <motion.h2 {...reveal} className="section-title">
          Education
        </motion.h2>
        <div className="education-list">
          {DATA.education.map((item) => (
            <div className="education-item" key={item.school}>
              <span className="education-icon">
                <GraduationCap size={28} />
              </span>
              <div>
                <h3>{item.school}</h3>
                {item.period && (
                  <p className="education-period">{item.period}</p>
                )}
                {item.degree && <p>{item.degree}</p>}
              </div>
            </div>
          ))}
        </div>
      </section>
      <footer id="contact" className="portfolio-footer">
        <div className="content-container">
          <p>© {new Date().getFullYear()} GEUNHWA. All rights reserved.</p>
          <div className="footer-contact">
            <SocialLinks />
            <a href={`mailto:${DATA.contact.email}`}>{DATA.contact.email}</a>
            <button onClick={copyEmail} aria-label="이메일 복사">
              {copied ? <Check size={15} /> : <Copy size={15} />}
              <span aria-live="polite">{copied ? "복사했어요" : "복사"}</span>
            </button>
          </div>
        </div>
      </footer>
    </main>
  );
}
