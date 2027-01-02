import type { ReactNode } from "react";

/** Fehlende Angabe, unübersehbar markiert. */
export const Gap = ({ children }: { children: ReactNode }) => <mark className="rounded-sm bg-[#ffe08a] px-1.5 py-0.5 font-semibold text-obsidian">[{children}]</mark>;

export function LegalBody({ note, sections }: { note: string; sections: { h: string; c: ReactNode }[] }) {
  return (
    <div className="wrap py-14 md:py-20">
      <div className="max-w-3xl">
        <p className="rounded-lg border border-line-strong p-5 font-medium">{note}</p>
        <div className="mt-12 space-y-11">
          {sections.map((s) => (
            <section key={s.h}>
              <h2 className="text-[1.5rem] leading-tight font-semibold tracking-tight">{s.h}</h2>
              <div className="mt-3 space-y-3 [&_a]:underline [&_a]:decoration-blue [&_a]:decoration-2 [&_a]:underline-offset-4 [&_ul]:list-disc [&_ul]:space-y-1.5 [&_ul]:pl-5">{s.c}</div>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
