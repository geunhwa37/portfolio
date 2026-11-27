import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ProjectList } from "@/components/project-list";
import { DATA } from "@/data/resume";
import { asset } from "@/lib/base-path";
import Markdown from "react-markdown";

const stripProtocol = (url: string) => url.replace(/^https?:\/\//, "");

function SectionTitle({ children }: { children: React.ReactNode }) {
  return <h2 className="text-xl font-bold">{children}</h2>;
}

export default function Page() {
  const github = DATA.contact.social.GitHub?.url;

  return (
    <main className="flex min-h-dvh flex-col gap-12">
      <section
        id="hero"
        className="flex flex-col justify-between gap-6 md:flex-row md:items-center"
      >
        <div className="order-2 flex flex-col gap-3 md:order-1">
          <p className="text-sm font-medium text-muted-foreground">{DATA.role}</p>
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            안녕하세요, {DATA.name}입니다
          </h1>
          <p className="max-w-[520px] text-muted-foreground text-pretty md:text-lg">
            {DATA.description}
          </p>
        </div>
        <Avatar className="order-1 size-24 flex-none rounded-full border md:order-2 md:size-28">
          {DATA.avatarUrl ? (
            <AvatarImage alt={DATA.name} src={asset(DATA.avatarUrl)} />
          ) : null}
          <AvatarFallback className="text-xl font-semibold text-muted-foreground">
            {DATA.initials}
          </AvatarFallback>
        </Avatar>
      </section>

      <section id="about" className="flex flex-col gap-3">
        <SectionTitle>About</SectionTitle>
        <div className="prose max-w-full text-pretty font-sans leading-relaxed text-muted-foreground dark:prose-invert">
          <Markdown>{DATA.summary}</Markdown>
        </div>
      </section>

      <section id="skills" className="flex flex-col gap-3">
        <SectionTitle>Skills</SectionTitle>
        <dl className="flex flex-col divide-y divide-border rounded-xl border border-border">
          {DATA.skills.map((group) => (
            <div
              key={group.category}
              className="flex flex-col gap-1 px-4 py-2.5 text-sm sm:flex-row sm:gap-4"
            >
              <dt className="flex-none font-semibold sm:w-24">{group.category}</dt>
              <dd className="flex-1 text-muted-foreground">
                {group.items.join(" · ")}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section id="projects" className="flex flex-col gap-3">
        <SectionTitle>Projects</SectionTitle>
        <ProjectList />
      </section>

      <section id="education" className="flex flex-col gap-3">
        <SectionTitle>Education</SectionTitle>
        <ul className="flex flex-col gap-3">
          {DATA.education.map((education) => (
            <li
              key={education.school}
              className="flex items-start justify-between gap-4"
            >
              <div className="flex flex-col gap-0.5">
                <p className="font-semibold leading-snug">{education.school}</p>
                {education.degree && (
                  <p className="text-sm text-muted-foreground">
                    {education.degree}
                  </p>
                )}
              </div>
              {education.period && (
                <p className="flex-none pt-0.5 text-xs tabular-nums text-muted-foreground">
                  {education.period}
                </p>
              )}
            </li>
          ))}
        </ul>
      </section>

      <section id="contact" className="flex flex-col gap-3">
        <SectionTitle>Contact</SectionTitle>
        <ul className="flex flex-col gap-1.5 text-sm">
          <li className="flex gap-4">
            <span className="w-24 flex-none font-semibold">Email</span>
            <a
              href={`mailto:${DATA.contact.email}`}
              className="text-muted-foreground underline underline-offset-4 hover:text-foreground"
            >
              {DATA.contact.email}
            </a>
          </li>
          {github && (
            <li className="flex gap-4">
              <span className="w-24 flex-none font-semibold">GitHub</span>
              <a
                href={github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground underline underline-offset-4 hover:text-foreground"
              >
                {stripProtocol(github)}
              </a>
            </li>
          )}
        </ul>
      </section>
    </main>
  );
}
