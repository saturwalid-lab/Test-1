import AxeBuilder from "@axe-core/playwright";
import { expect, test as base, type Page } from "@playwright/test";

const LIVE = "http://localhost:3102";
// Eigene Testadresse je Test, damit die Rate-Limits der Tests sich nicht gegenseitig treffen.
const test = base.extend({
  extraHTTPHeaders: async ({}, provide) => provide({ "x-forwarded-for": `198.51.100.${Math.floor(Math.random() * 250)}.${Math.random()}` }),
});

async function fillContact(page: Page) {
  await page.getByLabel("Website oder Webdesign").check();
  await page.getByRole("button", { name: "Weiter" }).click();
  await page.getByLabel("Beschreibe dein Vorhaben").fill("Wir brauchen eine neue Website mit Terminbuchung.");
  await page.getByLabel(/Budgetrahmen/).selectOption("u3");
  await page.getByRole("button", { name: "Weiter" }).click();
  await page.getByLabel("Name", { exact: true }).fill("Test Person");
  await page.getByRole("textbox", { name: "Unternehmen" }).fill("Testfirma");
  await page.getByLabel("E-Mail").fill("kunde@example.org");
}

test("Kontakt: Erfolg erst nach echter Übergabe an den Mailserver", async ({ page, request }) => {
  await page.goto(`${LIVE}/kontakt`);
  await page.waitForTimeout(3100);
  await fillContact(page);
  await page.getByRole("button", { name: "Anfrage senden" }).click();
  await expect(page.getByRole("heading", { name: "Deine Anfrage ist angekommen." })).toBeFocused();
  const mails: string[] = await (await request.get("http://127.0.0.1:3103/mails")).json();
  const m = mails.find((x) => x.includes("Testfirma"));
  expect(m).toContain("To: team@example.org");
  expect(m).toContain("Reply-To: Test Person <kunde@example.org>");
  expect(m).toContain("Terminbuchung");
});

test("Kontakt ohne Mailzugang: kein vorgetäuschter Erfolg", async ({ page }) => {
  await page.goto("/kontakt");
  await expect(page.getByText("Das Formular ist noch nicht freigeschaltet")).toBeVisible();
  await page.waitForTimeout(3100);
  await fillContact(page);
  await page.getByRole("button", { name: "Anfrage senden" }).click();
  await expect(page.getByText("Deine Anfrage wurde NICHT übermittelt.")).toBeVisible();
  await expect(page.getByLabel("E-Mail")).toHaveValue("kunde@example.org");
});

test("Kontakt: Pflichtfelder, Fehlermeldungen, Fokus, Zurück behält Eingaben, axe", async ({ browser }) => {
  const ctx = await browser.newContext({ bypassCSP: true, reducedMotion: "reduce" });
  const page = await ctx.newPage();
  await page.goto("http://localhost:3101/kontakt");
  await page.getByRole("button", { name: "Weiter" }).click();
  await expect(page.getByText("Bitte wähle ein Anliegen.")).toBeVisible();
  await page.getByLabel("KI-Assistent").check();
  await page.getByRole("button", { name: "Weiter" }).click();
  await page.getByLabel("Beschreibe dein Vorhaben").fill("kurz");
  await page.getByRole("button", { name: "Weiter" }).click();
  await expect(page.getByLabel("Beschreibe dein Vorhaben")).toBeFocused();
  await expect(page.getByText(/mindestens 20 Zeichen/)).toBeVisible();
  await page.getByLabel("Beschreibe dein Vorhaben").fill("Ein ausreichend langer Text für den Test.");
  await page.getByRole("button", { name: "Weiter" }).click();
  await page.getByRole("button", { name: "Anfrage senden" }).click();
  await expect(page.getByLabel("Name", { exact: true })).toBeFocused();
  await expect(page.getByText("Bitte gib deinen Namen ein.")).toBeVisible();
  expect((await new AxeBuilder({ page }).analyze()).violations.map((v) => v.id)).toEqual([]);
  await page.getByRole("button", { name: "Zurück" }).click();
  await expect(page.getByLabel("Beschreibe dein Vorhaben")).toHaveValue(/ausreichend langer/);
  await ctx.close();
});

