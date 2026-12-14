import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { RevealObserver } from "@/components/RevealObserver";
import { isProduction, siteName, siteUrl } from "@/lib/site";

/**
 * Läuft vor dem ersten Rendern: markiert JS und entscheidet, ob der Hero
 * eine Scroll-Strecke für die Kamerafahrt bekommt (verhindert Layoutsprünge).
 */
const headScript = `(function(d){var r=d.documentElement;r.classList.add('js');try{var q=new URLSearchParams(location.search).get('3d');var n=navigator;var m=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;var weak=(n.connection&&n.connection.saveData)||(n.deviceMemory&&n.deviceMemory<=2)||(n.hardwareConcurrency&&n.hardwareConcurrency<=2);if(q!=='0'&&!m&&window.WebGLRenderingContext&&(q==='1'||!weak))r.classList.add('hero-motion');}catch(e){}})(document)`;

export const metadata: Metadata = {
  ...(isProduction ? { metadataBase: new URL(siteUrl) } : {}),
  title: { default: siteName, template: "%s | LUH – Website-Konzept" },
  applicationName: siteName,
  // Vorschau ist grundsätzlich nicht indexierbar.
  robots: isProduction
    ? { index: true, follow: true }
    : { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } },
  formatDetection: { telephone: false, email: false, address: false },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#faf8f4",
  colorScheme: "light",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="de" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: headScript }} />
      </head>
      <body>
        <a className="skip-link" href="#inhalt">Zum Inhalt springen</a>
        <Header />
        <main id="inhalt" tabIndex={-1}>
          {children}
        </main>
        <Footer />
        <RevealObserver />
      </body>
    </html>
  );
}
