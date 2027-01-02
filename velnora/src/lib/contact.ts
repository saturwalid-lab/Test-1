import { z } from "zod";

z.config({ jitless: true }); // zod prüft sonst per new Function(), ob eval erlaubt ist: das meldet unsere CSP

export const SERVICE_IDS = ["call", "webdesign", "branding", "assistants", "consulting", "automation", "visibility", "care", "check", "other"] as const;
export const BUDGET_IDS = ["u1", "u3", "u10", "o10", "open"] as const;
export const TIME_IDS = ["asap", "q", "later", "open"] as const;

const oneLine = (max: number) => z.string().trim().max(max).regex(/^[^\r\n\0]*$/); // keine Header-Injection
const optional = <T extends z.ZodType>(s: T) => z.preprocess((v) => (v === "" ? undefined : v), s.optional());

/** Gemeinsame Regeln für Browser und Server; maßgeblich ist die Prüfung auf dem Server. */
export const ContactSchema = z.object({
  service: z.enum(SERVICE_IDS),
  message: z.string().trim().min(20).max(4000),
  budget: optional(z.enum(BUDGET_IDS)),
  timeframe: optional(z.enum(TIME_IDS)),
  name: oneLine(120).min(2),
  company: oneLine(160).min(1),
  email: z.email().max(200),
  phone: optional(oneLine(40).regex(/^[+\d][\d\s()/.-]{4,}$/)),
});
export type ContactInput = z.infer<typeof ContactSchema>;
export type ContactField = keyof ContactInput;
export const STEP_FIELDS: ContactField[][] = [["service"], ["message", "budget", "timeframe"], ["name", "company", "email", "phone"]];
