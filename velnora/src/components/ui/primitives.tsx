import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight, Check, ChevronDown } from "lucide-react";
import { href, type Lang, type RouteKey } from "@/lib/routes";
import type { Item } from "@/content/types";

export function Btn({ to, children, kind = "primary", className = "", arrow = false }: { to: string; children: ReactNode; kind?: "primary" | "line"; className?: string; arrow?: boolean }) {
  const external = to.startsWith("http");
  const cls = `btn btn-${kind} ${className}`;
  const body = (
    <>
      {children}
      {arrow && <ArrowRight className="go" size={18} aria-hidden="true" />}
    </>
  );
  return external ? <a href={to} className={cls} rel="noopener noreferrer">{body}</a> : <Link href={to} className={cls}>{body}</Link>;
}

export function ArrowLink({ to, children, className = "" }: { to: string; children: ReactNode; className?: string }) {
  return (
    <Link href={to} className={`link ${className}`}>
      <span>{children}</span>
      <ArrowRight className="go" size={18} aria-hidden="true" />
    </Link>
  );
}

export function Section({ children, className = "", id, labelledBy }: { children: ReactNode; className?: string; id?: string; labelledBy?: string }) {
  return (
    <section id={id} aria-labelledby={labelledBy} className={`section ${className}`}>
      <div className="wrap">{children}</div>
    </section>
  );
}

export function Heading({ id, title, text, className = "" }: { id?: string; title: string; text?: string; className?: string }) {
  return (
    <div className={`max-w-3xl ${className}`}>
      <h2 id={id} className="t-h2">{title}</h2>
      {text && <p className="t-lead mt-4">{text}</p>}
    </div>
  );
}

export function CheckList({ items, className = "" }: { items: string[]; className?: string }) {
  return (
    <ul className={`space-y-3 ${className}`}>
      {items.map((i) => (
        <li key={i} className="flex gap-3">
          <Check size={20} className="mt-1 shrink-0" strokeWidth={2.25} aria-hidden="true" />
          <span>{i}</span>
        </li>
      ))}
    </ul>
  );
}

/** Native details/summary: funktioniert ohne JavaScript und mit Tastatur. */
export function Accordion({ items }: { items: { q: string; a: string; link?: ReactNode }[] }) {
  return (
    <div className="border-t border-line">
      {items.map((i) => (
        <details key={i.q} className="group/acc border-b border-line">
          <summary className="flex list-none items-start justify-between gap-6 py-5">
            <h3 className="t-h3">{i.q}</h3>
            <ChevronDown size={22} className="mt-0.5 shrink-0 transition-transform group-open/acc:rotate-180" aria-hidden="true" />
          </summary>
          <div className="max-w-2xl pb-6 text-muted">
            <p>{i.a}</p>
            {i.link && <div className="mt-2 text-ink">{i.link}</div>}
          </div>
        </details>
      ))}
    </div>
  );
}

export function DefRows({ items }: { items: Item[] }) {
  return (
    <dl className="border-t border-line">
      {items.map((i) => (
        <div key={i.t} className="grid gap-1 border-b border-line py-5 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] md:gap-10">
          <dt className="t-h3 font-semibold">{i.t}</dt>
          <dd className="text-muted">{i.d}</dd>
        </div>
      ))}
    </dl>
  );
}

export const routeLink = (lang: Lang, key: RouteKey, label: string) => <ArrowLink to={href(lang, key)}>{label}</ArrowLink>;
