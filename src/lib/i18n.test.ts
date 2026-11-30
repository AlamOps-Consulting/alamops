import { describe, expect, it } from "vitest";
import { dict } from "./i18n";

function shape(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(shape);
  if (value !== null && typeof value === "object") {
    return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, shape(item)]));
  }
  return typeof value;
}

describe("locale dictionaries", () => {
  it("has identical recursive keys and array lengths", () => {
    expect(shape(dict.en)).toEqual(shape(dict.es));
  });
  it.each(["en", "es"] as const)("provides a positive ratio for every %s hero line", (locale) => {
    const site = dict[locale].site;
    expect(site).toBeDefined();
    expect(site.hero.ratios).toHaveLength(site.hero.lines.length);
    expect(site.hero.ratios.every((ratio) => ratio > 0)).toBe(true);
  });
});
