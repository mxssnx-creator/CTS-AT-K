import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: 'standalone',
  trailingSlash: true,
  skipTrailingSlashRedirect: true,
  reactStrictMode: false,
  compress: true,
  poweredByHeader: false,
  experimental: {
    disableOptimizedLoading: true,
    webpackBuildWorker: false,
  },
};

export default nextConfig;
