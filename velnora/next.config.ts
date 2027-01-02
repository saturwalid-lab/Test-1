import type { NextConfig } from "next";
import { routeKeys, routes } from "./src/lib/routes.ts";

const differing = routeKeys.filter((k) => routes[k].de !== routes[k].en);

const config: NextConfig = {
  output: "standalone",
  outputFileTracingRoot: import.meta.dirname,
  poweredByHeader: false,
  reactStrictMode: true,
  images: { formats: ["image/avif", "image/webp"], deviceSizes: [390, 640, 828, 1080, 1440, 1920] },
  async redirects() {
    return [
      { source: "/de", destination: "/", permanent: true },
      { source: "/de/:path*", destination: "/:path*", permanent: true },
      // Interne (deutsche) Pfade unter /en auf die englische Adresse ziehen
      ...differing.map((k) => ({ source: `/en/${routes[k].de}`, destination: `/en/${routes[k].en}`, permanent: true })),
    ];
  },
  async rewrites() {
    return [
      ...differing.map((k) => ({ source: `/en/${routes[k].en}`, destination: `/en/${routes[k].de}` })),
      { source: "/", destination: "/de" },
      { source: "/:path((?!en(?:/|$)|de(?:/|$)|api/|_next/|brand/).*)", destination: "/de/:path" },
    ];
  },
  async headers() {
    // Gilt für alle Antworten; CSP und HSTS setzt src/proxy.ts pro Anfrage.
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()",
          },
        ],
      },
      { source: "/brand/:path*", headers: [{ key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" }] },
    ];
  },
};
export default config;
