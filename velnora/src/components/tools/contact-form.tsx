"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { ArrowLeft, ArrowRight, CheckCircle2, CircleAlert } from "lucide-react";
import { BUDGET_IDS, ContactSchema, SERVICE_IDS, STEP_FIELDS, TIME_IDS, type ContactField } from "@/lib/contact";
import type { UI } from "@/content/ui";
import type { Lang } from "@/lib/routes";

type Values = Record<ContactField, string>;
type Props = { t: UI["contact"]; lang: Lang; token: string; privacyHref: string; initial: Partial<Values>; enabled: boolean };

export function ContactForm({ t, lang, token, privacyHref, initial, enabled }: Props) {
  const [v, setV] = useState<Values>({ service: "", message: "", budget: "", timeframe: "", name: "", company: "", email: "", phone: "", ...initial });
  const [step, setStep] = useState(initial.service && initial.message ? 1 : 0);
  const [bad, setBad] = useState<ContactField[]>([]);
  const [failure, setFailure] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "sent">("idle");
  const [ready, setReady] = useState(false);
  const hp = useRef<HTMLInputElement>(null);
  const head = useRef<HTMLHeadingElement>(null);
  const form = useRef<HTMLFormElement>(null);
  const moved = useRef(false);

  useEffect(() => setReady(true), []);
  useEffect(() => {
    if (moved.current) head.current?.focus();
  }, [step, state]);

  const set = (k: ContactField, x: string) => {
    setV((o) => ({ ...o, [k]: x }));
    setBad((b) => b.filter((f) => f !== k));
  };
  const invalid = (fields: ContactField[]) => {
    const r = ContactSchema.safeParse(v);
    return r.success ? [] : fields.filter((f) => r.error.issues.some((i) => i.path[0] === f));
  };
  const focusFirst = (f: ContactField) => requestAnimationFrame(() => form.current?.querySelector<HTMLElement>(`[name="${f}"]`)?.focus());
  const go = (n: number) => {
    moved.current = true;
    setFailure("");
    setStep(n);
  };

  async function submit(e: FormEvent) {
    e.preventDefault();
    if (state === "sending") return;
    const wrong = invalid(STEP_FIELDS[step]!);
    setBad(wrong);
    if (wrong.length) return focusFirst(wrong[0]!);
    if (step < 2) return go(step + 1);

    setState("sending");
    setFailure("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token, lang, website: hp.current?.value ?? "", data: v }),
      });
      const body = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string; fields?: ContactField[] };
      if (res.ok && body.ok === true) {
        moved.current = true;
        setState("sent");
        return;
      }
      if (body.error === "validation" && body.fields?.length) {
        setBad(body.fields);
        setStep(STEP_FIELDS.findIndex((s) => s.includes(body.fields![0]!)));
        focusFirst(body.fields[0]!);
      }
      const known = t.errors as Record<string, string>;
      setFailure(body.error === "validation" ? t.summaryError : (known[body.error ?? ""] ?? t.errors.failed));
    } catch {
      setFailure(t.errors.network);
    }
    setState("idle");
  }

  if (state === "sent")
    return (
      <div className="rounded-lg bg-sunk p-7 md:p-10">
        <CheckCircle2 size={36} className="text-good" aria-hidden="true" />
        <h2 ref={head} tabIndex={-1} className="t-h2 mt-5 outline-none">{t.success.title}</h2>
        <p className="mt-3 max-w-lg text-muted">{t.success.text}</p>
      </div>
    );

  const msg = (k: ContactField) => bad.includes(k) && <p id={`e-${k}`} className="mt-2 flex gap-2 font-medium text-bad"><CircleAlert size={18} className="mt-1 shrink-0" aria-hidden="true" />{t.errors[k as keyof typeof t.errors]}</p>;
  const label = (k: ContactField, text: string, opt = false): ReactNode => <label htmlFor={`f-${k}`} className="mb-2 block font-semibold">{text}{opt && <span className="font-normal text-muted"> ({t.optional})</span>}</label>;
  const input = (k: ContactField, text: string, props: React.InputHTMLAttributes<HTMLInputElement>, opt = false, hint?: string) => (
    <div>
      {label(k, text, opt)}
      <input id={`f-${k}`} name={k} value={v[k]} onChange={(e) => set(k, e.target.value)} required={!opt} aria-invalid={bad.includes(k)} aria-describedby={[hint && `h-${k}`, bad.includes(k) && `e-${k}`].filter(Boolean).join(" ") || undefined} className="field" {...props} />
      {hint && <p id={`h-${k}`} className="mt-1.5 text-[0.9375rem] text-muted">{hint}</p>}
      {msg(k)}
    </div>
  );
  const select = (k: ContactField, text: string, ids: readonly string[], names: Record<string, string>) => (
    <div>
      {label(k, text, true)}
      <select id={`f-${k}`} name={k} value={v[k]} onChange={(e) => set(k, e.target.value)} className="field">
        <option value="">{t.choose}</option>
        {ids.map((i) => <option key={i} value={i}>{names[i]}</option>)}
      </select>
    </div>
  );

  return (
    <form ref={form} onSubmit={submit} noValidate method="post" action="#" aria-labelledby="form-step">
      {!enabled && (
        <div className="mb-8 rounded-lg border border-line-strong bg-sunk p-5">
          <p className="font-semibold">{t.unavailable.title}</p>
          <p className="mt-1 text-muted">{t.unavailable.text}</p>
        </div>
      )}
      <noscript><p className="mb-8 rounded-lg bg-sunk p-5 font-semibold">{t.noscript}</p></noscript>
      <ol className="mb-8 grid grid-cols-3 gap-2" aria-hidden="true">
        {t.steps.map((s, i) => (
          <li key={s} className={`text-[0.9375rem] font-semibold ${i === step ? "" : "text-muted"}`}>
            <span className={`mb-2 block h-2 -skew-x-[25deg] ${i <= step ? "bg-blue" : "bg-line"}`} />
            {s}
          </li>
        ))}
      </ol>
      <h2 id="form-step" ref={head} tabIndex={-1} className="t-h2 mb-7 outline-none"><span className="sr-only">{t.step} {step + 1} {t.of} 3: </span>{step === 0 ? t.service : t.steps[step]}</h2>

      {step === 0 && (
        <fieldset aria-describedby={bad.includes("service") ? "e-service" : undefined}>
          <legend className="sr-only">{t.service}</legend>
          <div className="grid gap-3 sm:grid-cols-2">
            {SERVICE_IDS.map((id) => (
              <label key={id} className="choice font-medium">
                <input type="radio" name="service" value={id} checked={v.service === id} onChange={() => set("service", id)} />
                {t.services[id]}
              </label>
            ))}
          </div>
          {msg("service")}
        </fieldset>
      )}

      {step === 1 && (
        <div className="grid gap-6">
          <div>
            {label("message", t.message)}
            <textarea id="f-message" name="message" rows={7} maxLength={4000} required value={v.message} onChange={(e) => set("message", e.target.value)} aria-invalid={bad.includes("message")} aria-describedby={`h-message${bad.includes("message") ? " e-message" : ""}`} className="field resize-y" />
            <p id="h-message" className="mt-1.5 text-[0.9375rem] text-muted">{t.messageHint}</p>
            {msg("message")}
          </div>
          <div className="grid gap-6 sm:grid-cols-2">
            {select("budget", t.budget, BUDGET_IDS, t.budgets)}
            {select("timeframe", t.timeframe, TIME_IDS, t.timeframes)}
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="grid gap-6 sm:grid-cols-2">
          {input("name", t.name, { autoComplete: "name", maxLength: 120 })}
          {input("company", t.company, { autoComplete: "organization", maxLength: 160 }, false, t.companyHint)}
          {input("email", t.email, { type: "email", autoComplete: "email", inputMode: "email", maxLength: 200, autoCapitalize: "none", spellCheck: false })}
          {input("phone", t.phone, { type: "tel", autoComplete: "tel", inputMode: "tel", maxLength: 40 }, true)}
          <p className="text-[0.9375rem] text-muted sm:col-span-2">{t.privacy[0]}<Link href={privacyHref} className="prose-link text-ink">{t.privacy[1]}</Link>{t.privacy[2]}</p>
        </div>
      )}

      <div className="absolute -left-[9999px] h-px w-px overflow-hidden" aria-hidden="true">
        <label htmlFor="f-website">Website</label>
        <input id="f-website" ref={hp} name="website" tabIndex={-1} autoComplete="off" />
      </div>

      <div role="alert">{failure && <p className="mt-7 flex gap-2.5 rounded-lg border border-bad p-4 font-medium text-bad"><CircleAlert size={20} className="mt-0.5 shrink-0" aria-hidden="true" />{failure}</p>}</div>

      <div className="mt-9 flex flex-wrap justify-between gap-3">
        {step > 0 ? <button type="button" className="btn btn-line" onClick={() => go(step - 1)}><ArrowLeft size={18} aria-hidden="true" />{t.back}</button> : <span />}
        <button type="submit" className="btn btn-primary" disabled={!ready} aria-disabled={state === "sending"}>
          {step < 2 ? <>{t.next}<ArrowRight size={18} aria-hidden="true" /></> : state === "sending" ? t.sending : t.submit}
        </button>
      </div>
    </form>
  );
}
