import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";

const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name (at least 2 characters).").max(120),
  email: z.string().trim().email("Please enter a valid email address."),
  phone: z
    .string()
    .trim()
    .regex(/^[+\d\s()-]{8,20}$/, "Please enter a valid contact phone number."),
  preferredOutlet: z.enum([
    "Malviya Nagar",
    "Bais Godam / C-Scheme",
    "Vaishali Nagar",
    "Khatipura Road",
    "General / All Outlets",
  ]),
  enquiryType: z.enum([
    "General Enquiry",
    "Feedback",
    "Collaboration",
    "Events",
    "Other",
  ]),
  message: z
    .string()
    .trim()
    .min(10, "Please share a short message (at least 10 characters).")
    .max(2000),
  // Honeypot spam field (must remain empty)
  website: z.string().max(0).optional().default(""),
  // Client form render timestamp (anti-bot speed check)
  formLoadedAt: z.number().optional(),
});

// Simple sliding-window in-memory rate limiter (5 requests per 15 minutes per IP)
const RATE_WINDOW_MS = 15 * 60 * 1000;
const RATE_MAX_REQUESTS = 5;
const rateBuckets = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = (rateBuckets.get(ip) || []).filter(
    (ts) => now - ts < RATE_WINDOW_MS
  );
  if (timestamps.length >= RATE_MAX_REQUESTS) {
    rateBuckets.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  rateBuckets.set(ip, timestamps);
  return false;
}

export async function POST(req: NextRequest) {
  try {
    const ip =
      req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      req.headers.get("x-real-ip") ||
      "unknown";

    if (isRateLimited(ip)) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Too many submissions from your connection. Please wait a few minutes before trying again.",
        },
        { status: 429, headers: { "Retry-After": "900" } }
      );
    }

    const body = await req.json().catch(() => null);
    if (!body || typeof body !== "object") {
      return NextResponse.json(
        { ok: false, error: "Invalid request payload." },
        { status: 400 }
      );
    }

    // Reject obvious bot honeypot fills silently as spam rejection
    if (typeof body.website === "string" && body.website.trim().length > 0) {
      return NextResponse.json(
        { ok: false, error: "Spam check rejected this submission." },
        { status: 400 }
      );
    }

    // Reject instant programmatic submissions (< 1.5 seconds after form mount)
    if (
      typeof body.formLoadedAt === "number" &&
      Date.now() - body.formLoadedAt < 1500
    ) {
      return NextResponse.json(
        { ok: false, error: "Please take a moment before submitting the form." },
        { status: 400 }
      );
    }

    const parsed = contactSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          ok: false,
          error: "Please review the highlighted fields.",
          fieldErrors: parsed.error.flatten().fieldErrors,
        },
        { status: 422 }
      );
    }

    const data = parsed.data;
    const resendKey = process.env.RESEND_API_KEY;
    const recipient = process.env.CONTACT_TO_EMAIL;
    const sender = process.env.CONTACT_FROM_EMAIL || "Town Coffee Website <onboarding@resend.dev>";

    if (!resendKey || !recipient) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Your details passed validation, but email delivery is not configured on this environment (missing RESEND_API_KEY / CONTACT_TO_EMAIL). Please reach Town Coffee directly at +91 91459 52212.",
        },
        { status: 503 }
      );
    }

    const emailResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: sender,
        to: [recipient],
        reply_to: data.email,
        subject: `[Town Coffee Jaipur] ${data.enquiryType} — ${data.preferredOutlet}`,
        text: [
          `Name: ${data.name}`,
          `Email: ${data.email}`,
          `Phone: ${data.phone}`,
          `Preferred Outlet: ${data.preferredOutlet}`,
          `Enquiry Type: ${data.enquiryType}`,
          "",
          "Message:",
          data.message,
        ].join("\n"),
      }),
    });

    if (!emailResponse.ok) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Unable to deliver your message through our email provider right now. Please try again shortly or call +91 91459 52212.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json(
      {
        ok: true,
        message: "Thank you. Your enquiry has been sent to the Town Coffee Jaipur team.",
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      {
        ok: false,
        error: "An unexpected server error occurred. Please try again later.",
      },
      { status: 500 }
    );
  }
}
