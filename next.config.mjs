/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // GitHub Pages 에 올릴 수 있도록 정적 파일(out/)로 내보냅니다.
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
