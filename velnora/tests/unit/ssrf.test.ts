import assert from "node:assert/strict";
import http from "node:http";
import type { AddressInfo, LookupFunction } from "node:net";
import { after, before, test } from "node:test";
import { isPublicAddress, parsePublicUrl } from "../../src/lib/public-address.ts";
import { BlockedError, fetchPublic } from "../../src/lib/safe-fetch.ts";

test("private und reservierte Adressen gelten nie als öffentlich", () => {
  for (const ip of ["127.0.0.1", "10.1.2.3", "172.16.0.1", "172.31.255.255", "192.168.1.1", "169.254.169.254", "100.64.0.1", "0.0.0.0", "224.0.0.1", "255.255.255.255", "::1", "::", "fe80::1", "fc00::1", "fd00:ec2::254", "::ffff:127.0.0.1", "::ffff:10.0.0.1", "64:ff9b::a00:1", "2002:7f00:1::", "2001:db8::1", "kein-ip"])
    assert.equal(isPublicAddress(ip), false, ip);
});
test("öffentliche Adressen bleiben erlaubt", () => {
  for (const ip of ["1.1.1.1", "93.184.216.34", "172.32.0.1", "2606:4700:4700::1111", "2a00:1450:4001::1"]) assert.equal(isPublicAddress(ip), true, ip);
});
test("parsePublicUrl lehnt gefährliche Eingaben ab", () => {
  for (const u of ["", "localhost", "http://localhost/", "http://127.0.0.1", "http://2130706433", "http://0x7f.1", "http://0177.0.0.1", "http://[::1]/", "http://10.0.0.1/", "http://1.1.1.1/", "file:///etc/passwd", "ftp://example.com", "gopher://x.de", "javascript:alert(1)", "http://user:pw@firma.de", "https://firma.de:8080", "http://metadata.google.internal", "http://drucker.local", "http://intranet", "http://x.test", "https://a b.de"])
    assert.equal(parsePublicUrl(u), null, u);
});
test("parsePublicUrl ergänzt https und akzeptiert normale Domains", () => {
  assert.equal(parsePublicUrl("firma.de")?.href, "https://firma.de/");
  assert.equal(parsePublicUrl(" http://www.firma.de/start#x ")?.href, "http://www.firma.de/start");
  assert.equal(parsePublicUrl("https://müller.de")?.hostname, "xn--mller-kva.de");
});

const server = http.createServer((req, res) => {
  const to = new URL(req.url!, "http://x").searchParams.get("to");
  if (to) return void res.writeHead(302, { location: to }).end();
  res.writeHead(200, { "content-type": "text/html" });
  res.end(req.url === "/gross" ? "a".repeat(50_000) : "<h1>ok</h1>");
});
let port = 0;
before(() => new Promise<void>((r) => server.listen(0, "127.0.0.1", () => { port = (server.address() as AddressInfo).port; r(); })));
after(() => server.close());
// Nur für den Test: lenkt den ersten Aufruf auf den lokalen Server.
const local = ((_h: string, o: { all?: boolean }, cb: (...a: unknown[]) => void) => (o.all ? cb(null, [{ address: "127.0.0.1", family: 4 }]) : cb(null, "127.0.0.1", 4))) as unknown as LookupFunction;

test("Name, der auf eine interne Adresse zeigt, wird beim Verbindungsaufbau blockiert", async () => {
  await assert.rejects(fetchPublic(new URL(`http://localhost:${port}/`)), BlockedError);
});
test("Weiterleitungen auf interne Ziele werden blockiert", async () => {
  for (const to of ["http://169.254.169.254/latest/meta-data/", "http://127.0.0.1/", "http://localhost/", "file:///etc/passwd", "https://firma.de:22/"])
    await assert.rejects(fetchPublic(new URL(`http://start.de:${port}/?to=${encodeURIComponent(to)}`), { lookup: local }), BlockedError, to);
});
test("Größe der Antwort ist begrenzt", async () => {
  const r = await fetchPublic(new URL(`http://start.de:${port}/gross`), { lookup: local, maxBytes: 1000 });
  assert.equal(r.status, 200);
  const ok = await fetchPublic(new URL(`http://start.de:${port}/`), { lookup: local });
  assert.equal(ok.body, "<h1>ok</h1>");
});
