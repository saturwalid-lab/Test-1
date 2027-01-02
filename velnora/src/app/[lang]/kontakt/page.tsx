import { Calendar, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { Page, PageHead } from "@/components/page";
import { ContactForm } from "@/components/tools/contact-form";
import { ui } from "@/content/ui";
import { site } from "@/config/site";
import { summarize } from "@/lib/configurator";
import { SERVICE_IDS } from "@/lib/contact";
import { mailConfigured } from "@/lib/mail";
import { metaFrom, type LangProps } from "@/lib/page";
import { parsePublicUrl } from "@/lib/public-address";
import { href } from "@/lib/routes";
import { issueFormToken } from "@/lib/security";

export const generateMetadata = metaFrom("contact", "contact");

export default async function Contact({ params, searchParams }: LangProps & { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const { lang } = await params;
  const q = await searchParams;
  const t = ui(lang).contact;
  const s = site();
  const config = summarize(lang, q);
  const checkUrl = q.anliegen === "check" && typeof q.url === "string" ? parsePublicUrl(q.url) : null;
  const service = (SERVICE_IDS as readonly string[]).includes(String(q.anliegen)) ? String(q.anliegen) : config ? "webdesign" : "";
  const message = config ?? (checkUrl ? `${t.prefill.check} ${checkUrl.origin}${checkUrl.pathname}\n\n` : "");
  const row = "flex min-h-11 items-center gap-3.5 font-medium";
  const wa = s.whatsappUrl;
  return (
    <Page lang={lang} route="contact" cta={false}>
      <PageHead lang={lang} title={t.title} lead={t.lead} trail={[{ key: "contact", label: t.title }]} />
      <div className="wrap grid gap-16 py-12 md:py-20 lg:grid-cols-[minmax(0,7fr)_minmax(0,4fr)] lg:gap-24">
        <ContactForm key={`${service}|${message}`} t={t} lang={lang} token={issueFormToken()} privacyHref={href(lang, "privacy")} enabled={mailConfigured()} initial={{ ...(service ? { service } : {}), ...(message ? { message } : {}) }} />
        <aside className="space-y-12">
          <section>
            <h2 className="t-h3">{t.direct}</h2>
            <ul className="mt-4 space-y-1">
              {s.bookingUrl && <li><a className={row} href={s.bookingUrl} rel="noopener noreferrer"><Calendar size={20} aria-hidden="true" /><span className="prose-link">{t.booking}</span></a></li>}
              {s.email && <li><a className={row} href={`mailto:${s.email}`}><Mail size={20} aria-hidden="true" /><span className="prose-link">{s.email}</span></a></li>}
              {s.phone && <li><a className={row} href={`tel:${s.phone.replace(/[^\d+]/g, "")}`}><Phone size={20} aria-hidden="true" /><span className="prose-link">{s.phone}</span></a></li>}
              {wa && <li><a className={row} href={wa} rel="noopener noreferrer"><MessageCircle size={20} aria-hidden="true" /><span className="prose-link">{t.whatsapp}</span></a></li>}
              <li className={row}><MapPin size={20} aria-hidden="true" />Hannover</li>
            </ul>
            {!s.email && !s.phone && <p className="mt-2 text-muted">{t.directNone}</p>}
          </section>
          <section>
            <h2 className="t-h3">{t.after.title}</h2>
            <ol className="mt-4 space-y-4 border-l-2 border-blue pl-5">{t.after.items.map((x) => <li key={x} className="text-muted">{x}</li>)}</ol>
          </section>
        </aside>
      </div>
    </Page>
  );
}
