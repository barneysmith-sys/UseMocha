import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  async rewrites() {
    return [{ source: "/app", destination: "/app.html" }];
  },
  async redirects() {
    return [{ source: "/legal.html", destination: "/privacy", permanent: false }];
  },
};

export default nextConfig;
