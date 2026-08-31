import { NextRequest, NextResponse } from "next/server";

// Simple in-memory rate limiting tracker (per IP, max 5 requests per 10 minutes)
const ipRequestCounts = new Map<string, { count: number; resetTime: number }>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = ipRequestCounts.get(ip);

  if (!entry || now > entry.resetTime) {
    ipRequestCounts.set(ip, { count: 1, resetTime: now + 10 * 60 * 1000 });
    return false;
  }

  if (entry.count >= 5) {
    return true;
  }

  entry.count += 1;
  return false;
}

export async function POST(req: NextRequest) {
  try {
    const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "anonymous";

    if (isRateLimited(ip)) {
      return NextResponse.json(
        { error: "Too many subscription attempts. Please try again later." },
        { status: 429 }
      );
    }

    const body = await req.json().catch(() => null);
    if (!body || typeof body.email !== "string") {
      return NextResponse.json(
        { error: "Invalid request payload. Email is required." },
        { status: 400 }
      );
    }

    const email = body.email.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!email || !emailRegex.test(email) || email.length > 254) {
      return NextResponse.json(
        { error: "Please provide a valid email address." },
        { status: 422 }
      );
    }

    // Optional third-party integrations (e.g. Resend or ConvertKit if env vars configured)
    const resendApiKey = process.env.RESEND_API_KEY;
    const resendAudienceId = process.env.RESEND_AUDIENCE_ID;

    if (resendApiKey && resendAudienceId) {
      try {
        const res = await fetch(`https://api.resend.com/audiences/${resendAudienceId}/contacts`, {
          method: "POST",
          headers: {
            Authorization: `Bearer ${resendApiKey}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ email, unsubscribed: false }),
          signal: AbortSignal.timeout(5000),
        });

        if (!res.ok) {
          const errData = await res.json().catch(() => ({}));
          console.warn("[Newsletter] Resend API error:", errData);
        }
      } catch (err) {
        console.warn("[Newsletter] Failed to forward to Resend:", err);
      }
    }

    console.info(`[Newsletter] New verified subscriber: ${email} (${new Date().toISOString()})`);

    return NextResponse.json({
      success: true,
      message: "Subscription successful! You're all set to receive calculator updates.",
    });
  } catch (error) {
    console.error("[Newsletter] Subscription handler error:", error);
    return NextResponse.json(
      { error: "Internal server error. Please try again later." },
      { status: 500 }
    );
  }
}
