import { describe, expect, it } from "vitest";
import { isServiceSlug, SERVICE_SLUGS, servicePath } from "./services";
import { dict } from "./i18n";

describe("service routes", () => {
  it("provides a unique route for every service", () => {
    expect(new Set(SERVICE_SLUGS).size).toBe(SERVICE_SLUGS.length);
    expect(SERVICE_SLUGS.map(servicePath)).toEqual([
      "/services/multi-cloud-strategy",
      "/services/cloud-security",
      "/services/devops-automation",
      "/services/finops",
    ]);
  });

  it("rejects unknown service slugs", () => {
    expect(isServiceSlug("cloud-security")).toBe(true);
    expect(isServiceSlug("contact")).toBe(false);
  });

  it.each(["en", "es"] as const)("keeps every %s service aligned with a slug", (locale) => {
    expect(dict[locale].site.disciplines.items).toHaveLength(SERVICE_SLUGS.length);
    expect(dict[locale].site.servicePage.items).toHaveLength(SERVICE_SLUGS.length);
  });
});
