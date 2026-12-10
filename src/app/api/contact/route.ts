import { NextRequest, NextResponse } from "next/server";
import { parseContactMessage } from "@/lib/contact-message";
import { takeRateLimit } from "@/lib/rate-limit";
import { clientIpFromHeaders } from "@/lib/request-security";

const TURNSTILE_VERIFY_URL = "https://challenges.cloudflare.com/turnstile/v0/siteverify";
const EMAILJS_SEND_URL = "https://api.emailjs.com/api/v1.0/email/send";
const RATE_LIMIT_WINDOW = 15 * 60 * 1000;
const CONTACT_BODY_LIMIT_BYTES = 16 * 1024;

export const runtime = "nodejs";

async function verifyTurnstile(token: string, ip: string): Promise<boolean> {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) return false;

  try {
    const form = new URLSearchParams({ secret, response: token, remoteip: ip });
    const response = await fetch(TURNSTILE_VERIFY_URL, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: form,
      cache: "no-store",
    });
    if (!response.ok) return false;
    const result = (await response.json()) as { success?: boolean };
    return result.success === true;
  } catch {
    return false;
  }
}

export async function POST(request: NextRequest) {
  if (request.headers.get("sec-fetch-site") === "cross-site") {
    return NextResponse.json({ error: "Cross-site request rejected" }, { status: 403 });
  }

  const ip = clientIpFromHeaders(request.headers);
  const rate = takeRateLimit(`contact:${ip}`, 5, RATE_LIMIT_WINDOW);
  if (!rate.allowed) {
    return NextResponse.json(
      { error: "Too many requests" },
      { status: 429, headers: { "Retry-After": String(rate.retryAfter) } }
    );
  }

  const declaredLength = Number(request.headers.get("content-length") ?? 0);
  if (Number.isFinite(declaredLength) && declaredLength > CONTACT_BODY_LIMIT_BYTES) {
    return NextResponse.json({ error: "Request body too large" }, { status: 413 });
  }

  const body = await request.text();
  if (new TextEncoder().encode(body).byteLength > CONTACT_BODY_LIMIT_BYTES) {
    return NextResponse.json({ error: "Request body too large" }, { status: 413 });
  }

  let decoded: unknown = null;
  try {
    decoded = JSON.parse(body);
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  const payload = parseContactMessage(decoded);
  if (!payload) return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  if (payload.website) return NextResponse.json({ ok: true }, { status: 202 });

  if (!(await verifyTurnstile(payload.turnstileToken, ip))) {
    return NextResponse.json({ error: "Verification failed" }, { status: 403 });
  }

  const serviceId = process.env.EMAILJS_SERVICE_ID ?? "service_c0gabxh";
  const templateId = process.env.EMAILJS_TEMPLATE_ID ?? "template_xebilip";
  const publicKey = process.env.EMAILJS_PUBLIC_KEY ?? "iEVrBKwqOvCLICTdh";
  const privateKey = process.env.EMAILJS_PRIVATE_KEY;

  let emailResponse: Response;
  try {
    emailResponse = await fetch(EMAILJS_SEND_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        service_id: serviceId,
        template_id: templateId,
        user_id: publicKey,
        ...(privateKey ? { accessToken: privateKey } : {}),
        template_params: {
          to_name: "AlamOps",
          from_name: payload.name,
          from_email: payload.email,
          company: payload.company,
          phone: payload.phone,
          message: payload.message,
        },
      }),
      cache: "no-store",
    });
  } catch {
    return NextResponse.json({ error: "Message delivery failed" }, { status: 502 });
  }

  if (!emailResponse.ok) {
    return NextResponse.json({ error: "Message delivery failed" }, { status: 502 });
  }
  return NextResponse.json({ ok: true }, { status: 202 });
}
