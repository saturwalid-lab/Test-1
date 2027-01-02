import "server-only";
import nodemailer from "nodemailer";

const env = (k: string) => process.env[k]?.trim() || undefined;

export function mailConfigured() {
  return Boolean(env("SMTP_HOST") && env("MAIL_FROM") && env("MAIL_TO"));
}

/** Versand nur über verschlüsselte Verbindung. Ausnahme ausschließlich für lokale Tests. */
export async function sendMail(msg: { subject: string; text: string; replyTo: { name: string; address: string } }) {
  const host = env("SMTP_HOST")!;
  const port = Number(env("SMTP_PORT") ?? 465);
  const local = host === "127.0.0.1" || host === "localhost";
  const t = nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    requireTLS: port !== 465 && !local,
    ignoreTLS: local,
    auth: env("SMTP_USER") ? { user: env("SMTP_USER")!, pass: process.env.SMTP_PASSWORD ?? "" } : undefined,
    connectionTimeout: 10_000,
    greetingTimeout: 10_000,
    socketTimeout: 15_000,
    disableFileAccess: true,
    disableUrlAccess: true,
  });
  try {
    const info = await t.sendMail({ from: env("MAIL_FROM")!, to: env("MAIL_TO")!, ...msg });
    if (!info.accepted.length) throw new Error("not accepted");
  } finally {
    t.close();
  }
}
