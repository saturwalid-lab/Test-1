import type { NextConfig } from "next";

/**
 * Statischer Export: Jede Seite wird beim Build als fertiges HTML vorgerendert
 * (out/). Das ist gut für Indexierung, Barrierefreiheit und einfaches Hosting.
 */
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  reactStrictMode: true,
  poweredByHeader: false,
  images: { unoptimized: true },
};

export default nextConfig;
