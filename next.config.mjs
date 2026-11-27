/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // GitHub Pages 에 올릴 수 있도록 정적 파일(out/)로 내보냅니다.
  output: "export",
  // 하위 경로에 배포될 때만 값이 들어옵니다 (.github/workflows/deploy.yml).
  basePath: process.env.NEXT_PUBLIC_BASE_PATH || undefined,
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
