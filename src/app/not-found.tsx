import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-[50vh] flex-col items-start justify-center gap-4">
      <p className="font-mono text-sm text-muted-foreground">404</p>
      <h1 className="text-2xl font-semibold tracking-tight">
        페이지를 찾을 수 없습니다
      </h1>
      <p className="text-muted-foreground">
        주소가 바뀌었거나 없는 페이지입니다.
      </p>
      <Link
        href="/"
        className="rounded-lg border border-border px-3 py-1.5 text-sm font-medium transition-colors hover:bg-accent/50"
      >
        홈으로 가기
      </Link>
    </main>
  );
}
