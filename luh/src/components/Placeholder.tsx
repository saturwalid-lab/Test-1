/** Klar markierter Platzhalter für noch fehlende Betreiberangaben. */
export function Ph({ children }: { children: string }) {
  return (
    <span className="ph">
      <span className="sr-only">Platzhalter: </span>[{children}]
    </span>
  );
}
