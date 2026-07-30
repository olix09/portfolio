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

    /*
     * PLACEHOLDER: Contact Form Handler
     * ==================================
     * Currently just logs submissions to the console.
     * Replace the console.log below with one of these options:
     *
     * Option A — Send email via Resend:
     *   import Resend from 'resend';
     *   const resend = new Resend(process.env.RESEND_API_KEY);
     *   await resend.emails.send({
     *     from: 'Portfolio <onboarding@resend.dev>',
     *     to: 'your-email@example.com',
     *     subject: `Portfolio Contact: ${subject}`,
     *     html: `<p><strong>Name:</strong> ${name}</p><p><strong>Email:</strong> ${email}</p><p>${message}</p>`,
     *   });
     *
     * Option B — Save to database via Prisma:
     *   import { db } from '@/lib/db';
     *   await db.contactMessage.create({ data: { name, email, subject, message } });
     *
     * Option C — Forward to third-party service:
     *   const res = await fetch('https://formspree.io/f/YOUR_FORM_ID', {
     *     method: 'POST',
     *     headers: { 'Content-Type': 'application/json' },
     *     body: JSON.stringify({ name, email, subject, message }),
     *   });
     */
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
