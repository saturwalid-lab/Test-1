import type { ReactNode } from "react";
import type { AreaKey } from "@/content/services";
import type { Lang } from "@/lib/routes";

/** Je Bereich eine kleine, gezeichnete Szene. Rein dekorativ (aria-hidden am Aufrufort). */
export function AreaVisual({ area, lang }: { area: AreaKey; lang: Lang }): ReactNode {
  const de = lang === "de";
  if (area === "design") {
    // Drei Ebenen einer Seite: Raster, Gestaltung, Inhalt – isometrisch gestapelt
    const plane = (y: number) => `translate(210 ${y}) rotate(30) skewX(-30) scale(1 .866)`;
    return (
      <svg viewBox="0 0 420 314" className="h-full w-full" preserveAspectRatio="xMidYMid meet">
        <g transform={plane(118)}><rect x="0" y="0" width="190" height="190" rx="6" fill="none" stroke="#69717e" strokeWidth="1.5" />{[38, 76, 114, 152].map((n) => <path key={n} d={`M${n} 0V190M0 ${n}H190`} stroke="#69717e" strokeOpacity=".55" />)}</g>
        <g transform={plane(70)} className="transition-transform duration-500 group-hover:-translate-y-2"><rect width="190" height="190" rx="6" fill="#849dfa" /><path d="M0 110H190V184a6 6 0 0 1-6 6H6a6 6 0 0 1-6-6Z" fill="#6f8af0" /></g>
        <g transform={plane(22)}><rect width="190" height="190" rx="6" fill="#f7f8fa" /><rect x="16" y="16" width="40" height="10" rx="2" fill="#101216" /><rect x="124" y="16" width="50" height="10" rx="2" fill="#dde3ed" /><rect x="16" y="52" width="104" height="15" rx="2" fill="#101216" /><rect x="16" y="74" width="78" height="15" rx="2" fill="#101216" /><rect x="16" y="104" width="46" height="17" rx="3" fill="#849dfa" /><rect x="16" y="140" width="48" height="36" rx="3" fill="#dde3ed" /><rect x="71" y="140" width="48" height="36" rx="3" fill="#dde3ed" /><rect x="126" y="140" width="48" height="36" rx="3" fill="#dde3ed" /><path d="M134 52h40l-16 52h-40z" fill="#849dfa" /></g>
      </svg>
    );
  }
  if (area === "ai")
    return (
      <div className="flex h-full flex-col justify-end gap-2.5 text-[0.9375rem] leading-snug">
        <p className="max-w-[85%] self-end rounded-lg rounded-br-sm bg-obsidian px-3.5 py-2.5 text-porcelain">{de ? "Habt ihr samstags geöffnet?" : "Are you open on Saturdays?"}</p>
        <p className="max-w-[88%] rounded-lg rounded-bl-sm bg-porcelain px-3.5 py-2.5 text-obsidian">{de ? "Ja, von 9 bis 14 Uhr. Soll ich einen Termin vormerken?" : "Yes, from 9 am to 2 pm. Shall I note an appointment?"}</p>
      </div>
    );
  if (area === "automation")
    return (
      <ul className="flex h-full flex-col justify-center text-[0.9375rem]">
        {(de ? ["Anfrage geht ein", "Termin geprüft", "Bestätigung gesendet"] : ["Enquiry arrives", "Slot checked", "Confirmation sent"]).map((s, i) => (
          <li key={s} className="relative flex items-center gap-3 py-2.5 before:absolute before:top-0 before:bottom-0 before:left-[0.6rem] before:w-px before:bg-line-strong first:before:top-1/2 last:before:bottom-1/2">
            <span className={`relative h-3 w-5 -skew-x-[25deg] ${i === 2 ? "bg-blue" : "bg-ink"}`} />
            {s}
          </li>
        ))}
      </ul>
    );
  if (area === "visibility")
    return (
      <div className="flex h-full flex-col justify-center gap-2.5">
        <div className="flex items-center gap-2 rounded-full border border-line-strong px-4 py-2 text-[0.9375rem]">
          <svg viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="8.5" cy="8.5" r="5.5" /><path d="m13 13 4.5 4.5" /></svg>
          {de ? "friseur in der nähe" : "hairdresser near me"}
        </div>
        {[0, 1].map((i) => (
          <div key={i} className={`flex items-center gap-3 rounded-md px-3 py-2.5 ${i ? "bg-sunk" : "bg-blue text-obsidian"}`}>
            <svg viewBox="0 0 20 24" className="h-5 w-4 shrink-0" fill="currentColor"><path d="M10 0a9 9 0 0 0-9 9c0 6.5 9 15 9 15s9-8.5 9-15a9 9 0 0 0-9-9Zm0 12.200A3.200 3.2 0 1 1 10 5.800a3.200 3.2 0 0 1 0 6.400Z" /></svg>
            {i ? <span className="h-2.5 w-2/5 rounded-sm bg-line-strong/50" /> : <span className="text-[0.9375rem] font-semibold">{de ? "Dein Unternehmen" : "Your business"}</span>}
          </div>
        ))}
      </div>
    );
  return (
    <div className="flex h-full items-center">
      <svg viewBox="0 0 250 96" className="w-full max-w-72">
        {(de ? ["Updates", "Backup", "Status"] : ["Updates", "Backup", "Status"]).map((label, r) => (
          <g key={label} transform={`translate(0 ${r * 34})`}>
            <text x="0" y="17" fontSize="14" fontWeight="500" fill="currentColor">{label}</text>
            {Array.from({ length: 12 }, (_, i) => (
              <path key={i} transform={`translate(${74 + i * 14.5} 4)`} d="M6.500 0h8L8 17H0Z" fill={i === 11 ? "#849dfa" : "currentColor"} opacity={i === 11 ? 1 : 0.85} />
            ))}
          </g>
        ))}
      </svg>
    </div>
  );
}
