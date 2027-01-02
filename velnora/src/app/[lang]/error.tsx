"use client";

import { usePathname } from "next/navigation";

// Eigene Texte, damit nicht das ganze Wörterbuch im Browser landet
const text = {
  de: { title: "Da ist etwas schiefgelaufen", text: "Der Fehler liegt bei uns. Versuche es noch einmal.", retry: "Erneut versuchen" },
  en: { title: "Something went wrong", text: "The mistake is on our side. Please try again.", retry: "Try again" },
};

export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  const t = text[usePathname()?.startsWith("/en") ? "en" : "de"];
  return (
    <main id="inhalt" className="wrap flex min-h-[70svh] flex-col items-start justify-center">
      <h1 className="t-h1">{t.title}</h1>
      <p className="t-lead mt-4">{t.text}</p>
      <button type="button" onClick={reset} className="btn btn-primary mt-8">{t.retry}</button>
    </main>
  );
}
