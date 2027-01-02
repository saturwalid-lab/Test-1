"use client";

import Link from "next/link";
import { useRef, useState, type FormEvent } from "react";
import { AlertTriangle, Check, CircleAlert, X } from "lucide-react";
import type { UI } from "@/content/ui";
import type { CheckResult } from "@/lib/html-checks";
import type { Lang } from "@/lib/routes";

type Psi = { state: "off" | "failed" } | { state: "ok"; scores: Record<string, number | null>; metrics: Record<string, string | undefined> };
type Result = { url: string; checks: CheckResult[]; psi: Psi };

export function WebsiteCheck({ t, lang, psiEnabled, contactHref }: { t: UI["check"]; lang: Lang; psiEnabled: boolean; contactHref: string }) {
  const [url, setUrl] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [res, setRes] = useState<Result | null>(null);
  const head = useRef<HTMLHeadingElement>(null);
  const field = useRef<HTMLInputElement>(null);

  async function run(e: FormEvent) {
    e.preventDefault();
    if (busy) return;
    setError("");
    setRes(null);
    if (!/^(https?:\/\/)?[^\s/]+\.[^\s]{2,}$/i.test(url.trim())) {
      setError(t.errors.invalid);
      field.current?.focus();
      return;
    }
    setBusy(true);
    try {
      const r = await fetch("/api/website-check", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ url: url.trim(), lang }) });
      const body = (await r.json()) as Result & { error?: string };
      if (!r.ok) setError((t.errors as Record<string, string>)[body.error ?? ""] ?? t.errors.generic);
      else {
        setRes(body);
        requestAnimationFrame(() => head.current?.focus());
      }
    } catch {
      setError(t.errors.generic);
    }
    setBusy(false);
  }

  const icon = { ok: <Check size={20} className="text-good" />, warn: <AlertTriangle size={20} />, bad: <X size={20} className="text-bad" /> };
  const order = { bad: 0, warn: 1, ok: 2 };
  const manual = `${contactHref}${contactHref.includes("?") ? "&" : "?"}url=${encodeURIComponent(url.trim().slice(0, 200))}`;

  return (
    <div>
      <form onSubmit={run} noValidate className="on-blue rounded-lg p-6 md:p-10">
        <label htmlFor="check-url" className="block text-xl font-semibold">{t.url}</label>
        <div className="mt-4 flex flex-col gap-3 sm:flex-row">
          <input id="check-url" ref={field} name="url" type="text" inputMode="url" autoComplete="url" autoCapitalize="none" spellCheck={false} maxLength={300} value={url} onChange={(e) => setUrl(e.target.value)} placeholder={t.placeholder} aria-invalid={!!error} aria-describedby="check-note check-error" className="field !min-h-14 flex-1 !border-obsidian !bg-porcelain !text-lg !text-obsidian placeholder:!text-titanium" />
          <button type="submit" className="btn btn-primary !min-h-14 !px-7" aria-disabled={busy}>{busy ? t.running : t.submit}</button>
        </div>
        <p id="check-note" className="mt-4 max-w-2xl text-[0.9375rem]">{t.notice}{psiEnabled && ` ${t.psi}`}</p>
        <div id="check-error" role="alert">{error && <p className="mt-4 flex gap-2.5 rounded-md bg-porcelain p-3.5 font-semibold text-[#8c1d18]"><CircleAlert size={20} className="mt-0.5 shrink-0" aria-hidden="true" />{error}</p>}</div>
        <p role="status" className="sr-only">{busy ? t.running : ""}</p>
      </form>

      {res && (
        <div className="fade-up mt-14">
          <h2 ref={head} tabIndex={-1} className="t-h2 outline-none">{t.resultFor} <span className="break-all">{res.url}</span></h2>
          <p className="mt-4 flex flex-wrap gap-x-6 gap-y-1 text-muted">
            {(["bad", "warn", "ok"] as const).map((s) => <span key={s}><strong className="text-ink tabular-nums">{res.checks.filter((c) => c.status === s).length}</strong> {t.status[s]}</span>)}
          </p>
          <ul className="mt-8 border-t border-line">
            {[...res.checks].sort((a, b) => order[a.status] - order[b.status]).map((c) => {
              const x = t.checks[c.id] as Record<string, string>;
              return (
                <li key={c.id} className="grid grid-cols-[1.5rem_minmax(0,1fr)] gap-x-4 border-b border-line py-4 md:grid-cols-[1.5rem_minmax(0,14rem)_minmax(0,1fr)]">
                  <span className="mt-1" role="img" aria-label={t.status[c.status]}>{icon[c.status]}</span>
                  <h3 className="font-semibold">{x.t}</h3>
                  <div className="col-start-2 md:col-start-3">
                    <p>{x[c.status] ?? x.warn ?? x.bad}</p>
                    {c.value && <p className="text-[0.9375rem] break-words text-muted">{c.value}</p>}
                  </div>
                </li>
              );
            })}
          </ul>
          {res.psi.state === "ok" ? (
            <div className="mt-10">
              <h3 className="t-h3">{t.lab}</h3>
              <dl className="mt-5 grid grid-cols-2 gap-6 md:grid-cols-4">
                {Object.entries(res.psi.scores).map(([k, n]) => (
                  <div key={k} className="border-t-2 border-ink pt-3"><dt className="text-muted">{t.scores[k as keyof typeof t.scores]}</dt><dd className="text-4xl font-semibold tabular-nums">{n ?? "–"}<span className="text-lg text-muted"> / 100</span></dd></div>
                ))}
              </dl>
              <p className="mt-5 text-muted">{Object.entries(res.psi.metrics).filter(([, x]) => x).map(([k, x]) => `${k}: ${x}`).join(" · ")}</p>
            </div>
          ) : (
            <p className="mt-8 rounded-lg bg-sunk p-5">{res.psi.state === "failed" ? t.psiFailed : t.noPsi}</p>
          )}
          <p className="mt-5 max-w-3xl text-[0.9375rem] text-muted">{t.limits}</p>
        </div>
      )}

      <div className="mt-14 flex flex-wrap items-center justify-between gap-6 border-t border-line pt-10">
        <div className="max-w-xl"><h2 className="t-h3">{t.manualTitle}</h2><p className="mt-2 text-muted">{t.manual}</p></div>
        <Link href={url.trim() ? manual : contactHref} className="btn btn-line">{t.manualCta}</Link>
      </div>
    </div>
  );
}
