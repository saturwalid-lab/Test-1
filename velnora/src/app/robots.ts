import type { MetadataRoute } from "next";
import { site } from "@/config/site";

export const dynamic = "force-dynamic";
export default function robots(): MetadataRoute.Robots {
  const s = site();
  // Vor dem Start nicht per robots.txt sperren: Crawler müssen das noindex auf den Seiten lesen können.
  return { rules: { userAgent: "*", allow: "/", disallow: "/api/" }, ...(s.indexable ? { sitemap: `${s.url}/sitemap.xml` } : {}) };
}
