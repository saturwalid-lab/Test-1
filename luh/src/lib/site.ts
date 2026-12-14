/**
 * Zentrale Konfiguration der Designstudie.
 *
 * Standard ist der Vorschau-Modus: Alle Seiten tragen "noindex, nofollow",
 * die robots.txt sperrt alles, es gibt keine Canonical-URL.
 * Erst mit SITE_ENV=production UND einer echten SITE_URL wird die Seite
 * indexierbar. Die Domain der LUH darf dabei nicht verwendet werden.
 */

const rawEnv = process.env.SITE_ENV ?? "preview";
const rawUrl = (process.env.SITE_URL ?? "").trim().replace(/\/+$/, "");

export const isProduction = rawEnv === "production";

if (isProduction) {
  if (!/^https:\/\/[^\s/]+\.[^\s/]+/.test(rawUrl)) {
    throw new Error(
      "SITE_ENV=production verlangt eine echte SITE_URL (https://…). " +
        "Siehe .env.production.example und README.",
    );
  }
  if (/(^|\.)uni-hannover\.de$/i.test(new URL(rawUrl).hostname)) {
    throw new Error(
      "SITE_URL darf nicht auf die Domain der Leibniz Universität Hannover zeigen – " +
        "die Designstudie ist kein offizielles Angebot.",
    );
  }
}

/** Basis-URL für Canonicals/Sitemap. In der Vorschau nur localhost. */
export const siteUrl = isProduction ? rawUrl : "http://localhost:3000";

export const siteName = "Leibniz Universität Hannover – Website-Konzept";

export const conceptNotice =
  "Inoffizielles Website-Konzept zur Leibniz Universität Hannover";

/** Offizielle Website – Quelle für alle verbindlichen Informationen. */
export const officialUrl = "https://www.uni-hannover.de/";

/**
 * Offizielle Studiengangsseite Wirtschaftsingenieurwesen B.Sc.
 *
 * Bewusst leer: Die genaue URL konnte während der Erstellung nicht geprüft
 * werden (die offizielle Website war aus der Arbeitsumgebung nicht erreichbar).
 * Sobald die URL im Browser verifiziert ist, hier eintragen – die Seiten
 * verlinken dann automatisch direkt dorthin.
 */
export const wiingProgramUrl: string | null = null;

/** Alle öffentlichen Routen – Basis für Navigation und sitemap.xml. */
export const mainNav = [
  { href: "/studium/", label: "Studium" },
  { href: "/forschung/", label: "Forschung" },
  { href: "/campus/", label: "Campus" },
  { href: "/ueber-die-luh/", label: "Über die LUH" },
] as const;

export const legalNav = [
  { href: "/impressum/", label: "Impressum" },
  { href: "/datenschutz/", label: "Datenschutz" },
] as const;

export const sitemapRoutes = ["/", ...mainNav.map((n) => n.href), ...legalNav.map((n) => n.href)];
