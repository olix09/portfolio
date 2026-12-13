export interface ContactInput {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export type ContactValidationResult =
  | { ok: true; data: ContactInput }
  | { ok: false; error: string; spam?: boolean };

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const CRLF_RE = /[\r\n\u0000]/g;

export const CONTACT_LIMITS = {
  nameMax: 120,
  emailMax: 254,
  subjectMax: 200,
  messageMax: 5000,
} as const;

function sanitizeHeaderField(value: string): string {
  return value.replace(CRLF_RE, " ").trim();
}

export function validateContactPayload(
  payload: unknown
): ContactValidationResult {
  if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
    return { ok: false, error: "Invalid request payload." };
  }

  const record = payload as Record<string, unknown>;

  // Honeypot field: bots often fill hidden `website` fields.
  if (typeof record.website === "string" && record.website.trim().length > 0) {
    return { ok: false, error: "Spam detected.", spam: true };
  }

  if (typeof record.name !== "string") {
    return { ok: false, error: "Valid name is required." };
  }
  const name = sanitizeHeaderField(record.name);
  if (name.length === 0) {
    return { ok: false, error: "Valid name is required." };
  }
  if (name.length > CONTACT_LIMITS.nameMax) {
    return {
      ok: false,
      error: `Name must be ${CONTACT_LIMITS.nameMax} characters or fewer.`,
    };
  }

  if (typeof record.email !== "string") {
    return { ok: false, error: "Valid email is required." };
  }
  const email = sanitizeHeaderField(record.email);
  if (
    email.length === 0 ||
    email.length > CONTACT_LIMITS.emailMax ||
    !EMAIL_RE.test(email)
  ) {
    return { ok: false, error: "Valid email is required." };
  }

  if (record.subject !== undefined && typeof record.subject !== "string") {
    return { ok: false, error: "Subject must be text." };
  }
  const subject =
    typeof record.subject === "string" ? sanitizeHeaderField(record.subject) : "";
  if (subject.length > CONTACT_LIMITS.subjectMax) {
    return {
      ok: false,
      error: `Subject must be ${CONTACT_LIMITS.subjectMax} characters or fewer.`,
    };
  }

  if (typeof record.message !== "string") {
    return { ok: false, error: "Message is required." };
  }
  const message = record.message.replace(/\u0000/g, "").trim();
  if (message.length === 0) {
    return { ok: false, error: "Message is required." };
  }
  if (message.length > CONTACT_LIMITS.messageMax) {
    return {
      ok: false,
      error: `Message must be ${CONTACT_LIMITS.messageMax} characters or fewer.`,
    };
  }

  return {
    ok: true,
    data: { name, email, subject, message },
  };
}

export class ContactRateLimiter {
  private readonly maxRequests: number;
  private readonly windowMs: number;
  private readonly hits = new Map<string, number[]>();

  constructor(options?: { maxRequests?: number; windowMs?: number }) {
    this.maxRequests = options?.maxRequests ?? 5;
    this.windowMs = options?.windowMs ?? 60_000;
  }

  consume(key: string, now = Date.now()): { allowed: boolean; retryAfterSec: number } {
    const windowStart = now - this.windowMs;
    const prev = this.hits.get(key) ?? [];
    const recent = prev.filter((ts) => ts > windowStart);

    if (recent.length >= this.maxRequests) {
      this.hits.set(key, recent);
      const oldest = recent[0] ?? now;
      const retryAfterSec = Math.max(
        1,
        Math.ceil((oldest + this.windowMs - now) / 1000)
      );
      return { allowed: false, retryAfterSec };
    }

    recent.push(now);
    this.hits.set(key, recent);

    // Prevent unbounded memory growth from stale keys.
    if (this.hits.size > 1000) {
      for (const [k, timestamps] of this.hits) {
        if (timestamps.every((ts) => ts <= windowStart)) {
          this.hits.delete(k);
        }
      }
    }

    return { allowed: true, retryAfterSec: 0 };
  }
}

export const contactRateLimiter = new ContactRateLimiter({
  maxRequests: 5,
  windowMs: 60_000,
});
