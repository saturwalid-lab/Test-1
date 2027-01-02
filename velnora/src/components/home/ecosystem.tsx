"use client";

import { useState } from "react";
import { BarChart3, Bot, Globe, Inbox, UserRoundCheck, Users, Workflow } from "lucide-react";

const icons = [Globe, Bot, Inbox, Users, Workflow, BarChart3];
type Node = { t: string; i: string; o: string; h: string };

export function Ecosystem({ t }: { t: { input: string; output: string; human: string; nodes: Node[]; title: string } }) {
  const [active, setActive] = useState(1);
  const n = t.nodes[active]!;
  return (
    <div className="mt-12">
      <ol className="grid grid-cols-3 gap-y-8 md:grid-cols-6" aria-label={t.title}>
        {t.nodes.map((node, i) => {
          const Icon = icons[i]!;
          const on = i === active;
          return (
            <li key={node.t} className="relative">
              {/* Verbindung zur nächsten Station */}
              {i < 5 && <span aria-hidden="true" className={`absolute top-8 left-1/2 h-0.5 w-full origin-left transition-colors duration-500 ${i < active ? "bg-blue" : "bg-line"} ${i === 2 ? "max-md:hidden" : ""}`} />}
              <button type="button" aria-pressed={on} onClick={() => setActive(i)} className="group/node relative flex w-full flex-col items-center gap-3 rounded-md px-1 text-center">
                <span className={`flex h-16 w-[4.75rem] -skew-x-[25deg] items-center justify-center border-2 transition-colors duration-300 ${on ? "border-blue bg-blue text-obsidian" : i < active ? "border-blue bg-bg text-ink" : "border-line-strong bg-bg text-ink group-hover/node:border-ink"}`}>
                  <Icon size={24} className="skew-x-[25deg]" aria-hidden="true" />
                </span>
                <span className={`text-[0.9375rem] leading-tight font-semibold ${on ? "" : "text-muted"}`}>{node.t}</span>
              </button>
            </li>
          );
        })}
      </ol>
      <div key={active} aria-live="polite" className="fade-up mt-10 grid gap-px overflow-hidden rounded-lg bg-line md:grid-cols-3">
        {[
          { t: t.input, d: n.i },
          { t: t.output, d: n.o },
          { t: t.human, d: n.h, human: true },
        ].map((c) => (
          <div key={c.t} className="bg-surface p-6 md:min-h-40 md:p-7">
            <p className="flex items-center gap-2 text-[0.9375rem] font-semibold text-muted">{c.human && <UserRoundCheck size={18} aria-hidden="true" />}{c.t}</p>
            <p className="mt-2 text-lg leading-snug">{c.d}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
