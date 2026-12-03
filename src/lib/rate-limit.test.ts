import { describe, expect, it } from "vitest";
import { takeRateLimit } from "./rate-limit";

describe("takeRateLimit", () => {
  it("blocks requests over the limit and resets the window", () => {
    const key = `test-${crypto.randomUUID()}`;
    expect(takeRateLimit(key, 2, 1000, 0).allowed).toBe(true);
    expect(takeRateLimit(key, 2, 1000, 10).allowed).toBe(true);
    expect(takeRateLimit(key, 2, 1000, 20)).toEqual({ allowed: false, retryAfter: 1 });
    expect(takeRateLimit(key, 2, 1000, 1000).allowed).toBe(true);
  });
});
