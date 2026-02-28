import type { NextConfig } from "next";

// When building for GitHub Pages (GITHUB_ACTIONS=true),
// we export a fully static site. The /api/send route is
// removed by the CI workflow before building.
const isGithubPages = process.env.GITHUB_ACTIONS === "true";

const nextConfig: NextConfig = {
  output: isGithubPages ? "export" : undefined,
  // Repo name = fizjoJAsio → served at https://maciek0321.github.io/fizjoJAsio/
  basePath: isGithubPages ? "/fizjoJAsio" : "",
  assetPrefix: isGithubPages ? "/fizjoJAsio/" : "",
  images: {
    // next/image optimisation requires a server; disable for static export
    unoptimized: isGithubPages ? true : false,
  },
  typescript: {
    ignoreBuildErrors: false,
  },
};

export default nextConfig;
