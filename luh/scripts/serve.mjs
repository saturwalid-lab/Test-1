// Minimaler statischer Server für die lokale Vorschau des Exports (out/).
// Nur lokal (127.0.0.1), sendet zusätzlich "X-Robots-Tag: noindex".
import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { extname, join, normalize, resolve } from "node:path";

const root = resolve(process.cwd(), "out");
const port = Number(process.env.PORT || 3000);
const host = process.env.HOST || "127.0.0.1";

const types = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".ico": "image/x-icon",
  ".json": "application/json",
  ".txt": "text/plain; charset=utf-8",
  ".xml": "application/xml; charset=utf-8",
  ".woff2": "font/woff2",
  ".webmanifest": "application/manifest+json",
};

async function resolveFile(urlPath) {
  const clean = normalize(decodeURIComponent(urlPath.split("?")[0])).replace(/^(\.\.[/\\])+/, "");
  let file = join(root, clean);
  if (!file.startsWith(root)) return null;
  try {
    const s = await stat(file);
    if (s.isDirectory()) file = join(file, "index.html");
    await stat(file);
    return file;
  } catch {
    try {
      await stat(file + ".html");
      return file + ".html";
    } catch {
      return null;
    }
  }
}

createServer(async (req, res) => {
  const headers = { "X-Robots-Tag": "noindex, nofollow", "X-Content-Type-Options": "nosniff" };
  const url = req.url || "/";
  // Verzeichnisse ohne Slash → mit Slash (wie trailingSlash: true)
  if (!url.split("?")[0].endsWith("/") && !extname(url.split("?")[0])) {
    try {
      const s = await stat(join(root, decodeURIComponent(url.split("?")[0])));
      if (s.isDirectory()) {
        res.writeHead(308, { ...headers, Location: url.replace(/(\?|$)/, "/$1") });
        return res.end();
      }
    } catch {}
  }
  const file = await resolveFile(url);
  if (!file) {
    const body = await readFile(join(root, "404.html")).catch(() => "Nicht gefunden");
    res.writeHead(404, { ...headers, "Content-Type": types[".html"] });
    return res.end(body);
  }
  const body = await readFile(file);
  res.writeHead(200, { ...headers, "Content-Type": types[extname(file)] || "application/octet-stream" });
  res.end(body);
}).listen(port, host, () => {
  console.log(`Vorschau: http://localhost:${port}/  (Ordner: out/)`);
});
