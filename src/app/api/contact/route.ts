import { NextRequest, NextResponse } from "next/server";
import { contactRateLimiter, validateContactPayload } from "@/lib/contact";
import { db } from "@/lib/db";

function getClientIp(request: NextRequest): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }
  return request.headers.get("x-real-ip")?.trim() || "unknown";
}

export async function POST(request: NextRequest) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid request body." },
      { status: 400 }
    );
  }

  const validation = validateContactPayload(body);
  if (!validation.ok) {
    // Silently acknowledge honeypot bot traps without saving or sending.
    if (validation.spam) {
      return NextResponse.json(
        { success: true, message: "Message received successfully." },
        { status: 200 }
      );
    }
    return NextResponse.json({ error: validation.error }, { status: 400 });
  }

  const ip = getClientIp(request);
  const limit = contactRateLimiter.consume(ip);
  if (!limit.allowed) {
    return NextResponse.json(
      { error: "Too many requests. Please wait a moment and try again." },
      {
        status: 429,
        headers: { "Retry-After": String(limit.retryAfterSec) },
      }
    );
  }

  const { name, email, subject, message } = validation.data;

  try {
    await db.contactMessage.create({
      data: { name, email, subject, message },
    });
  } catch (err) {
    console.error(
      "ContactMessage DB write failed:",
      err instanceof Error ? err.message : "unknown"
    );
    return NextResponse.json(
      { error: "Unable to send message right now. Please try again later." },
      { status: 500 }
    );
  }

  return NextResponse.json(
    { success: true, message: "Message received successfully." },
    { status: 200 }
  );
}
