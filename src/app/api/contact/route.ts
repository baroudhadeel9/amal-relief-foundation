import { NextRequest, NextResponse } from "next/server";
import { SITE_META } from "@/data/content";

interface ContactPayload {
  name?: string;
  email?: string;
  topic?: string;
  message?: string;
  locale?: string;
  website_url_honeypot?: string;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export async function POST(request: NextRequest) {
  let body: ContactPayload;
  try {
    body = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json(
      { ok: false, code: "INVALID_JSON", error: "Malformed request payload." },
      { status: 400 }
    );
  }

  // Honeypot anti-spam trap (hidden from assistive tech and human visitors)
  if (body.website_url_honeypot && body.website_url_honeypot.trim().length > 0) {
    return NextResponse.json(
      { ok: false, code: "SPAM_REJECTED", error: "Submission rejected." },
      { status: 400 }
    );
  }

  const name = (body.name ?? "").trim().slice(0, 120);
  const email = (body.email ?? "").trim().slice(0, 160);
  const topic = (body.topic ?? "general").trim().slice(0, 60);
  const message = (body.message ?? "").trim().slice(0, 4000);
  const locale = body.locale === "ar" ? "ar" : "en";

  if (!EMAIL_RE.test(email)) {
    return NextResponse.json(
      { ok: false, code: "INVALID_EMAIL", error: "Please provide a valid email address." },
      { status: 400 }
    );
  }

  if (message.length < 10) {
    return NextResponse.json(
      { ok: false, code: "INVALID_MESSAGE", error: "Message must be at least 10 characters." },
      { status: 400 }
    );
  }

  const targetEmail =
    process.env.CONTACT_TO_EMAIL || SITE_META.emails.primary;

  // 1. Real Resend API delivery if configured
  const resendKey = process.env.RESEND_API_KEY;
  if (resendKey) {
    const fromEmail =
      process.env.CONTACT_FROM_EMAIL ||
      "Amal Website <onboarding@resend.dev>";

    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [targetEmail],
        reply_to: email,
        subject: `[Amal Website · ${topic}] Message from ${name || email}`,
        text: `Name: ${name || "Not provided"}\nEmail: ${email}\nTopic: ${topic}\nLocale: ${locale}\n\nMessage:\n${message}`,
      }),
    });

    if (res.ok) {
      return NextResponse.json({ ok: true, delivered: true, provider: "resend" }, { status: 200 });
    }
    return NextResponse.json(
      { ok: false, code: "UPSTREAM_FAILED", error: "Upstream mail provider rejected delivery." },
      { status: 502 }
    );
  }

  // 2. Real Formspree delivery if configured
  const formspreeEndpoint = process.env.FORMSPREE_ENDPOINT;
  if (formspreeEndpoint) {
    const res = await fetch(formspreeEndpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        name: name || "Website Visitor",
        email,
        topic,
        message,
        locale,
      }),
    });

    if (res.ok) {
      return NextResponse.json({ ok: true, delivered: true, provider: "formspree" }, { status: 200 });
    }
    return NextResponse.json(
      { ok: false, code: "UPSTREAM_FAILED", error: "Formspree submission failed." },
      { status: 502 }
    );
  }

  // 3. Real custom webhook delivery if configured
  const webhookUrl = process.env.CONTACT_WEBHOOK_URL;
  if (webhookUrl) {
    const res = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name,
        email,
        topic,
        message,
        locale,
        submittedAt: new Date().toISOString(),
      }),
    });

    if (res.ok) {
      return NextResponse.json({ ok: true, delivered: true, provider: "webhook" }, { status: 200 });
    }
    return NextResponse.json(
      { ok: false, code: "UPSTREAM_FAILED", error: "Webhook delivery failed." },
      { status: 502 }
    );
  }

  // Honest fallback: Never return fake success when no server transport is configured.
  return NextResponse.json(
    {
      ok: false,
      delivered: false,
      code: "DELIVERY_NOT_CONFIGURED",
      fallbackEmail: targetEmail,
      error:
        "Server email delivery is not configured in this environment. Use the direct email link to send your message.",
    },
    { status: 200 }
  );
}
