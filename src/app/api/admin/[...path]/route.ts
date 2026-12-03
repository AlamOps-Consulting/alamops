import { NextRequest, NextResponse } from "next/server";

const API_URL = (process.env.API_URL ?? process.env.NEXT_PUBLIC_API_URL ?? "").replace(/\/$/, "");
const TOKEN_COOKIE = "admin_token";
const TOKEN_TTL_SECONDS = 8 * 60 * 60;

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

async function login(request: NextRequest): Promise<NextResponse> {
  if (!API_URL) return NextResponse.json({ error: "API is not configured" }, { status: 503 });

  const upstream = await fetch(`${API_URL}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: await request.text(),
    cache: "no-store",
  });
  const payload = await upstream.json().catch(() => ({}));

  if (!upstream.ok || typeof payload.token !== "string") {
    return NextResponse.json(
      { error: payload.error ?? "Login failed" },
      { status: upstream.status || 502 }
    );
  }

  const response = NextResponse.json({ username: payload.username ?? "" });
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
