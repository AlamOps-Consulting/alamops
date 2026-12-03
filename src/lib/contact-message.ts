export interface ContactMessage {
  name: string;
  email: string;
  company: string;
  phone: string;
  message: string;
  website: string;
  turnstileToken: string;
}

const limits = {
  name: 120,
  email: 254,
  company: 160,
  phone: 50,
  message: 4000,
  website: 200,
  turnstileToken: 2048,
} as const;

function readString(value: unknown, key: keyof ContactMessage): string | null {
  if (typeof value !== "string") return null;
  const cleaned = value.trim();
  return cleaned.length <= limits[key] ? cleaned : null;
}

export function parseContactMessage(value: unknown): ContactMessage | null {
  if (!value || typeof value !== "object") return null;
  const input = value as Record<string, unknown>;
  const result = {
    name: readString(input.name, "name"),
    email: readString(input.email, "email"),
    company: readString(input.company ?? "", "company"),
    phone: readString(input.phone ?? "", "phone"),
    message: readString(input.message, "message"),
    website: readString(input.website ?? "", "website"),
    turnstileToken: readString(input.turnstileToken, "turnstileToken"),
  };

  if (Object.values(result).some((field) => field === null)) return null;
  if (!result.name || !result.email || !result.message || !result.turnstileToken) return null;
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(result.email)) return null;
  return result as ContactMessage;
}
