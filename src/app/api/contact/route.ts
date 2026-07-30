import { NextRequest, NextResponse } from "next/server";

const contactSchema = {
  name: (v: string) => typeof v === "string" && v.trim().length > 0,
  email: (v: string) =>
    typeof v === "string" && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v),
  subject: (v: string) => typeof v === "string",
  message: (v: string) => typeof v === "string" && v.trim().length > 0,
};

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, email, subject, message } = body;

    if (!contactSchema.name(name)) {
      return NextResponse.json(
        { error: "Valid name is required." },
        { status: 400 }
      );
    }

    if (!contactSchema.email(email)) {
      return NextResponse.json(
        { error: "Valid email is required." },
        { status: 400 }
      );
    }

    if (!contactSchema.message(message)) {
      return NextResponse.json(
        { error: "Message is required." },
        { status: 400 }
      );
    }

    // In production, you'd send an email, save to DB, or integrate with a service
    console.log("Contact form submission:", { name, email, subject, message });

    return NextResponse.json(
      { success: true, message: "Message received successfully." },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { error: "Invalid request body." },
      { status: 400 }
    );
  }
}
