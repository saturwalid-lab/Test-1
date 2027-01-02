import "server-only";

const int = (name: string, fallback: number) => {
  const n = Number(process.env[name]);
  return Number.isFinite(n) && n > 0 ? Math.floor(n) : fallback;
};

/** Ohne API-Schlüssel läuft VELA im klar gekennzeichneten Demo-Modus. */
export const velaMode = (): "ai" | "demo" => (process.env.ANTHROPIC_API_KEY?.trim() ? "ai" : "demo");

export const velaConfig = () => ({
  model: process.env.VELA_MODEL?.trim() || "claude-opus-5-6",
  /** Obergrenze je Antwort, einschließlich internem Nachdenken des Modells. */
  maxTokens: int("VELA_MAX_TOKENS", 2000),
  /** Obergrenze pro Tag und Instanz über alle Besucher. */
  dailyTokens: int("VELA_DAILY_TOKEN_LIMIT", 400_000),
});
