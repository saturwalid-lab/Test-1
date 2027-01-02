"use client";

import dynamic from "next/dynamic";
import { useRef, useState } from "react";
import { MessageCircle } from "lucide-react";
import type { UI } from "@/content/ui";
import type { Lang } from "@/lib/routes";
import type { VelaLinks } from "@/lib/vela/links";

const Panel = dynamic(() => import("./panel"), { ssr: false });
export type VelaProps = { t: UI["vela"]; lang: Lang; mode: "ai" | "demo"; links: VelaLinks };

/** Nur der Knopf lädt sofort; das Chatfenster wird beim ersten Öffnen nachgeladen. */
export function VelaLauncher(props: VelaProps) {
  const [open, setOpen] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const btn = useRef<HTMLButtonElement>(null);
  return (
    <aside aria-label={props.t.title} className="no-print">
      <button
        ref={btn}
        type="button"
        aria-expanded={open}
        onClick={() => { setLoaded(true); setOpen(!open); }}
        className={`fixed right-[max(1rem,env(safe-area-inset-right))] bottom-[max(1rem,env(safe-area-inset-bottom))] z-40 flex h-13 items-center gap-2.5 rounded-lg border border-porcelain/25 bg-obsidian px-4 font-semibold sm:px-5 text-porcelain shadow-[0_8px_30px_rgb(16_18_22/0.35)] transition-colors hover:bg-[#2a2f39] ${open ? "invisible" : ""}`}
      >
        <MessageCircle size={20} className="text-blue" aria-hidden="true" />
        <span className="max-sm:sr-only">{props.t.open}</span>
      </button>
      {loaded && <Panel {...props} open={open} onClose={() => { setOpen(false); requestAnimationFrame(() => btn.current?.focus()); }} />}
    </aside>
  );
}
