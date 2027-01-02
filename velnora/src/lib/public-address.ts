import { BlockList, isIP } from "node:net";

/** Alles, was nicht öffentlich geroutet ist. Grundlage des SSRF-Schutzes. */
const blocked = new BlockList();
for (const [net, bits] of [
  ["0.0.0.0", 8], ["10.0.0.0", 8], ["100.64.0.0", 10], ["127.0.0.0", 8], ["169.254.0.0", 16],
  ["172.16.0.0", 12], ["192.0.0.0", 24], ["192.0.2.0", 24], ["192.88.99.0", 24], ["192.168.0.0", 16],
  ["198.18.0.0", 15], ["198.51.100.0", 24], ["203.0.113.0", 24], ["224.0.0.0", 4], ["240.0.0.0", 4],
] as const) blocked.addSubnet(net, bits, "ipv4");

const global6 = new BlockList();
global6.addSubnet("2000::", 3, "ipv6"); // nur Global Unicast erlauben …
const blocked6 = new BlockList(); // … abzüglich Sondernetze und Tunnel, die IPv4 einbetten
for (const [net, bits] of [["2001::", 23], ["2001:db8::", 32], ["2002::", 16], ["3fff::", 20]] as const)
  blocked6.addSubnet(net, bits, "ipv6");

export function isPublicAddress(ip: string) {
  const v = isIP(ip);
  if (v === 4) return !blocked.check(ip, "ipv4");
  if (v === 6) return global6.check(ip, "ipv6") && !blocked6.check(ip, "ipv6");
  return false;
}

/** Normalisiert Nutzereingaben zu einer erlaubten öffentlichen Adresse oder null. */
export function parsePublicUrl(input: string): URL | null {
  const raw = input.trim();
  if (!raw || raw.length > 300 || /\s/.test(raw)) return null;
  let u: URL;
  try {
    u = new URL(/^[a-z][a-z0-9+.-]*:\/\//i.test(raw) ? raw : `https://${raw}`);
  } catch {
    return null;
  }
  if (u.protocol !== "https:" && u.protocol !== "http:") return null;
  if (u.username || u.password || u.port) return null; // Standardports werden von URL entfernt
  const host = u.hostname.replace(/^\[|\]$/g, "").replace(/\.$/, "");
  if (isIP(host)) return null; // Websites haben Domains – IP-Adressen lehnen wir generell ab
  if (!/^(?=.{4,253}$)([a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+(?:[a-z]{2,63}|xn--[a-z0-9-]{2,59})$/i.test(host)) return null;
  if (/\.(local|localhost|internal|intranet|lan|home|corp|test|example|invalid|onion|arpa)$/i.test(host)) return null;
  u.hash = "";
  return u;
}
