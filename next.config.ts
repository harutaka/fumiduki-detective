import type { NextConfig } from "next";

// GitHub Pages（https://harutaka.github.io/fumiduki-detective/）向けに静的エクスポートする
const nextConfig: NextConfig = {
  output: "export",
  basePath: "/fumiduki-detective",
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
