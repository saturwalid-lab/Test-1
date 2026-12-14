"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { BrandMark } from "./BrandMark";
import { conceptNotice, mainNav, officialUrl } from "@/lib/site";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const headerRef = useRef<HTMLElement>(null);

  // Tatsächliche Kopfzeilenhöhe als CSS-Variable (Hinweisleiste kann umbrechen).
  useEffect(() => {
    const el = headerRef.current;
    if (!el) return;
    const set = () => {
      const bar = el.querySelector<HTMLElement>(".concept-bar");
      const nav = el.querySelector<HTMLElement>(".nav");
      const h = (bar?.offsetHeight ?? 0) + (nav?.offsetHeight ?? 0);
      if (h) document.documentElement.style.setProperty("--header-h", `${h}px`);
    };
    set();
    const ro = new ResizeObserver(set);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Menü bei Seitenwechsel schließen.
  useEffect(() => setOpen(false), [pathname]);

  // Escape schließt das Menü und gibt den Fokus an den Schalter zurück.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="site-header" ref={headerRef}>
      <p className="concept-bar">
        <span className="concept-bar__dot" aria-hidden="true" />
        <span>{conceptNotice}</span>
        <span className="concept-bar__sep" aria-hidden="true">·</span>
        <a href={officialUrl} target="_blank" rel="noopener noreferrer">
          Verbindliche Infos auf uni-hannover.de<span className="sr-only"> (externer Link, öffnet in neuem Tab)</span>
        </a>
      </p>
      <div className="nav-wrap">
        <div className="nav container">
          <Link href="/" className="brand" aria-label="Startseite – Leibniz Universität Hannover, inoffizielles Website-Konzept">
            <BrandMark size={30} />
            <span className="brand__text">
              <span className="brand__name">Leibniz Universität Hannover</span>
              <span className="brand__tag">Konzept</span>
            </span>
          </Link>

          <button
            ref={toggleRef}
            type="button"
            className="nav-toggle"
            aria-expanded={open}
            aria-controls="hauptmenue"
            onClick={() => setOpen((v) => !v)}
          >
            <span className="nav-toggle__icon" aria-hidden="true" />
            <span className="nav-toggle__label">{open ? "Schließen" : "Menü"}</span>
          </button>

          <nav id="hauptmenue" className={`nav-panel${open ? " is-open" : ""}`} aria-label="Hauptnavigation">
            <ul className="nav-list">
              {mainNav.map((item) => {
                const active = pathname === item.href || pathname === item.href.replace(/\/$/, "");
                return (
                  <li key={item.href}>
                    <Link href={item.href} className="nav-link" aria-current={active ? "page" : undefined}>
                      {item.label}
                    </Link>
                  </li>
                );
              })}
              <li className="nav-list__official">
                <a href={officialUrl} className="nav-link nav-link--official" target="_blank" rel="noopener noreferrer">
                  Offizielle Website<span aria-hidden="true"> ↗</span>
                  <span className="sr-only"> (externer Link, öffnet in neuem Tab)</span>
                </a>
              </li>
            </ul>
          </nav>
        </div>
      </div>
    </header>
  );
}
