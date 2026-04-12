import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: 'standalone',
  trailingSlash: true,
  skipTrailingSlashRedirect: true,
  experimental: {
    disableOptimizedLoading: true,
  },
};

export default nextConfig;
