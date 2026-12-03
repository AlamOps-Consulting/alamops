import { describe, expect, it } from "vitest";
import { parseContactMessage } from "./contact-message";

const valid = {
  name: "Ada Lovelace",
  email: "ada@example.com",
  company: "Analytical Engines",
  phone: "+34 600 000 000",
  message: "We need help with our cloud platform.",
  website: "",
  turnstileToken: "verified-token",
};

describe("parseContactMessage", () => {
  it("accepts and trims a valid message", () => {
    expect(parseContactMessage({ ...valid, name: "  Ada Lovelace  " })).toEqual(valid);
  });

  it("rejects malformed or oversized fields", () => {
    expect(parseContactMessage({ ...valid, email: "not-an-email" })).toBeNull();
    expect(parseContactMessage({ ...valid, message: "x".repeat(4001) })).toBeNull();
    expect(parseContactMessage({ ...valid, turnstileToken: "" })).toBeNull();
  });
});