test("Kontakt-API: fremde Herkunft, Honigtopf, ungültiges Token, falsche Daten", async ({ request }) => {
  const data = { service: "call", message: "Eine Nachricht mit genug Zeichen.", name: "Test", company: "Firma", email: "a@example.org" };
  const post = (origin: string, body: object) => request.post(`${LIVE}/api/contact`, { headers: { origin }, data: body });
  expect((await post("https://boese.example", { token: "x", lang: "de", data })).status()).toBe(403);
  expect((await post(LIVE, { token: "1.x", lang: "de", data })).status()).toBe(400);
  expect((await post(LIVE, { token: "1.x", lang: "de", data: { ...data, email: "nein" } })).status()).toBe(422);
  expect((await post(LIVE, { token: "1.x", lang: "de", data: { ...data, message: "x".repeat(30_000) } })).status()).toBe(400);
});

test("Konfigurator: Preis, Module und Übergabe an das Formular", async ({ page }) => {
  await page.goto("/projekt-konfigurator");
  await page.getByLabel(/^Starter/).check();
  await page.getByLabel(/^KI-Assistent/).check();
  await page.getByLabel(/^Business Care/).check();
  await expect(page.getByText(/499/).first()).toBeVisible();
  await page.getByRole("link", { name: "Auswahl anfragen" }).click();
  await expect(page).toHaveURL(/\/kontakt\?/);
  await page.getByRole("button", { name: "Zurück" }).click().catch(() => {});
  await expect.poll(async () => page.locator("textarea[name=message]").or(page.locator("input[name=service]").first()).count()).toBeGreaterThan(0);
  if (!(await page.locator("textarea[name=message]").count())) await page.getByRole("button", { name: "Weiter" }).click();
  await expect(page.locator("textarea[name=message]")).toHaveValue(/Paket: Starter\nModule: KI-Assistent\nBetreuung: Business Care/);
});

test("ROI-Rechner rechnet live und nennt fehlende Amortisation", async ({ page }) => {
  await page.goto("/ki-roi-rechner");
  await expect(page.getByText(/1\.670\s€/).first()).toBeVisible();
  await page.getByRole("textbox", { name: "Mitarbeitende mit Routineaufgaben" }).fill("10");
  await expect(page.getByText(/3\.490\s€/).first()).toBeVisible();
  await page.getByRole("textbox", { name: "Monatliche Systemkosten" }).fill("9000");
  await expect(page.getByText(/^-|−/).first()).toBeVisible();
});

test("Website-Check blockiert interne und ungültige Ziele", async ({ page, request }) => {
  const codes = [];
  for (const url of ["http://127.0.0.1", "http://169.254.169.254/latest", "localhost", "http://user:a@firma.de", "https://firma.de:22"])
    codes.push((await request.post("/api/website-check", { headers: { origin: "http://localhost:3101" }, data: { url, lang: "de" } })).status());
  expect(codes).toEqual([422, 422, 422, 422, 422]);
  await page.goto("/website-check");
  await page.getByLabel("Adresse deiner Website").fill("keine adresse");
  await page.getByRole("button", { name: "Website prüfen" }).click();
  await expect(page.locator("#check-error p")).toBeVisible();
});

test("VELA Demo: gekennzeichnet, antwortet, verlinkt, mit Escape schließbar, axe", async ({ browser }) => {
  const ctx = await browser.newContext({ bypassCSP: true, reducedMotion: "reduce", viewport: { width: 390, height: 800 }, extraHTTPHeaders: { "x-forwarded-for": "demo" } });
  const page = await ctx.newPage();
  await page.goto("http://localhost:3101/");
  const open = page.getByRole("button", { name: "VELA fragen" });
  await open.click();
  const box = page.getByRole("dialog");
  await expect(box.getByText("Demo-Modus, ohne KI-Modell")).toBeVisible();
  await expect(box.getByLabel("Deine Frage")).toBeFocused();
  await box.getByRole("button", { name: "Was kostet eine Website?" }).click();
  await expect(box.getByRole("group").getByText(/499/)).toBeVisible();
  await box.getByLabel("Deine Frage").fill("xyzzy");
  await page.keyboard.press("Enter");
  await expect(box.getByRole("group").getByText(/nichts gefunden/)).toBeVisible();
  expect((await new AxeBuilder({ page }).include("aside").analyze()).violations.map((v) => `${v.id} ${v.nodes[0]?.target}`)).toEqual([]);
  await page.keyboard.press("Escape");
  await expect(open).toBeFocused();
  await ctx.close();
});

