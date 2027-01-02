import type { Metadata } from "next";
import { Gap, LegalBody } from "@/components/legal";
import { Page, PageHead } from "@/components/page";
import { site } from "@/config/site";
import { ui } from "@/content/ui";
import type { LangProps } from "@/lib/page";
import { pageMeta } from "@/lib/seo";

export async function generateMetadata({ params }: LangProps): Promise<Metadata> {
  const { lang } = await params;
  return pageMeta(lang, "imprint", ui(lang).nav.imprint, lang === "de" ? "Anbieterkennzeichnung von VELNORA Digital Technologies, Hannover." : "Provider identification for VELNORA Digital Technologies, Hannover.");
}

export default async function Imprint({ params }: LangProps) {
  const { lang } = await params;
  const de = lang === "de";
  const s = site();
  const or = (v: string | undefined, d: string, e: string) => v ?? <Gap>{de ? d : e}</Gap>;
  const title = ui(lang).nav.imprint;
  return (
    <Page lang={lang} route="imprint" cta={false}>
      <PageHead lang={lang} title={title} trail={[{ key: "imprint", label: title }]} />
      <LegalBody
        note={de ? "Entwurf. Nicht anwaltlich geprüft. Gelb markierte Angaben müssen vor der Veröffentlichung ergänzt werden." : "Draft. Not reviewed by a lawyer. Details marked in yellow must be completed before publication. The German version prevails."}
        sections={[
          { h: de ? "Angaben gemäß § 5 DDG" : "Information under Section 5 DDG (German Digital Services Act)", c: <p>{or(s.legalName, "Vollständiger Name bzw. Firma mit Rechtsform", "Full name or company name with legal form")}<br />VELNORA Digital Technologies<br />{or(s.street, "Straße und Hausnummer", "Street and number")}<br />{or(s.zip, "PLZ", "Postcode")} Hannover<br />{de ? "Deutschland" : "Germany"}</p> },
          { h: de ? "Vertreten durch" : "Represented by", c: <p>{or(s.representative, "Vertretungsberechtigte Person, falls juristische Person", "Authorised representative, if a legal entity")}</p> },
          { h: de ? "Kontakt" : "Contact", c: <p>{de ? "E-Mail" : "Email"}: {s.email ? <a href={`mailto:${s.email}`}>{s.email}</a> : <Gap>{de ? "E-Mail-Adresse" : "email address"}</Gap>}<br />{de ? "Telefon" : "Phone"}: {or(s.phone, "Telefonnummer oder gleichwertiger schneller Kontaktweg", "phone number or an equally fast contact route")}</p> },
          { h: de ? "Registereintrag" : "Register entry", c: <p>{or(s.register, "Registergericht und Nummer, falls eingetragen, sonst Abschnitt entfernen", "Court and number if registered, otherwise remove this section")}</p> },
          { h: de ? "Umsatzsteuer-ID" : "VAT ID", c: <p>{or(s.vatId, "USt-IdNr. gemäß § 27a UStG, falls vorhanden, sonst Abschnitt entfernen", "VAT ID under Section 27a UStG if available, otherwise remove this section")}</p> },
          { h: de ? "Redaktionell verantwortlich gemäß § 18 Abs. 2 MStV" : "Responsible for editorial content under Section 18(2) MStV", c: <p>{or(s.representative ?? s.legalName, "Name und Anschrift der verantwortlichen Person", "Name and address of the person responsible")}</p> },
          { h: de ? "Verbraucherstreitbeilegung" : "Consumer dispute resolution", c: <p><Gap>{de ? "Erklärung nach § 36 VSBG prüfen und ergänzen: Bereitschaft oder Nichtbereitschaft zur Teilnahme an einem Streitbeilegungsverfahren" : "Review and add the statement under Section 36 VSBG on participation in dispute resolution"}</Gap></p> },
          { h: de ? "Schrift und Symbole" : "Type and icons", c: <p>{de ? "Instrument Sans, SIL Open Font License 1.1. Symbole: Lucide, ISC-Lizenz." : "Instrument Sans, SIL Open Font License 1.1. Icons: Lucide, ISC License."}</p> },
        ]}
      />
    </Page>
  );
}
