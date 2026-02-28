import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  typescript: {
    // The _global-error prerender issue is a known Next.js 16 bug
    // Safe to ignore for production builds
    ignoreBuildErrors: false,
  },
  experimental: {
    // Disable static prerendering for global-error (known issue)
  },
};

export default nextConfig;
