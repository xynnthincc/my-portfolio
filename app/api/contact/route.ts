import { profile } from "@/content/profile";
import {
  hasContactErrors,
  normalizeContactInput,
  validateContactInput,
  type ContactApiResponse,
  type ContactInput,
} from "@/lib/contact/validation";

const RESEND_ENDPOINT = "https://api.resend.com/emails";
const DEFAULT_FROM = "Portfolio Contact <onboarding@resend.dev>";
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX_ATTEMPTS = 5;
const MIN_FILL_TIME_MS = 1500;
const MAX_BODY_LENGTH = 20_000;
const RESEND_TIMEOUT_MS = 10_000;

/**
 * Best-effort, per-instance rate limiting. Serverless instances do not share
 * memory, so this complements (rather than replaces) edge/platform protections.
 */
const attemptsByIp = new Map<string, number[]>();

function respond(body: ContactApiResponse, status: number) {
  return Response.json(body, {
    status,
    headers: { "Cache-Control": "no-store" },
  });
}

function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }
  return request.headers.get("x-real-ip")?.trim() || "unknown";
}

function isRateLimited(ip: string, now: number): boolean {
  if (attemptsByIp.size > 1000) attemptsByIp.clear();

  for (const [key, timestamps] of attemptsByIp) {
    const recent = timestamps.filter((time) => now - time < RATE_LIMIT_WINDOW_MS);
    if (recent.length === 0) attemptsByIp.delete(key);
    else attemptsByIp.set(key, recent);
  }

  const recent = attemptsByIp.get(ip) ?? [];
  if (recent.length >= RATE_LIMIT_MAX_ATTEMPTS) return true;
  recent.push(now);
  attemptsByIp.set(ip, recent);
  return false;
}

function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (character) => {
    switch (character) {
      case "&":
        return "&amp;";
      case "<":
        return "&lt;";
      case ">":
        return "&gt;";
      case '"':
        return "&quot;";
      default:
        return "&#39;";
    }
  });
}

function singleLine(value: string): string {
  return value.replace(/[\r\n\t]+/g, " ").replace(/\s{2,}/g, " ").trim();
}

function buildEmail(values: ContactInput) {
  const name = singleLine(values.name);
  const subject = singleLine(values.subject);
  const cleanSubject = subject
    ? `[Portfolio] ${subject} — ${name}`
    : `[Portfolio] New message from ${name}`;

  const text = [
    "New message from the portfolio contact form.",
    "",
    `Name: ${name}`,
    `Email: ${values.email}`,
    `Subject: ${subject || "—"}`,
    "",
    "Message:",
    values.message,
  ].join("\n");

  const messageHtml = escapeHtml(values.message).replace(/\r?\n/g, "<br />");
  const html = `
    <div style="font-family: Arial, Helvetica, sans-serif; font-size: 15px; line-height: 1.6; color: #171815;">
      <p style="margin: 0 0 16px;">New message from the portfolio contact form.</p>
      <table role="presentation" cellpadding="0" cellspacing="0" style="margin: 0 0 20px; border-collapse: collapse;">
        <tr><td style="padding: 4px 16px 4px 0; color: #62645C;">Name</td><td style="padding: 4px 0;">${escapeHtml(name)}</td></tr>
        <tr><td style="padding: 4px 16px 4px 0; color: #62645C;">Email</td><td style="padding: 4px 0;">${escapeHtml(values.email)}</td></tr>
        <tr><td style="padding: 4px 16px 4px 0; color: #62645C;">Subject</td><td style="padding: 4px 0;">${escapeHtml(subject || "—")}</td></tr>
      </table>
      <p style="margin: 0 0 8px; color: #62645C;">Message</p>
      <p style="margin: 0; white-space: normal;">${messageHtml}</p>
    </div>
  `.trim();

  return { subject: cleanSubject, text, html };
}

export async function POST(request: Request) {
  const contentType = request.headers.get("content-type") ?? "";
  if (!contentType.toLowerCase().includes("application/json")) {
    return respond({ ok: false, error: "INVALID" }, 400);
  }

  let payload: Record<string, unknown>;
  try {
    const rawBody = await request.text();
    if (rawBody.length > MAX_BODY_LENGTH) {
      return respond({ ok: false, error: "INVALID" }, 400);
    }
    const parsed: unknown = JSON.parse(rawBody);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return respond({ ok: false, error: "INVALID" }, 400);
    }
    payload = parsed as Record<string, unknown>;
  } catch {
    return respond({ ok: false, error: "INVALID" }, 400);
  }

  const values = normalizeContactInput({
    name: payload.name,
    email: payload.email,
    subject: payload.subject,
    message: payload.message,
  });

  const errors = validateContactInput(values);
  if (hasContactErrors(errors)) {
    return respond({ ok: false, error: "INVALID" }, 400);
  }

  const now = Date.now();

  // Honeypot and fill-time checks: silently accept so bots get no signal.
  const honeypot = typeof payload.website === "string" ? payload.website.trim() : "";
  const startedAt = typeof payload.startedAt === "number" ? payload.startedAt : NaN;
  const tooFast = !Number.isFinite(startedAt) || now - startedAt < MIN_FILL_TIME_MS;
  if (honeypot || tooFast) {
    return respond({ ok: true }, 200);
  }

  const apiKey = process.env.RESEND_API_KEY?.trim();
  const toEmail = process.env.CONTACT_TO_EMAIL?.trim() || profile.email;
  if (!apiKey || !toEmail) {
    console.error("[contact] Missing RESEND_API_KEY or destination email.");
    return respond({ ok: false, error: "NOT_CONFIGURED" }, 503);
  }

  if (isRateLimited(getClientIp(request), now)) {
    return respond({ ok: false, error: "RATE_LIMITED" }, 429);
  }

  const fromEmail = process.env.CONTACT_FROM_EMAIL?.trim() || DEFAULT_FROM;
  const email = buildEmail(values);

  try {
    const resendResponse = await fetch(RESEND_ENDPOINT, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: values.email,
        subject: email.subject,
        text: email.text,
        html: email.html,
      }),
      signal: AbortSignal.timeout(RESEND_TIMEOUT_MS),
    });

    if (!resendResponse.ok) {
      const detail = await resendResponse.text().catch(() => "");
      console.error(
        "[contact] Resend API error:",
        resendResponse.status,
        detail.slice(0, 500),
      );
      return respond({ ok: false, error: "SEND_FAILED" }, 502);
    }
  } catch (error) {
    console.error(
      "[contact] Failed to reach Resend:",
      error instanceof Error ? error.name : "unknown error",
    );
    return respond({ ok: false, error: "SEND_FAILED" }, 502);
  }

  return respond({ ok: true }, 200);
}
