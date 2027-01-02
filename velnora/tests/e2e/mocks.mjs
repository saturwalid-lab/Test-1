/** Lokale Attrappen nur für Tests: SMTP-Empfänger (3104) und eine Messages-API (3103). */
import http from "node:http";
import net from "node:net";

const mails = [];
const aiRequests = [];

net.createServer((s) => {
  let data = null;
  let buf = "";
  s.on("error", () => {});
  s.write("220 test\r\n");
  s.on("data", (c) => {
    buf += c.toString("utf8");
    for (let i; (i = buf.indexOf("\r\n")) >= 0; ) {
      const l = buf.slice(0, i);
      buf = buf.slice(i + 2);
      if (data) {
        if (l === ".") { mails.push(data.join("\n")); data = null; s.write("250 ok\r\n"); } else data.push(l);
      } else if (/^DATA/i.test(l)) { data = []; s.write("354 go\r\n"); }
      else if (/^QUIT/i.test(l)) s.end("221 bye\r\n");
      else s.write("250 ok\r\n");
    }
  });
}).listen(3104, "127.0.0.1");

http.createServer(async (req, res) => {
  if (req.url === "/health") return void res.end("ok");
  if (req.url === "/mails") return void res.end(JSON.stringify(mails));
  if (req.url === "/ai") return void res.end(JSON.stringify(aiRequests));
  let body = "";
  for await (const c of req) body += c;
  const r = JSON.parse(body);
  aiRequests.push(r);
  if (r.messages.at(-1).content.includes("AUSFALL")) return void res.writeHead(400, { "content-type": "application/json" }).end('{"type":"error","error":{"type":"invalid_request_error","message":"GEHEIMES DETAIL"}}');
  res.writeHead(200, { "content-type": "text/event-stream" });
  const ev = (type, o) => res.write(`event: ${type}\ndata: ${JSON.stringify({ type, ...o })}\n\n`);
  ev("message_start", { message: { id: "m", type: "message", role: "assistant", model: r.model, content: [], stop_reason: null, stop_sequence: null, usage: { input_tokens: 10, output_tokens: 1 } } });
  ev("content_block_start", { index: 0, content_block: { type: "text", text: "" } });
  for (const t of ["Antwort ", "aus der Attrappe ", "<img src=x onerror=alert(1)> [[pricing]]"]) ev("content_block_delta", { index: 0, delta: { type: "text_delta", text: t } });
  ev("content_block_stop", { index: 0 });
  ev("message_delta", { delta: { stop_reason: "end_turn", stop_sequence: null }, usage: { output_tokens: 20 } });
  ev("message_stop", {});
  res.end();
}).listen(3103, "127.0.0.1");
