import Link from "next/link";
import { BrandMark } from "./BrandMark";
import { conceptNotice, legalNav, mainNav, officialUrl } from "@/lib/site";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <BrandMark size={36} />
          <p className="footer-notice">
            <strong>{conceptNotice}.</strong> Diese Designstudie wird nicht von der Leibniz Universität
            Hannover betrieben und ist kein offizielles Angebot. Verbindliche Informationen finden Sie
            ausschließlich auf{" "}
            <a href={officialUrl} target="_blank" rel="noopener noreferrer">
              uni-hannover.de<span className="sr-only"> (externer Link, öffnet in neuem Tab)</span>
            </a>
            .
          </p>
        </div>
        <nav aria-label="Bereiche" className="footer-nav">
          <h2 className="footer-heading">Bereiche</h2>
          <ul>
            <li><Link href="/">Startseite</Link></li>
            {mainNav.map((n) => (
              <li key={n.href}><Link href={n.href}>{n.label}</Link></li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Rechtliches" className="footer-nav">
          <h2 className="footer-heading">Rechtliches</h2>
          <ul>
            {legalNav.map((n) => (
              <li key={n.href}><Link href={n.href}>{n.label}</Link></li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="container footer-base">
        <p>Eigenes Design und eigenes, vereinfachtes 3D-Modell des Welfenschlosses. Ohne Tracking, ohne Cookies, ohne externe Schriftarten.</p>
      </div>
    </footer>
  );
}
