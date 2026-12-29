const PUBLIC_API_TIMEOUT_MS = 8_000;

export function publicApiSignal(): AbortSignal {
  return AbortSignal.timeout(PUBLIC_API_TIMEOUT_MS);
}
