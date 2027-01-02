"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { Menu, Moon, Sun, X } from "lucide-react";

export function ThemeToggle({ dark, light }: { dark: string; light: string }) {
  function toggle() {
    const root = document.documentElement;
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {
      /* Speicher gesperrt: Auswahl gilt nur für diese Seite */
    }
  }
  // Beide Varianten im HTML, CSS zeigt die passende: kein Flackern, keine Hydration-Abweichung.
  return (
    <button type="button" onClick={toggle} className="flex h-11 w-11 items-center justify-center rounded-md text-muted hover:text-ink">
      <span className="dark:hidden"><Moon size={20} aria-hidden="true" /><span className="sr-only">{dark}</span></span>
      <span className="hidden dark:inline"><Sun size={20} aria-hidden="true" /><span className="sr-only">{light}</span></span>
    </button>
  );
}

type L = { href: string; label: string };
export function MobileMenu({ t, links, lang, start, call }: { t: { menu: string; close: string; main: string }; links: (L & { active: boolean })[]; lang: L & { code: string }; start: L; call: L }) {
  const ref = useRef<HTMLDialogElement>(null);
  const close = () => ref.current?.close();

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1280px)");
    const onChange = () => mq.matches && ref.current?.close();
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return (
    <div className="xl:hidden">
      <button type="button" onClick={() => ref.current?.showModal()} aria-haspopup="dialog" className="-mr-2.5 flex h-11 w-11 items-center justify-center rounded-md">
        <Menu size={24} aria-hidden="true" />
        <span className="sr-only">{t.menu}</span>
      </button>
      <dialog ref={ref} aria-label={t.menu} className="sheet bg-bg text-ink">
        <div className="flex min-h-full flex-col px-5 pt-[max(0.9rem,env(safe-area-inset-top))] pb-[max(1.5rem,env(safe-area-inset-bottom))] md:px-10">
          <div className="flex justify-end">
            <button type="button" onClick={close} className="-mr-2.5 flex h-11 w-11 items-center justify-center rounded-md">
              <X size={26} aria-hidden="true" />
              <span className="sr-only">{t.close}</span>
            </button>
          </div>
          <nav aria-label={t.main} className="my-4">
            <ul>
              {links.map((l) => (
                <li key={l.href} className="border-b border-line">
                  <Link href={l.href} onClick={close} aria-current={l.active ? "page" : undefined} className="flex items-center justify-between py-3.5 text-[1.375rem] font-semibold tracking-tight">
                    {l.label}
                    {l.active && <span className="h-3 w-5 -skew-x-[25deg] bg-blue" aria-hidden="true" />}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="mt-auto grid gap-3 pt-4 sm:grid-cols-2">
            <Link href={start.href} onClick={close} className="btn btn-line">{start.label}</Link>
            <Link href={call.href} onClick={close} className="btn btn-primary">{call.label}</Link>
            <a href={lang.href} hrefLang={lang.code} lang={lang.code} className="link justify-center sm:col-span-2"><span>{lang.label}</span></a>
          </div>
        </div>
      </dialog>
    </div>
  );
}
