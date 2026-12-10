import { NextRequest, NextResponse } from "next/server";
import { takeRateLimit } from "@/lib/rate-limit";
import { clientIpFromHeaders } from "@/lib/request-security";

const API_URL = (process.env.API_URL ?? process.env.NEXT_PUBLIC_API_URL ?? "").replace(/\/$/, "");
const TOKEN_COOKIE = "admin_token";
const TOKEN_TTL_SECONDS = 8 * 60 * 60;
const LOGIN_RATE_LIMIT = 5;
const LOGIN_RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;
const LOGIN_BODY_LIMIT_BYTES = 16 * 1024;

export const dynamic = "force-dynamic";

function cookieOptions() {
  return {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict" as const,
    path: "/",
    maxAge: TOKEN_TTL_SECONDS,
  };
}

function clearToken(response: NextResponse) {
  response.cookies.set(TOKEN_COOKIE, "", { ...cookieOptions(), maxAge: 0 });
}

function isCrossSiteMutation(request: NextRequest): boolean {
  const site = request.headers.get("sec-fetch-site");
  return site === "cross-site";
}

function noStoreJson(body: object, init?: ResponseInit): NextResponse {
  const response = NextResponse.json(body, init);
  response.headers.set("Cache-Control", "no-store");
  return response;
}

async function login(request: NextRequest): Promise<NextResponse> {
  if (!API_URL) return noStoreJson({ error: "API is not configured" }, { status: 503 });

  const rate = takeRateLimit(
    `admin-login:${clientIpFromHeaders(request.headers)}`,
    LOGIN_RATE_LIMIT,
    LOGIN_RATE_LIMIT_WINDOW_MS
  );
  if (!rate.allowed) {
    return noStoreJson(
      { error: "Too many login attempts" },
      { status: 429, headers: { "Retry-After": String(rate.retryAfter) } }
    );
  }

  const declaredLength = Number(request.headers.get("content-length") ?? 0);
  if (Number.isFinite(declaredLength) && declaredLength > LOGIN_BODY_LIMIT_BYTES) {
    return noStoreJson({ error: "Request body too large" }, { status: 413 });
  }

  const body = await request.text();
  if (new TextEncoder().encode(body).byteLength > LOGIN_BODY_LIMIT_BYTES) {
    return noStoreJson({ error: "Request body too large" }, { status: 413 });
  }

  const upstream = await fetch(`${API_URL}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body,
    cache: "no-store",
  });
  const payload = await upstream.json().catch(() => ({}));

  if (!upstream.ok || typeof payload.token !== "string") {
    return noStoreJson(
      { error: payload.error ?? "Login failed" },
      { status: upstream.status || 502 }
    );
  }

  const response = noStoreJson({ username: payload.username ?? "" });
  response.cookies.set(TOKEN_COOKIE, payload.token, cookieOptions());
  return response;
}

async function proxy(request: NextRequest, path: string[]): Promise<NextResponse> {
  if (!API_URL) return NextResponse.json({ error: "API is not configured" }, { status: 503 });

  const token = request.cookies.get(TOKEN_COOKIE)?.value;
  if (!token) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const upstreamPath = path.map(encodeURIComponent).join("/");
  const upstreamUrl = `${API_URL}/${upstreamPath}${request.nextUrl.search}`;
  const headers = new Headers({ Authorization: `Bearer ${token}` });
  const contentType = request.headers.get("content-type");
  if (contentType) headers.set("Content-Type", contentType);

  const hasBody = request.method !== "GET" && request.method !== "HEAD";
  const upstream = await fetch(upstreamUrl, {
    method: request.method,
    headers,
    body: hasBody ? await request.arrayBuffer() : undefined,
    cache: "no-store",
    redirect: "manual",
  });

  const responseHeaders = new Headers({ "Cache-Control": "no-store" });
  const upstreamContentType = upstream.headers.get("content-type");
  if (upstreamContentType) responseHeaders.set("Content-Type", upstreamContentType);

  const response = new NextResponse(await upstream.arrayBuffer(), {
    status: upstream.status,
    headers: responseHeaders,
  });
  if (upstream.status === 401 || upstream.status === 403) clearToken(response);
  return response;
}

async function handle(
  request: NextRequest,
  context: { params: Promise<{ path: string[] }> }
): Promise<NextResponse> {
  if (isCrossSiteMutation(request) && request.method !== "GET" && request.method !== "HEAD") {
    return NextResponse.json({ error: "Cross-site request rejected" }, { status: 403 });
  }

  const { path } = await context.params;
  const joined = path.join("/");

  if (request.method === "POST" && joined === "auth/login") return login(request);
  if (request.method === "POST" && joined === "auth/logout") {
    const response = NextResponse.json({ ok: true });
    clearToken(response);
    return response;
  }

  return proxy(request, path);
}

export const GET = handle;
export const POST = handle;
export const PATCH = handle;
export const PUT = handle;
export const DELETE = handle;
