import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { headers } from "next/headers";
import { notFound } from "next/navigation";
import { Suspense, type ReactNode } from "react";
import "../globals.css";
import { Footer } from "@/components/footer";
import { VelaLauncher } from "@/components/vela/launcher";
import { isLang } from "@/lib/routes";
import { site } from "@/config/site";
import { ui } from "@/content/ui";
import { velaLinks } from "@/lib/vela/links";
import { velaMode } from "@/lib/vela/config";

const font = localFont({
  src: "../../fonts/instrument-sans-latin-wght-normal.woff2",
  weight: "400 700",
  display: "swap",
  variable: "--font-instrument",
  adjustFontFallback: "Arial",
});

export const generateMetadata = (): Metadata => ({
  metadataBase: new URL(site().url),
  applicationName: "VELNORA",
  formatDetection: { telephone: false, email: false, address: false },
  appleWebApp: { title: "VELNORA", statusBarStyle: "default" },
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F7F8FA" },
    { media: "(prefers-color-scheme: dark)", color: "#101216" },
  ],
};

// Setzt das Farbschema vor dem ersten Zeichnen.
const themeScript = `(function(){var t;try{t=localStorage.getItem("theme")}catch(e){}document.documentElement.dataset.theme=t==="dark"||t==="light"?t:matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"})()`;

export default async function Layout({ children, params }: { children: ReactNode; params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const nonce = (await headers()).get("x-nonce") ?? undefined;
  const t = ui(lang);
  return (
    <html lang={lang} className={font.variable} suppressHydrationWarning>
      <body>
        <script nonce={nonce} suppressHydrationWarning dangerouslySetInnerHTML={{ __html: themeScript }} />
        <a href="#inhalt" className="btn btn-primary fixed top-3 left-3 z-50 -translate-y-24 focus:translate-y-0">{t.skip}</a>
        {children}
        {/* Suspense ohne Wartezustand: React hydriert diese Teile in eigenen, kurzen Aufgaben. */}
        <Suspense><Footer lang={lang} /></Suspense>
        <VelaLauncher t={t.vela} lang={lang} mode={velaMode()} links={velaLinks(lang)} />
      </body>
    </html>
  );
}
