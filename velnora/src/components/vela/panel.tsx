"use client";

import Link from "next/link";
import { Fragment, useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { ArrowUp, RotateCcw, X } from "lucide-react";
import { Mark } from "../brand";
import type { VelaProps } from "./launcher";

type Msg = { role: "user" | "assistant"; content: string; sig?: string; error?: boolean };

export default function Panel({ t, lang, mode, links, open, onClose }: VelaProps & { open: boolean; onClose: () => void }) {
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [announce, setAnnounce] = useState("");
  const field = useRef<HTMLTextAreaElement>(null);
  const log = useRef<HTMLDivElement>(null);
  const abort = useRef<AbortController | null>(null);

  useEffect(() => {
    if (open) field.current?.focus();
  }, [open]);
  useEffect(() => {
    log.current?.scrollTo({ top: log.current.scrollHeight });
  }, [msgs]);
  useEffect(() => () => abort.current?.abort(), []);

  /** Antworten sind reiner Text; nur bekannte Kürzel [[…]] werden zu internen Links. */
  function render(text: string): ReactNode {
    return text.split(/\[\[([a-z]+)\]\]/g).map((part, i) => {
      if (i % 2 === 0) return <Fragment key={i}>{part}</Fragment>;
      const l = links[part];
      return l ? <Link key={i} href={l.href} onClick={() => window.innerWidth < 640 && onClose()} className="prose-link font-semibold">{l.label}</Link> : null;
    });
  }

  async function ask(question: string) {
    const q = question.trim().slice(0, 600);
    if (!q || busy) return;
    // Fehlgeschlagene Runden nicht erneut mitsenden
    const clean = msgs.filter((m, i) => !m.error && !(m.role === "user" && msgs[i + 1]?.error));
    if (clean.length >= 14) {
      setMsgs([...msgs, { role: "user", content: q }, { role: "assistant", content: `${t.errors.limit} [[contact]]`, error: true }]);
      return;
    }
    const history: Msg[] = [...clean, { role: "user", content: q }];
    setMsgs([...msgs, { role: "user", content: q }]);
    setInput("");
    setBusy(true);
    setAnnounce("");
    const fail = (code: string) => {
      const text = `${code === "rate" ? t.errors.rate : t.errors.generic} [[contact]]`;
      setMsgs((m) => [...(m.at(-1)?.role === "assistant" ? m.slice(0, -1) : m), { role: "assistant", content: text, error: true }]);
      setAnnounce(text.replace(/\[\[.*?\]\]/g, ""));
    };
    try {
      abort.current = new AbortController();
      const res = await fetch("/api/vela", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ lang, messages: history.map(({ role, content, sig }) => (role === "user" ? { role, content } : { role, content, sig })) }),
        signal: abort.current.signal,
      });
      if (!res.ok || !res.body) return fail(res.status === 429 ? "rate" : "generic");
      const reader = res.body.pipeThrough(new TextDecoderStream()).getReader();
      let buf = "";
      let text = "";
      let complete = false;
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        buf += value;
        const lines = buf.split("\n");
        buf = lines.pop()!;
        for (const l of lines) {
          if (!l) continue;
          const ev = JSON.parse(l) as { text?: string; done?: boolean; sig?: string; error?: string };
          if (ev.error) return fail(ev.error);
          if (ev.text) text += ev.text;
          if (ev.done) complete = true;
          const msg: Msg = { role: "assistant", content: text, sig: ev.sig };
          setMsgs((m) => [...(m.at(-1)?.role === "assistant" ? m.slice(0, -1) : m), msg]);
        }
      }
      if (!complete) return fail("generic");
      setAnnounce(text.replace(/\[\[([a-z]+)\]\]/g, (_, k: string) => links[k]?.label ?? ""));
    } catch {
      if (!abort.current?.signal.aborted) fail("generic");
    } finally {
      setBusy(false);
    }
  }

  const submit = (e: FormEvent) => {
    e.preventDefault();
    void ask(input);
  };
  const bubble = "max-w-[88%] rounded-lg px-3.5 py-2.5 whitespace-pre-line break-words";

  return (
    <div
      role="dialog"
      aria-label={`${t.title}, ${t.sub}`}
      hidden={!open}
      onKeyDown={(e) => e.key === "Escape" && onClose()}
      className="fade-up fixed z-50 flex flex-col overflow-hidden border-line-strong/60 bg-bg text-ink shadow-[0_20px_70px_rgb(16_18_22/0.4)] max-sm:inset-0 sm:right-4 sm:bottom-4 sm:h-[min(40rem,calc(100dvh-2rem))] sm:w-[25rem] sm:rounded-lg sm:border [&[hidden]]:hidden"
    >
      <div className="on-dark flex items-center gap-3 px-4 pt-[max(0.75rem,env(safe-area-inset-top))] pb-3">
        <Mark className="h-7 w-auto" />
        <div className="min-w-0 flex-1 leading-tight">
          <p className="font-semibold">{t.title}</p>
          <p className="text-sm text-muted">{mode === "demo" ? t.subDemo : t.sub}</p>
        </div>
        {msgs.length > 0 && (
          <button type="button" onClick={() => { abort.current?.abort(); setMsgs([]); setBusy(false); field.current?.focus(); }} className="flex h-11 w-11 items-center justify-center rounded-md hover:bg-surface"><RotateCcw size={19} aria-hidden="true" /><span className="sr-only">{t.reset}</span></button>
        )}
        <button type="button" onClick={onClose} className="-mr-2 flex h-11 w-11 items-center justify-center rounded-md hover:bg-surface"><X size={22} aria-hidden="true" /><span className="sr-only">{t.close}</span></button>
      </div>

      <div ref={log} tabIndex={0} role="group" aria-label={t.title} className="flex-1 space-y-3 overflow-y-auto overscroll-contain p-4 text-base leading-normal">
        <p className={`${bubble} rounded-bl-sm bg-sunk`}>{t.hello}</p>
        {msgs.map((m, i) => (
          <div key={i} className={m.role === "user" ? "flex justify-end" : ""}>
            <p className={`${bubble} ${m.role === "user" ? "rounded-br-sm bg-obsidian text-porcelain dark:bg-silver dark:text-obsidian" : "rounded-bl-sm bg-sunk"}`}>{render(m.content)}</p>
          </div>
        ))}
        {busy && msgs.at(-1)?.role === "user" && (
          <p className={`${bubble} flex w-fit gap-1.5 bg-sunk py-4`}>
            <span className="sr-only">{t.thinking}</span>
            {[0, 1, 2].map((d) => <span key={d} className="dot h-2 w-3 -skew-x-[25deg] bg-ink" style={{ animationDelay: `${d * 0.2}s` }} />)}
          </p>
        )}
        {msgs.length === 0 && (
          <ul className="flex flex-col items-start gap-2 pt-2">
            {t.suggestions.map((s) => (
              <li key={s}><button type="button" onClick={() => void ask(s)} className="min-h-11 rounded-md border border-line-strong px-3.5 py-2 text-left font-medium hover:border-ink">{s}</button></li>
            ))}
          </ul>
        )}
      </div>
      <div role="status" className="sr-only">{announce}</div>

      <form onSubmit={submit} className="border-t border-line bg-surface px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
        <div className="flex items-end gap-2">
          <label htmlFor="vela-input" className="sr-only">{t.label}</label>
          <textarea
            id="vela-input"
            ref={field}
            rows={1}
            maxLength={600}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) submit(e);
            }}
            placeholder={t.placeholder}
            enterKeyHint="send"
            className="field max-h-32 flex-1 resize-none [field-sizing:content]"
          />
          <button type="submit" aria-disabled={busy || !input.trim()} className="btn btn-primary !min-h-12 w-12 !p-0 aria-disabled:opacity-60"><ArrowUp size={20} aria-hidden="true" /><span className="sr-only">{t.send}</span></button>
        </div>
        <p className="mt-2 text-sm leading-snug text-muted">{mode === "demo" ? t.demoNote : t.aiNote} <Link href={links.contact!.href} className="prose-link text-ink">{t.human}</Link></p>
      </form>
    </div>
  );
}
