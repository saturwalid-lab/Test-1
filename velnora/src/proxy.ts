import { NextResponse, type NextRequest } from "next/server";
import { href, LANGS, routeKeys } from "./lib/routes";

const known = new Set(LANGS.flatMap((l) => routeKeys.map((k) => href(l, k))));

/** Strikte Content Security Policy mit Nonce je Anfrage; HSTS nur nach bewusster Aktivierung. */
export function proxy(request: NextRequest) {
  const nonce = btoa(crypto.randomUUID());
  const dev = process.env.NODE_ENV === "development";
  const https = process.env.SITE_URL?.startsWith("https://") ?? false;
  const csp = [
    "default-src 'self'",
    `script-src 'self' 'nonce-${nonce}' 'strict-dynamic'${dev ? " 'unsafe-eval'" : ""}`,
    // Stylesheets nur von uns; style-Attribute (CSS-Variablen für Grafiken) sind erlaubt.
    `style-src 'self' ${dev ? "'unsafe-inline'" : `'nonce-${nonce}'`}`,
    "style-src-attr 'unsafe-inline'",
    "img-src 'self' data:",
    "font-src 'self'",
    "connect-src 'self'",
    "manifest-src 'self'",
    "object-src 'none'",
    "frame-src 'none'",
    "frame-ancestors 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    ...(https && !dev ? ["upgrade-insecure-requests"] : []),
  ].join("; ");

  const headers = new Headers(request.headers);
  headers.set("x-nonce", nonce);
  headers.set("x-pathname", request.nextUrl.pathname);
  headers.set("Content-Security-Policy", csp);
  // Unbekannte Adressen beantwortet [...rest] als fertig gerenderte Seite; der Status kommt von hier.
  const path = request.nextUrl.pathname;
  const missing = !path.startsWith("/api/") && !known.has(path);
  const res = NextResponse.next({ request: { headers }, ...(missing && { status: 404 }) });
  res.headers.set("Content-Security-Policy", csp);
  if (process.env.ENABLE_HSTS === "true") {
    res.headers.set("Strict-Transport-Security", "max-age=31536000; includeSubDomains");
  }
  return res;
}

export const config = {
  matcher: [{ source: "/((?!_next/static|_next/image|brand/|.*\\.(?:png|svg|ico|webp|avif|txt|xml|webmanifest)$).*)" }],
};
