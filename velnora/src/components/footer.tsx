import Link from "next/link";
import { Logo } from "./brand";
import { href, type Lang, type RouteKey } from "@/lib/routes";
import { site } from "@/config/site";
import { ui } from "@/content/ui";
import { services, serviceKeys } from "@/content/services";

export function Footer({ lang }: { lang: Lang }) {
  const t = ui(lang);
  const s = site();
  const list = (keys: (keyof typeof t.nav & RouteKey)[]) => keys.map((k) => ({ href: href(lang, k), label: t.nav[k] }));
  const cols = [
    { title: t.footer.services, links: serviceKeys.map((k) => ({ href: href(lang, `services/${k}`), label: services[lang][k].nav })) },
    { title: t.footer.company, links: list(["home", "ai", "industries", "projects", "about", "knowledge", "pricing", "faq"]) },
    { title: t.footer.tools, links: list(["check", "roi", "configurator"]) },
  ];
  const ext = "hover:underline underline-offset-4 inline-block py-1.5";
  return (
    <footer className="on-dark">
      <div className="wrap grid gap-12 pt-16 pb-12 md:grid-cols-2 lg:grid-cols-[minmax(0,1.5fr)_repeat(3,minmax(0,1fr))] lg:gap-10">
        <div>
          <Link href={href(lang, "home")} className="inline-block py-2"><Logo /></Link>
          <p className="mt-4 max-w-xs text-muted">{t.footer.about}</p>
          <p className="mt-4 font-semibold">{t.footer.slogan}</p>
          <h2 className="mt-8 font-semibold">{t.footer.contact}</h2>
          <ul className="mt-2 text-muted">
            <li><Link className={ext} href={href(lang, "contact")}>{t.footer.form}</Link></li>
            {s.email && <li><a className={ext} href={`mailto:${s.email}`}>{s.email}</a></li>}
            {s.phone && <li><a className={ext} href={`tel:${s.phone.replace(/[^\d+]/g, "")}`}>{s.phone}</a></li>}
            {s.social.map((x) => <li key={x.name}><a className={ext} href={x.url} rel="noopener noreferrer me">{x.name}</a></li>)}
            <li className="py-1.5">Hannover</li>
          </ul>
        </div>
        {cols.map((c) => (
          <nav key={c.title} aria-label={c.title}>
            <h2 className="font-semibold">{c.title}</h2>
            <ul className="mt-2 text-muted">
              {c.links.map((l) => <li key={l.href}><Link className={ext} href={l.href}>{l.label}</Link></li>)}
            </ul>
          </nav>
        ))}
      </div>
      <div className="border-t border-line">
        <div className="wrap flex flex-wrap items-center justify-between gap-x-8 gap-y-2 py-6 pb-[max(6rem,env(safe-area-inset-bottom))] text-[0.9375rem] text-muted md:pb-7 md:pr-44">
          <p>© {new Date().getFullYear()} VELNORA</p>
          <p>{t.footer.noCookies}</p>
          <ul className="flex gap-6">
            <li><Link className={ext} href={href(lang, "imprint")}>{t.nav.imprint}</Link></li>
            <li><Link className={ext} href={href(lang, "privacy")}>{t.nav.privacy}</Link></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
