import Link from "next/link";
import { Logo } from "./brand";
import { MobileMenu, ThemeToggle } from "./header-client";
import { Btn } from "./ui/primitives";
import { href, type Lang, type RouteKey } from "@/lib/routes";
import { site } from "@/config/site";
import { ui } from "@/content/ui";

const main = ["home", "services", "ai", "industries", "projects", "about", "knowledge", "contact"] as const;

export function Header({ lang, route }: { lang: Lang; route: RouteKey | null }) {
  const t = ui(lang);
  const other: Lang = lang === "de" ? "en" : "de";
  const alt = href(other, route ?? "home");
  const call = site().bookingUrl ?? href(lang, "contact", { anliegen: "call" });
  const active = (k: string) => route === k || (k !== "home" && route?.startsWith(`${k}/`));
  const links = main.map((k) => ({ key: k, label: t.nav[k], href: href(lang, k), active: !!active(k) }));

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-line bg-bg/85 backdrop-blur-lg supports-[not(backdrop-filter:blur(1px))]:bg-bg">
      <div className="wrap flex h-[4.5rem] items-center justify-between gap-4 pt-[env(safe-area-inset-top)]">
        <Link href={href(lang, "home")} className="-my-2 shrink-0 py-2 text-ink">
          <Logo animate={route === "home"} />
        </Link>
        <nav aria-label={t.header.main} className="hidden xl:block">
          <ul className="flex items-center">
            {links.map((l) => (
              <li key={l.key}>
                <Link href={l.href} aria-current={l.active ? "page" : undefined} className={`relative block px-2.5 py-3 text-[0.9375rem] font-medium whitespace-nowrap hover:text-ink 2xl:px-3.5 ${l.active ? "text-ink after:absolute after:inset-x-2.5 after:bottom-1.5 after:h-0.5 after:bg-blue 2xl:after:inset-x-3.5" : "text-muted"}`}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-1">
          <a href={alt} hrefLang={other} lang={other} aria-label={t.header.langLabel} className="hidden min-h-11 min-w-11 items-center justify-center px-1 text-[0.9375rem] font-semibold text-muted hover:text-ink sm:flex">
            {other.toUpperCase()}
          </a>
          <ThemeToggle dark={t.header.dark} light={t.header.light} />
          <Btn to={call} className="ml-2 !hidden !min-h-11 !px-4 !py-2 text-[0.9375rem] whitespace-nowrap md:!inline-flex">{t.header.call}</Btn>
          <MobileMenu
            t={t.header}
            links={links}
            lang={{ href: alt, code: other, label: t.header.lang }}
            start={{ href: href(lang, "contact"), label: t.header.start }}
            call={{ href: call, label: t.header.call }}
          />
        </div>
      </div>
    </header>
  );
}
