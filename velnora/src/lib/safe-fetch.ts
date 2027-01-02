import "server-only";
import { lookup as dnsLookup } from "node:dns";
import type { LookupFunction } from "node:net";
import http from "node:http";
import https from "node:https";
import { createBrotliDecompress, createGunzip, createInflate } from "node:zlib";
import type { Readable } from "node:stream";
import { isPublicAddress, parsePublicUrl } from "./public-address.ts";

export class BlockedError extends Error {}

/**
 * DNS-Prüfung im Verbindungsaufbau selbst: Der Socket nutzt exakt die geprüfte Adresse,
 * DNS-Rebinding zwischen Prüfung und Verbindung ist damit ausgeschlossen.
 */
const guardedLookup: LookupFunction = (hostname, options, cb) => {
  dnsLookup(hostname, { all: true, verbatim: true }, (err, addrs) => {
    if (err) return cb(err, "", 4);
    if (!addrs.length || addrs.some((a) => !isPublicAddress(a.address))) return cb(new BlockedError("blocked"), "", 4);
    if (options.all) (cb as unknown as (e: null, a: typeof addrs) => void)(null, addrs);
    else cb(null, addrs[0]!.address, addrs[0]!.family);
  });
};

type Hop = { status: number; headers: http.IncomingHttpHeaders; body: string; ms: number; location?: string };

function once(u: URL, maxBytes: number, signal: AbortSignal, lookup: LookupFunction): Promise<Hop> {
  const start = performance.now();
  return new Promise((resolve, reject) => {
    const req = (u.protocol === "https:" ? https : http).request(
      u,
      {
        method: "GET",
        lookup,
        agent: false,
        signal,
        maxHeaderSize: 32_768,
        headers: {
          "user-agent": "Mozilla/5.0 (compatible; VelnoraSiteCheck/1.0)",
          accept: "text/html,application/xhtml+xml",
          "accept-encoding": "gzip, deflate, br",
        },
      },
      (res) => {
        const ms = Math.round(performance.now() - start);
        const status = res.statusCode ?? 0;
        if (status >= 300 && status < 400 && res.headers.location) {
          res.destroy();
          return resolve({ status, headers: res.headers, body: "", ms, location: res.headers.location });
        }
        const enc = res.headers["content-encoding"];
        const dec = enc === "br" ? createBrotliDecompress() : enc === "gzip" ? createGunzip() : enc === "deflate" ? createInflate() : null;
        const stream: Readable = dec ? res.pipe(dec) : res;
        const chunks: Buffer[] = [];
        let size = 0;
        const finish = () => resolve({ status, headers: res.headers, body: Buffer.concat(chunks).toString("utf8"), ms });
        stream.on("data", (c: Buffer) => {
          size += c.length;
          chunks.push(c);
          if (size > maxBytes) {
            finish();
            req.destroy();
          }
        });
        stream.on("end", finish);
        stream.on("error", reject);
        res.on("error", reject);
      },
    );
    req.on("error", reject);
    req.end();
  });
}

/** GET mit SSRF-Schutz: jede Weiterleitung wird neu geprüft, Zeit und Größe sind begrenzt. `lookup` wird nur in Tests ersetzt. */
export async function fetchPublic(start: URL, { maxBytes = 1_500_000, timeoutMs = 9_000, maxRedirects = 4, lookup = guardedLookup } = {}) {
  const signal = AbortSignal.timeout(timeoutMs);
  let url = start;
  for (let i = 0; i <= maxRedirects; i++) {
    const hop = await once(url, maxBytes, signal, lookup);
    if (!hop.location) return { ...hop, url, redirects: i };
    const next = parsePublicUrl(new URL(hop.location, url).toString());
    if (!next) throw new BlockedError("blocked redirect");
    url = next;
  }
  throw new Error("too many redirects");
}
