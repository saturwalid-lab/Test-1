import assert from "node:assert/strict";
import { test } from "node:test";
import { ContactSchema } from "../../src/lib/contact.ts";
import { analyzeHtml } from "../../src/lib/html-checks.ts";
import { rateLimit } from "../../src/lib/rate-limit.ts";
import { calcRoi } from "../../src/lib/roi.ts";
import { href, keyFromSlug, LANGS, routeKeys, routes } from "../../src/lib/routes.ts";
import { checkFormToken, clientKey, issueFormToken, readJson, sameOrigin, sign, verify } from "../../src/lib/security.ts";
import { demoAnswer } from "../../src/lib/vela/demo.ts";

test("ROI: Rechenweg stimmt mit Handrechnung überein", () => {
  const r = calcRoi({ employees: 5, hoursPerWeek: 6, hourlyCost: 35, automatable: 40, systemCost: 150, setupCost: 2500 });
  assert.equal(r.hoursMonth, 52);
  assert.equal(r.gross, 1820);
  assert.equal(r.net, 1670);
  assert.equal(r.year, 20040);
  assert.ok(Math.abs(r.payback! - 2500 / 1670) < 1e-9);
});
test("ROI: kein positives Ergebnis, keine Amortisation", () => {
  const r = calcRoi({ employees: 1, hoursPerWeek: 1, hourlyCost: 20, automatable: 10, systemCost: 500, setupCost: 1000 });
  assert.ok(r.net < 0);
  assert.equal(r.payback, null);
});

test("Routen sind je Sprache eindeutig und kollidieren nicht", () => {
  for (const l of LANGS) assert.equal(new Set(routeKeys.map((k) => routes[k][l])).size, routeKeys.length);
  assert.equal(href("de", "home"), "/");
  assert.equal(href("en", "home"), "/en");
  assert.equal(href("en", "contact", { thema: "check" }), "/en/contact?thema=check");
  assert.equal(keyFromSlug("services", "ki-assistenten"), "services/assistants");
  assert.equal(keyFromSlug("services", "gibtsnicht"), undefined);
});

const base = { service: "call", message: "Wir brauchen eine neue Website.", name: "Test Person", company: "Testfirma", email: "test@example.org" };
test("Kontakt: gültige und ungültige Eingaben", () => {
  assert.ok(ContactSchema.safeParse({ ...base, budget: "", phone: "" }).success);
  assert.ok(ContactSchema.safeParse({ ...base, phone: "+49 (0)511 123-45" }).success);
  for (const bad of [{ email: "x" }, { message: "kurz" }, { service: "hack" }, { name: "A\r\nBcc: x@y.de" }, { company: "" }, { phone: "abc" }, { message: "x".repeat(4001) }])
    assert.equal(ContactSchema.safeParse({ ...base, ...bad }).success, false, JSON.stringify(bad).slice(0, 60));
});

test("Formular-Token: Zeitfenster und Fälschungsschutz", () => {
  const now = 1_800_000_000_000;
  const t = issueFormToken(now);
  assert.equal(checkFormToken(t, now + 1000), "too_fast");
  assert.equal(checkFormToken(t, now + 5000), "ok");
  assert.equal(checkFormToken(t, now + 13 * 3_600_000), "expired");
  assert.equal(checkFormToken(`${now - 9000}.${t.split(".")[1]}`, now), "invalid");
  assert.equal(checkFormToken("", now), "invalid");
});
test("Signaturen sind zweckgebunden", () => {
  assert.ok(verify("vela", "Hallo", sign("vela", "Hallo")));
  assert.equal(verify("vela", "Hallo!", sign("vela", "Hallo")), false);
  assert.equal(verify("form", "Hallo", sign("vela", "Hallo")), false);
});
test("sameOrigin lehnt fremde Herkunft, fehlenden Origin und falschen Typ ab", () => {
  const req = (h: Record<string, string>) => sameOrigin(new Request("http://firma.de/api", { method: "POST", headers: { host: "firma.de", ...h } }));
  assert.ok(req({ origin: "https://firma.de", "content-type": "application/json" }));
  assert.equal(req({ origin: "https://boese.de", "content-type": "application/json" }), false);
  assert.equal(req({ "content-type": "application/json" }), false);
  assert.equal(req({ origin: "https://firma.de", "content-type": "text/plain" }), false);
  assert.equal(req({ origin: "https://firma.de", "content-type": "application/json", "sec-fetch-site": "cross-site" }), false);
});
test("clientKey: vom Client gefälschte X-Forwarded-For-Einträge zählen nicht", () => {
  const k = (v: string) => clientKey(new Headers({ "x-forwarded-for": v }));
  assert.equal(k("1.1.1.1, 9.9.9.9"), k("2.2.2.2, 9.9.9.9"));
  assert.notEqual(k("9.9.9.8"), k("9.9.9.9"));
  assert.ok(!k("9.9.9.9").includes("9.9.9.9"));
});
test("readJson begrenzt die Größe", async () => {
  const r = (b: string) => new Request("http://x", { method: "POST", body: b });
  assert.deepEqual(await readJson(r('{"a":1}'), 100), { a: 1 });
  assert.equal(await readJson(r(JSON.stringify("x".repeat(200))), 100), undefined);
  assert.equal(await readJson(r("{kaputt"), 100), undefined);
});
test("Rate-Limit: Grenze und Ablauf", () => {
  for (let i = 0; i < 3; i++) assert.ok(rateLimit("t", 3, 1000, 100).ok);
  assert.equal(rateLimit("t", 3, 1000, 200).ok, false);
  assert.ok(rateLimit("t", 3, 1000, 1101).ok);
  assert.ok(rateLimit("andere", 3, 1000, 200).ok);
});

const meta = { https: true, status: 200, ms: 120 };
test("Website-Prüfung bewertet nur, was im HTML steht", () => {
  const good = analyzeHtml(`<!doctype html><html lang="de"><head><title>Tischlerei Muster aus Hannover</title><meta name="description" content="${"Beschreibung ".repeat(6)}"><meta name="viewport" content="width=device-width"><script type="application/ld+json">{}</script></head><body><h1>A</h1><img src=a alt=""></body></html>`, meta);
  assert.deepEqual(good.filter((c) => c.status !== "ok"), []);
  const bad = Object.fromEntries(analyzeHtml("<html><head><!-- <title>x</title> --><meta name=robots content=noindex></head><body><svg><title>Icon</title></svg><img src=a><h1>a</h1><h1>b</h1></body></html>", { https: false, status: 500, ms: 3000 }).map((c) => [c.id, c]));
  for (const [id, s] of Object.entries({ https: "bad", status: "bad", response: "warn", title: "bad", description: "bad", viewport: "bad", h1: "warn", lang: "warn", alt: "warn", schema: "warn", index: "warn" })) assert.equal(bad[id]?.status, s, id);
  assert.equal(bad.title?.value, undefined);
});

test("VELA-Demo: passende Themen, keine erfundene Antwort", () => {
  assert.equal(demoAnswer("Was kostet eine Website?", "de")?.link, "pricing");
  assert.ok(demoAnswer("How much does a website cost?", "en")?.text.match(/[a-z]/));
  assert.equal(demoAnswer("xyzzy qwertz", "de"), null);
});
