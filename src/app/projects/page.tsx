import { ProjectList } from "@/components/project-list";
import type { Metadata } from "next";

const description =
  "프로젝트마다 개요, 사용 기술, 수행 역할, 문제 해결 사례를 정리했습니다.";

export const metadata: Metadata = {
  title: "프로젝트",
  description,
  openGraph: { title: "프로젝트", description },
};

export default function ProjectsPage() {
  return (
    <main className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <h1 className="text-2xl font-semibold tracking-tight">프로젝트</h1>
        <p className="text-sm text-muted-foreground">{description}</p>
      </div>
      <ProjectList />
    </main>
  );
}
