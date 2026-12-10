const SEARCH_SPAM_PREFIXES = ["/casinoet", "/virtuals"] as const;

export function clientIpFromHeaders(headers: Pick<Headers, "get">): string {
  const forwardedFor = headers.get("x-forwarded-for");
  if (!forwardedFor) return "unknown";

  const addresses = forwardedFor
    .split(",")
    .map((address) => address.trim())
    .filter(Boolean);

  return addresses.at(-1) ?? "unknown";
}

export function isKnownSearchSpamPath(pathname: string): boolean {
  const normalized = pathname.toLowerCase();
  return SEARCH_SPAM_PREFIXES.some(
    (prefix) => normalized === prefix || normalized.startsWith(`${prefix}/`)
  );
}
