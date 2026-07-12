import { NextResponse } from "next/server";
import { Resend } from "resend";

import { siteSettings } from "@/data";
import { bridalInquirySchema, inquirySchema } from "@/lib/forms";

const rateLimit = new Map<string, { count: number; resetAt: number }>();

const windowMs = Number(process.env.INQUIRY_RATE_LIMIT_WINDOW_MS || 10 * 60 * 1000);
const maxRequests = Number(process.env.INQUIRY_RATE_LIMIT_MAX || 5);

function getIp(request: Request) {
  return request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
}

function isRateLimited(ip: string) {
  const now = Date.now();
  const record = rateLimit.get(ip);
  if (!record || record.resetAt < now) {
    rateLimit.set(ip, { count: 1, resetAt: now + windowMs });
    return false;
  }
  record.count += 1;
  return record.count > maxRequests;
}

function fallbackLinks(kind: string, details: Record<string, unknown>) {
  const text = encodeURIComponent(
    `Hello, I would like to send a ${kind} inquiry.\n\n${Object.entries(details)
      .filter(([key, value]) => key !== "company" && key !== "consent" && value)
      .map(([key, value]) => `${key}: ${String(value)}`)
      .join("\n")}`
  );

  return {
    email: `mailto:${siteSettings.email}?subject=${encodeURIComponent("Makeup appointment inquiry")}&body=${text}`,
    whatsapp: siteSettings.whatsapp.startsWith("http") ? `${siteSettings.whatsapp}?text=${text}` : siteSettings.whatsapp,
    telegram: siteSettings.telegram.startsWith("http") ? siteSettings.telegram : siteSettings.telegram
  };
}

export async function POST(request: Request) {
  const ip = getIp(request);
  if (isRateLimited(ip)) {
    return NextResponse.json(
      {
        ok: false,
        emailDelivered: false,
        message: "Too many inquiries were sent from this connection. Please try again later."
      },
      { status: 429 }
    );
  }

  const body = (await request.json()) as Record<string, unknown>;
  const kind = body.kind === "bridal" ? "bridal" : "booking";
  const schema = kind === "bridal" ? bridalInquirySchema : inquirySchema;
  const parsed = schema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        emailDelivered: false,
        message: "Please check the highlighted fields and try again.",
        errors: parsed.error.flatten().fieldErrors
      },
      { status: 400 }
    );
  }

  if (parsed.data.company) {
    return NextResponse.json({
      ok: true,
      emailDelivered: false,
      message: "Thanks. Please use the direct contact links below to complete the inquiry.",
      fallback: fallbackLinks(kind, parsed.data)
    });
  }

  const resendKey = process.env.RESEND_API_KEY;
  const to = process.env.INQUIRY_TO_EMAIL;
  const from = process.env.INQUIRY_FROM_EMAIL || "Bookings <onboarding@resend.dev>";

  if (!resendKey || !to) {
    return NextResponse.json({
      ok: true,
      emailDelivered: false,
      message:
        "The inquiry was validated, but email delivery is not configured yet. No sensitive details were stored. Please use one of the direct message options to send it.",
      fallback: fallbackLinks(kind, parsed.data)
    });
  }

  const resend = new Resend(resendKey);
  const html = `<h1>${kind === "bridal" ? "Bridal date request" : "Booking inquiry"}</h1><dl>${Object.entries(parsed.data)
    .filter(([key]) => key !== "company" && key !== "consent")
    .map(([key, value]) => `<dt>${key}</dt><dd>${String(value || "")}</dd>`)
    .join("")}</dl>`;

  try {
    await resend.emails.send({
      from,
      to,
      subject: kind === "bridal" ? "New bridal date request" : "New makeup booking inquiry",
      html
    });

    return NextResponse.json({
      ok: true,
      emailDelivered: true,
      message: "Thank you. Your inquiry was sent, and availability will be confirmed personally."
    });
  } catch {
    return NextResponse.json(
      {
        ok: false,
        emailDelivered: false,
        message: "Email delivery failed. No details were stored. Please use one of the direct contact options below.",
        fallback: fallbackLinks(kind, parsed.data)
      },
      { status: 502 }
    );
  }
}