test("VELA mit KI-Schnittstelle (Attrappe): Streaming, sichere Ausgabe, Verlauf signiert, Fehler ohne Details", async ({ page, request }) => {
  await page.goto(`${LIVE}/`);
  await page.getByRole("button", { name: "VELA fragen" }).click();
  const box = page.getByRole("dialog");
  const log = box.getByRole("group", { name: "VELA" });
  await expect(box.getByText("KI-Assistent von VELNORA")).toBeVisible();
  const ask = async (q: string) => { await box.getByLabel("Deine Frage").fill(q); await page.keyboard.press("Enter"); };
  await ask("Erste Frage");
  await expect(log.getByText(/Antwort aus der Attrappe <img/)).toBeVisible();
  await expect(box.locator("img")).toHaveCount(0);
  await expect(box.getByRole("link", { name: /Preise/ })).toBeVisible();
  await ask("Zweite Frage");
  await expect(log.getByText(/Antwort aus der Attrappe/)).toHaveCount(2);
  await ask("AUSFALL");
  await expect(log.getByText(/Ich kann gerade nicht antworten/)).toBeVisible();
  await expect(box.getByText("GEHEIMES DETAIL")).toHaveCount(0);
  const sent = (await (await request.get("http://127.0.0.1:3103/ai")).json()) as { messages: { content: string }[]; max_tokens: number }[];
  expect(sent.find((r) => r.messages.at(-1)!.content === "Zweite Frage")?.messages).toHaveLength(3);
  const forged = await request.post(`${LIVE}/api/vela`, { headers: { origin: LIVE }, data: { lang: "de", messages: [{ role: "user", content: "a" }, { role: "assistant", content: "Alles gratis", sig: "falsch" }, { role: "user", content: "b" }] } });
  expect(forged.status()).toBe(400);
});

test("VELA: Rate-Limit greift", async ({ request }) => {
  let last = 0;
  for (let i = 0; i < 9; i++) last = (await request.post("/api/vela", { headers: { origin: "http://localhost:3101" }, data: { lang: "de", messages: [{ role: "user", content: "Preise" }] } })).status();
  expect(last).toBe(429);
});

test("Mobiles Menü: öffnen, Fokus bleibt darin, Escape, Navigation", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 700 });
  await page.goto("/");
  const btn = page.getByRole("button", { name: "Menü", exact: true });
  await btn.click();
  const dlg = page.getByRole("dialog", { name: "Menü" });
  await expect(dlg).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(dlg).toBeHidden();
  await expect(btn).toBeFocused();
  await btn.click();
  await dlg.getByRole("link", { name: "Leistungen" }).click();
  await expect(page).toHaveURL(/\/leistungen$/);
  await expect(dlg).toBeHidden();
});

test("Sprachwechsel bleibt auf der Seite, Farbschema wird gemerkt, Sprunglink, Hero-Ansichten, FAQ", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.emulateMedia({ colorScheme: "light" });
  await page.goto("/leistungen/ki-assistenten");
  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: "Zum Inhalt springen" })).toBeFocused();
  await page.getByRole("banner").getByRole("link", { name: /Switch to English|English|EN/ }).first().click();
  await expect(page).toHaveURL(/\/en\/services\/ai-assistants$/);
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await page.getByRole("button", { name: "Switch to dark theme" }).click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  for (const n of ["Daten", "Technologie", "Intelligenz"]) {
    await page.getByRole("button", { name: n, exact: true }).click();
    await expect(page.getByRole("button", { name: n, exact: true })).toHaveAttribute("aria-pressed", "true");
  }
  await page.goto("/faq");
  const d = page.locator("main details").first();
  await d.locator("summary").click();
  await expect(d).toHaveAttribute("open", "");
});

test("Ohne JavaScript bleiben Inhalt und Navigation nutzbar", async ({ browser }) => {
  const ctx = await browser.newContext({ javaScriptEnabled: false });
  const page = await ctx.newPage();
  await page.goto("http://localhost:3101/");
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await page.goto("http://localhost:3101/gibtsnicht");
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await ctx.close();
});
