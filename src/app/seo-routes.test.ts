import { describe, expect, it } from "vitest";
import robots from "./robots";
import sitemap from "./sitemap";
import { SERVICE_SLUGS, servicePath } from "@/lib/services";

const SITE_URL = "https://www.alamops.com";

describe("public SEO routes", () => {
  it("publishes the canonical host in robots.txt", () => {
    const result = robots();
    expect(result.host).toBe(SITE_URL);
    expect(result.sitemap).toBe(`${SITE_URL}/sitemap.xml`);
  });

  it("uses only absolute URLs on the canonical host in the sitemap", async () => {
    const entries = await sitemap();
    expect(entries.length).toBeGreaterThan(0);
    expect(entries.every((entry) => entry.url.startsWith(`${SITE_URL}/`) || entry.url === SITE_URL))
      .toBe(true);
  });

  it("publishes every service page", async () => {
    const entries = await sitemap();
    const urls = entries.map((entry) => entry.url);
    for (const slug of SERVICE_SLUGS) {
      expect(urls).toContain(`${SITE_URL}${servicePath(slug)}`);
    }
  });
});
