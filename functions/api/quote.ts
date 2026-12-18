/**
 * Cloudflare Pages Function: POST /api/quote
 *
 * Receives the quote form (JSON from the script, or a normal form post
 * when JavaScript is unavailable), filters spam, and delivers the lead.
 *
 * Environment variables (Pages → Settings → Variables and Secrets):
 *   RESEND_API_KEY        send the lead by email through Resend
 *   QUOTE_TO_EMAIL        where leads go (required with RESEND_API_KEY)
 *   QUOTE_FROM_EMAIL      verified sender, e.g. "Website <quotes@yourdomain>"
 *   QUOTE_WEBHOOK_URL     optional: also POST the lead as JSON (CRM, Zapier, Slack)
 *   TURNSTILE_SECRET_KEY  optional: verify an invisible Turnstile token
 *
 * At least one of RESEND_API_KEY or QUOTE_WEBHOOK_URL must be set,
 * otherwise the function answers 503 and the form shows its error state.
 *
 * Spam protection without a visible puzzle: a honeypot field, a minimum
 * fill time, and (optionally) Turnstile in invisible mode.
 */

interface Env {
  RESEND_API_KEY?: string;
  QUOTE_TO_EMAIL?: string;
  QUOTE_FROM_EMAIL?: string;
  QUOTE_WEBHOOK_URL?: string;
  TURNSTILE_SECRET_KEY?: string;
}

interface Context {
  request: Request;
  env: Env;
}

type Lead = {
  building_type: string;
  building: string;
  units: string;
  scope: string[];
  details: string;
  timing: string;
  meeting_date: string;
  name: string;
  role: string;
  email: string;
  phone: string;
};

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MIN_FILL_MS = 3000;

const clean = (value: unknown, max = 300) =>
  String(value ?? "")
    .replace(/[\u0000-\u0008\u000b-\u001f]/g, "")
    .trim()
    .slice(0, max);

export async function onRequestPost({ request, env }: Context): Promise<Response> {
  const wantsJson = (request.headers.get("accept") ?? "").includes("application/json");
  const reply = (status: number, body: Record<string, unknown>, message: string) =>
    wantsJson
      ? Response.json(body, { status, headers: { "cache-control": "no-store" } })
      : status < 300
        ? Response.redirect(new URL("/thanks", request.url).toString(), 303)
        : htmlError(status, message);

  // Parse JSON or a regular form post into one shape.
  let raw: Record<string, unknown>;
  try {
    if ((request.headers.get("content-type") ?? "").includes("application/json")) {
      raw = (await request.json()) as Record<string, unknown>;
    } else {
      const form = await request.formData();
      raw = Object.fromEntries(form.entries());
      raw.scope = form.getAll("scope");
    }
  } catch {
    return reply(400, { ok: false, error: "bad_request" }, "We couldn't read that request.");
  }

  // Spam checks: answer as if it worked so bots learn nothing.
  const tooFast = typeof raw.elapsed_ms === "number" && raw.elapsed_ms < MIN_FILL_MS;
  if (clean(raw.company_website) || tooFast) {
    return reply(200, { ok: true }, "");
  }

  const lead: Lead = {
    building_type: clean(raw.building_type),
    building: clean(raw.building),
    units: clean(raw.units, 6),
    scope: (Array.isArray(raw.scope) ? raw.scope : [raw.scope]).map((s) => clean(s)).filter(Boolean),
    details: clean(raw.details, 2000),
    timing: clean(raw.timing),
    meeting_date: clean(raw.meeting_date, 20),
    name: clean(raw.name),
    role: clean(raw.role),
    email: clean(raw.email),
    phone: clean(raw.phone, 40),
  };

  const errors: Record<string, string> = {};
  if (!lead.building_type) errors.building_type = "Choose the type of building.";
  if (!lead.building) errors.building = "Enter the building name or address.";
  if (lead.scope.length === 0) errors.scope = "Choose at least one area to paint.";
  if (!lead.timing) errors.timing = "Choose roughly when you want the work done.";
  if (!lead.name) errors.name = "Enter your name.";
  if (!EMAIL.test(lead.email)) errors.email = "Enter a valid email address.";
  if (Object.keys(errors).length > 0) {
    return reply(422, { ok: false, errors }, Object.values(errors).join(" "));
  }

  if (env.TURNSTILE_SECRET_KEY) {
    const verify = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      body: new URLSearchParams({
        secret: env.TURNSTILE_SECRET_KEY,
        response: clean(raw["cf-turnstile-response"], 4000),
        remoteip: request.headers.get("cf-connecting-ip") ?? "",
      }),
    });
    const outcome = (await verify.json().catch(() => ({}))) as { success?: boolean };
    if (!outcome.success) {
      return reply(403, { ok: false, error: "verification_failed" }, "Verification failed.");
    }
  }

  const jobs: Promise<Response>[] = [];
  if (env.QUOTE_WEBHOOK_URL) {
    jobs.push(
      fetch(env.QUOTE_WEBHOOK_URL, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ source: "website-quote-form", received_at: new Date().toISOString(), ...lead }),
      }),
    );
  }
  if (env.RESEND_API_KEY && env.QUOTE_TO_EMAIL && env.QUOTE_FROM_EMAIL) {
    jobs.push(
      fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          authorization: `Bearer ${env.RESEND_API_KEY}`,
          "content-type": "application/json",
        },
        body: JSON.stringify({
          from: env.QUOTE_FROM_EMAIL,
          to: [env.QUOTE_TO_EMAIL],
          reply_to: lead.email,
          subject: `Paint604 quote request: ${lead.building} (${lead.building_type})`,
          text: toText(lead),
        }),
      }),
    );
  }

  if (jobs.length === 0) {
    console.error("Quote form: no delivery configured (set RESEND_API_KEY or QUOTE_WEBHOOK_URL).");
    return reply(503, { ok: false, error: "not_configured" }, "The form is not set up yet.");
  }

  const results = await Promise.allSettled(jobs);
  const delivered = results.some((r) => r.status === "fulfilled" && r.value.ok);
  if (!delivered) {
    console.error("Quote form: every delivery failed", results);
    return reply(502, { ok: false, error: "delivery_failed" }, "We couldn't send your request.");
  }

  return reply(200, { ok: true }, "");
}

function toText(lead: Lead): string {
  return [
    `Building type: ${lead.building_type}`,
    `Building: ${lead.building}`,
    `Units: ${lead.units || "not given"}`,
    `Scope: ${lead.scope.join(", ")}`,
    `Timing: ${lead.timing}`,
    `Next council meeting: ${lead.meeting_date || "not given"}`,
    "",
    `Name: ${lead.name}`,
    `Role: ${lead.role || "not given"}`,
    `Email: ${lead.email}`,
    `Phone: ${lead.phone || "not given"}`,
    "",
    "Details:",
    lead.details || "none",
  ].join("\n");
}

function htmlError(status: number, message: string): Response {
  const safe = message.replace(/[<>&]/g, "");
  return new Response(
    `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Request not sent</title><body style="font-family:system-ui,sans-serif;max-width:36rem;margin:4rem auto;padding:0 1.25rem;line-height:1.6"><h1>Your request didn't send</h1><p>${safe}</p><p><a href="javascript:history.back()">Go back to the form</a> — what you entered is still there.</p></body></html>`,
    { status, headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store" } },
  );
}
