import { describe, expect, it } from "vitest";
import { pinProgress, shouldPin } from "./pin";

describe("pinProgress", () => {
  it("starts at the first step", () => expect(pinProgress(0, 2400, 800, 3)).toEqual({ index: 0, local: 0, total: 0 }));
  it("advances halfway through the middle step", () => expect(pinProgress(-800, 2400, 800, 3)).toEqual({ index: 1, local: .5, total: .5 }));
  it("clamps beyond the last step", () => { const p = pinProgress(-9000, 2400, 800, 3); expect(p.index).toBe(2); expect(p.total).toBeLessThan(1); expect(p.local).toBeGreaterThan(.99); });
  it("clamps before the start", () => expect(pinProgress(100, 2400, 800, 3)).toEqual({ index: 0, local: 0, total: 0 }));
  it("returns finite zero progress when there is no scroll range", () => expect(pinProgress(-100, 800, 800, 3)).toEqual({ index: 0, local: 0, total: 0 }));
});

describe("shouldPin", () => {
  const input = { reduce: false, width: 1440, innerHeight: 600, viewport: 800 };
  it("pins content that fits on desktop", () => expect(shouldPin(input)).toBe(true));
  it("respects reduced motion", () => expect(shouldPin({ ...input, reduce: true })).toBe(false));
  it("excludes the mobile breakpoint", () => expect(shouldPin({ ...input, width: 920 })).toBe(false));
  it("requires room for the header", () => { expect(shouldPin({ ...input, innerHeight: 717 })).toBe(false); expect(shouldPin({ ...input, innerHeight: 716 })).toBe(true); });
});
