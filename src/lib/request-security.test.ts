import { describe, expect, it } from "vitest";
import { clientIpFromHeaders, isKnownSearchSpamPath } from "./request-security";

describe("clientIpFromHeaders", () => {
  it("uses the address appended by the trusted ALB", () => {
    const headers = new Headers({
      "x-forwarded-for": "198.51.100.10, 203.0.113.8",
      "cf-connecting-ip": "192.0.2.55",
      "x-real-ip": "192.0.2.56",
    });

    expect(clientIpFromHeaders(headers)).toBe("203.0.113.8");
  });

  it("does not trust client-controlled forwarding headers when ALB data is absent", () => {
    const headers = new Headers({ "cf-connecting-ip": "192.0.2.55" });
    expect(clientIpFromHeaders(headers)).toBe("unknown");
  });
});

describe("isKnownSearchSpamPath", () => {
  it.each([
    "/casinoet",
    "/casinoet/",
    "/casinoet/www.alamops.com-slot",
    "/virtuals/random/path",
    "/VIRTUALS/uppercase",
  ])("blocks the confirmed Search Console spam path %s", (pathname) => {
    expect(isKnownSearchSpamPath(pathname)).toBe(true);
  });

  it.each([
    "/",
    "/contact",
    "/news",
    "/news/partner-program",
    "/api/health",
    "/casinoeteria",
    "/virtualstudio",
  ])("does not block a legitimate or merely similar path %s", (pathname) => {
    expect(isKnownSearchSpamPath(pathname)).toBe(false);
  });
});
