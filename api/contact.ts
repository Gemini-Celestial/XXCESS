import type { IncomingMessage, ServerResponse } from "node:http";

/**
 * Emails a message from the website's contact form to the society, at /api/contact.
 *
 * Uses Resend (resend.com) to send the email. It needs these settings (in Vercel:
 * Project > Settings > Environment Variables):
 *   RESEND_API_KEY      the API key from your Resend account (required)
 *   CONTACT_TO_EMAIL    where messages are delivered (default: nicesaunilag@gmail.com)
 *   CONTACT_FROM_EMAIL  who the email appears to come from (default: Resend's test sender)
 */

const TO = process.env.CONTACT_TO_EMAIL || "nicesaunilag@gmail.com";
const FROM = process.env.CONTACT_FROM_EMAIL || "CESS Website <onboarding@resend.dev>";
const KEY = process.env.RESEND_API_KEY;

const MAX_BODY_BYTES = 20_000;

type Message = { name: string; email: string; topic: string; message: string };

function reply(res: ServerResponse, status: number, body: Record<string, unknown>) {
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Cache-Control", "no-store");
  res.end(JSON.stringify(body));
}

/** Reads the JSON the form sent (Vercel may already have read it). */
async function readJson(req: IncomingMessage): Promise<unknown> {
  const preRead = (req as IncomingMessage & { body?: unknown }).body;
  if (preRead !== undefined && preRead !== null && preRead !== "") {
    return typeof preRead === "string" ? JSON.parse(preRead) : preRead;
  }
  const chunks: Buffer[] = [];
  let size = 0;
  for await (const chunk of req) {
    size += (chunk as Buffer).length;
    if (size > MAX_BODY_BYTES) throw new Error("too large");
    chunks.push(chunk as Buffer);
  }
  return JSON.parse(Buffer.concat(chunks).toString("utf8"));
}

/** One line only, so nothing a visitor types can add extra email headers. */
const oneLine = (value: unknown, max: number) =>
  (typeof value === "string" ? value : "").replace(/[\r\n\t]+/g, " ").trim().slice(0, max);

/** Checks the form fields. Returns the cleaned message, or null if something is missing or wrong. */
export function validate(input: unknown): Message | null {
  if (typeof input !== "object" || input === null) return null;
  const data = input as Record<string, unknown>;
  const name = oneLine(data.name, 100);
  const email = oneLine(data.email, 200);
  const topic = oneLine(data.topic, 100) || "General";
  const message = (typeof data.message === "string" ? data.message : "").trim().slice(0, 5000);
  if (!name || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return null;
  return { name, email, topic, message };
}

export default async function handler(req: IncomingMessage, res: ServerResponse) {
  if (req.method !== "POST") return reply(res, 405, { error: "method_not_allowed" });

  // Only accept the form from this site itself.
  const origin = req.headers.origin;
  if (origin) {
    let sameSite = false;
    try {
      sameSite = new URL(origin).host === req.headers.host;
    } catch {
      sameSite = false;
    }
    if (!sameSite) return reply(res, 403, { error: "forbidden" });
  }

  let input: unknown;
  try {
    input = await readJson(req);
  } catch {
    return reply(res, 400, { error: "bad_request" });
  }

  // Hidden field that people never see; spam robots fill it in. Pretend it worked and drop it.
  if (typeof input === "object" && input !== null && (input as Record<string, unknown>).company) {
    return reply(res, 200, { ok: true });
  }

  const message = validate(input);
  if (!message) return reply(res, 400, { error: "invalid" });

  if (!KEY) {
    console.error("RESEND_API_KEY is not set, so the contact message could not be sent.");
    return reply(res, 503, { error: "not_configured" });
  }

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: FROM,
        to: [TO],
        reply_to: message.email,
        subject: `CESS website: ${message.topic} (from ${message.name})`,
        text: `Name: ${message.name}\nEmail: ${message.email}\nTopic: ${message.topic}\n\n${message.message}\n`,
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!response.ok) {
      console.error("Resend rejected the message:", response.status, await response.text());
      return reply(res, 502, { error: "send_failed" });
    }
    return reply(res, 200, { ok: true });
  } catch (error) {
    console.error("Could not reach Resend:", error);
    return reply(res, 502, { error: "send_failed" });
  }
}
