import type { NextConfig } from "next";

// GitHub Pages serves this project from /tom-smyth-mentoring, not the domain
// root, so static assets and links need that prefix in the Pages build.
const isGithubPages = process.env.GITHUB_PAGES === "true";
const repoBasePath = "/tom-smyth-mentoring";

const nextConfig: NextConfig = {
  ...(isGithubPages && {
    basePath: repoBasePath,
    assetPrefix: repoBasePath,
  }),
  output: isGithubPages ? "export" : undefined,
  images: {
    unoptimized: isGithubPages,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "picsum.photos",
        port: "",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;
