import type { NextConfig } from "next";

const repoName = process.env.NEXT_PUBLIC_BASE_PATH || "";

const nextConfig: NextConfig = {
  output: "export",
  basePath: repoName ? `/${repoName.replace(/^\/+|\/+$ /g, "")}` : "",
  assetPrefix: repoName ? `/${repoName.replace(/^\/+|\/+$ /g, "")}/` : "",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
