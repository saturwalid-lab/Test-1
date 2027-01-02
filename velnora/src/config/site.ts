import "server-only";

/**
 * Unternehmensdaten. Alles, was nicht gesetzt ist, wird auf der Website NICHT angezeigt
 * (bzw. im Impressum deutlich als Platzhalter markiert). Nichts hier erfinden.
 */
const v = (name: string) => process.env[name]?.trim() || undefined;
const url = (name: string) => {
  const s = v(name);
  return s && /^https:\/\//.test(s) ? s : undefined;
};

export function site() {
  return {
    name: "VELNORA",
    suffix: "Digital Technologies",
    city: "Hannover",
    url: (v("SITE_URL") ?? "http://localhost:3000").replace(/\/$/, ""),
    indexable: v("SITE_INDEXABLE") === "true",
    legalName: v("LEGAL_NAME"),
    representative: v("LEGAL_REPRESENTATIVE"),
    street: v("LEGAL_STREET"),
    zip: v("LEGAL_ZIP"),
    register: v("LEGAL_REGISTER"),
    vatId: v("LEGAL_VAT_ID"),
    hostingProvider: v("LEGAL_HOSTING_PROVIDER"),
    email: v("CONTACT_EMAIL"),
    phone: v("CONTACT_PHONE"),
    bookingUrl: url("BOOKING_URL"),
    whatsappUrl: url("WHATSAPP_URL"),
    social: [
      { name: "LinkedIn", url: url("SOCIAL_LINKEDIN") },
      { name: "Instagram", url: url("SOCIAL_INSTAGRAM") },
      { name: "GitHub", url: url("SOCIAL_GITHUB") },
    ].filter((s): s is { name: string; url: string } => Boolean(s.url)),
  };
}
