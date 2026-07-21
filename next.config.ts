import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  devIndicators: false,
  experimental: {
    devtoolSegmentExplorer: false
  },
  outputFileTracingRoot: process.cwd(),
  poweredByHeader: false
};

export default nextConfig;
