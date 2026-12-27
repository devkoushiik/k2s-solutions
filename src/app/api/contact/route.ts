import { NextResponse } from "next/server";
import { z } from "zod";

const inquirySchema = z.object({
  name: z.string().trim().min(2),
  email: z.string().trim().email(),
  company: z.string().trim().optional(),
  projectType: z.string().trim().min(1),
  budgetRange: z.string().trim().min(1),
  message: z.string().trim().min(10),
});

export async function POST(request: Request) {
  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON payload." },
      { status: 400 }
    );
  }

  const parsed = inquirySchema.safeParse(payload);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: "Please complete all required inquiry fields." },
      { status: 400 }
    );
  }

  const webhookUrl = process.env.CONTACT_WEBHOOK_URL;
  if (!webhookUrl) {
    return NextResponse.json(
      {
        ok: true,
        delivered: false,
        message:
          "Inquiry validated, but no CONTACT_WEBHOOK_URL environment variable is configured yet — no email was sent. Set CONTACT_WEBHOOK_URL to connect your submission endpoint, or email hello@k2asolutions.com directly.",
      },
      { status: 200 }
    );
  }

  try {
    const upstream = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...parsed.data,
        submittedAt: new Date().toISOString(),
      }),
    });

    if (!upstream.ok) {
      return NextResponse.json(
        {
          ok: false,
          error: "The configured contact endpoint rejected the submission.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json(
      {
        ok: true,
        delivered: true,
        message:
          "Your inquiry has been received. Our team will get back to you within 1 business day.",
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      {
        ok: false,
        error: "Could not reach the configured contact submission endpoint.",
      },
      { status: 502 }
    );
  }
}
