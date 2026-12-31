import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { leadEmailHtml, replyEmailHtml } from "@/lib/contactEmail";
import { services, siteConfig } from "@/lib/data";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type Payload = {
  name?: unknown;
  email?: unknown;
  phone?: unknown;
  company?: unknown;
  service?: unknown;
  budget?: unknown;
  source?: unknown;
  message?: unknown;
  website?: unknown; // honeypot
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// Very small in-memory rate limit (per server instance): 5 submissions / 10 min / IP.
const hits = new Map<string, number[]>();
function rateLimited(ip: string) {
  const now = Date.now();
  const windowMs = 10 * 60 * 1000;
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < windowMs);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 5;
}

function clean(value: unknown, max: number) {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

export async function POST(req: Request) {
  const { SMTP_USER, SMTP_PASS } = process.env;
  if (!SMTP_USER || !SMTP_PASS) {
    console.error("[contact] SMTP_USER / SMTP_PASS are not configured");
    return NextResponse.json(
      { ok: false, error: "Email service is not configured yet. Please reach us on WhatsApp or phone." },
      { status: 503 }
    );
  }

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (rateLimited(ip)) {
    return NextResponse.json(
      { ok: false, error: "Too many submissions. Please try again in a few minutes." },
      { status: 429 }
    );
  }

  let body: Payload;
  try {
    body = (await req.json()) as Payload;
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  // Honeypot: bots fill hidden fields. Pretend success.
  if (clean(body.website, 200)) return NextResponse.json({ ok: true });

  const name = clean(body.name, 120);
  const email = clean(body.email, 200);
  const phone = clean(body.phone, 40);
  const company = clean(body.company, 160);
  const serviceSlug = clean(body.service, 80);
  const budget = clean(body.budget, 60);
  const source = clean(body.source, 60);
  const message = clean(body.message, 5000);

  const errors: Record<string, string> = {};
  if (name.length < 2) errors.name = "Please enter your name.";
  if (!EMAIL_RE.test(email)) errors.email = "Please enter a valid email address.";
  if (message.length < 10) errors.message = "Please share a few more details (at least 10 characters).";
  if (Object.keys(errors).length) {
    return NextResponse.json({ ok: false, error: "Please check the highlighted fields.", errors }, { status: 422 });
  }

  const service =
    services.find((s) => s.slug === serviceSlug)?.title || (serviceSlug === "other" ? "Something else" : "");

  const host = process.env.SMTP_HOST || "smtp.gmail.com";
  const port = Number(process.env.SMTP_PORT || 465);
  const transporter = nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    auth: { user: SMTP_USER, pass: SMTP_PASS.replace(/\s+/g, "") },
  });

  const to = process.env.CONTACT_TO || SMTP_USER;
  const fromName = process.env.MAIL_FROM_NAME || siteConfig.name;
  const from = `"${fromName}" <${SMTP_USER}>`;

  const leadHtml = leadEmailHtml({ name, email, phone, company, service, budget, source, message });

  const leadText = [
    "New project enquiry",
    `Name: ${name}`,
    `Email: ${email}`,
    phone && `Phone: ${phone}`,
    company && `Company: ${company}`,
    service && `Service: ${service}`,
    budget && `Budget: ${budget}`,
    source && `Heard via: ${source}`,
    "",
    message,
  ]
    .filter(Boolean)
    .join("\n");

  const firstName = name.split(" ")[0];
  const replyHtml = replyEmailHtml(firstName, message);

  try {
    await transporter.sendMail({
      from,
      to,
      replyTo: `"${name.replace(/"/g, "")}" <${email}>`,
      subject: `New enquiry: ${name}${service ? ` — ${service}` : ""}`,
      text: leadText,
      html: leadHtml,
    });
  } catch (err) {
    console.error("[contact] failed to send lead email", err);
    return NextResponse.json(
      { ok: false, error: "We couldn't send your message right now. Please try again or reach us on WhatsApp." },
      { status: 502 }
    );
  }

  // Auto-reply is best-effort; a failure here shouldn't fail the submission.
  if (process.env.SEND_AUTO_REPLY !== "false") {
    transporter
      .sendMail({
        from,
        to: email,
        replyTo: to,
        subject: `We received your message — ${siteConfig.name}`,
        text: `Hi ${firstName},\n\nThanks for reaching out to ${siteConfig.name}. A senior member of our team will get back to you within one business day.\n\nYour message:\n${message}\n\n— Team ${siteConfig.name}`,
        html: replyHtml,
      })
      .catch((err) => console.error("[contact] auto-reply failed", err));
  }

  return NextResponse.json({ ok: true });
}
