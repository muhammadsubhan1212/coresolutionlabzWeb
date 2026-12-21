import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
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

function escapeHtml(s: string) {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function row(label: string, value: string) {
  if (!value) return "";
  return `<tr>
    <td style="padding:10px 0;color:#64748b;font-size:13px;width:140px;vertical-align:top">${label}</td>
    <td style="padding:10px 0;color:#0f172a;font-size:14px;font-weight:600">${escapeHtml(value)}</td>
  </tr>`;
}

function shell(inner: string) {
  return `<!doctype html><html><body style="margin:0;background:#f1f5f9;font-family:Segoe UI,Helvetica,Arial,sans-serif">
  <table width="100%" cellpadding="0" cellspacing="0" style="padding:32px 12px"><tr><td align="center">
  <table width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;background:#ffffff;border-radius:16px;overflow:hidden;border:1px solid #e2e8f0">
    <tr><td style="background:#0b1530;padding:24px 32px">
      <span style="font-size:20px;font-weight:800;color:#ffffff">Core<span style="color:#60a5fa">Solution</span>Labz</span>
      <div style="font-size:11px;letter-spacing:2px;color:#5eead4;margin-top:4px">BUILD · INNOVATE · TRANSFORM</div>
    </td></tr>
    <tr><td style="padding:32px">${inner}</td></tr>
    <tr><td style="padding:18px 32px;background:#f8fafc;color:#94a3b8;font-size:12px;border-top:1px solid #e2e8f0">
      ${siteConfig.name} · ${siteConfig.phone} · ${siteConfig.url.replace("https://", "")}
    </td></tr>
  </table></td></tr></table></body></html>`;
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

  const leadHtml = shell(`
    <h1 style="margin:0 0 6px;font-size:22px;color:#0f172a">New project enquiry</h1>
    <p style="margin:0 0 20px;color:#64748b;font-size:14px">Submitted from the website contact form.</p>
    <table width="100%" cellpadding="0" cellspacing="0" style="border-top:1px solid #e2e8f0">
      ${row("Name", name)}${row("Email", email)}${row("Phone", phone)}${row("Company", company)}
      ${row("Service", service)}${row("Budget", budget)}${row("Heard via", source)}
    </table>
    <div style="margin-top:20px;padding:18px;background:#f8fafc;border-radius:12px;border:1px solid #e2e8f0;color:#0f172a;font-size:14px;line-height:1.6;white-space:pre-wrap">${escapeHtml(message)}</div>
    <a href="mailto:${escapeHtml(email)}" style="display:inline-block;margin-top:22px;background:#2563eb;color:#fff;text-decoration:none;padding:12px 22px;border-radius:999px;font-size:14px;font-weight:600">Reply to ${escapeHtml(name)}</a>
  `);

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
  const replyHtml = shell(`
    <h1 style="margin:0 0 14px;font-size:22px;color:#0f172a">Thanks, ${escapeHtml(firstName)} — we've got your message.</h1>
    <p style="margin:0 0 14px;color:#334155;font-size:15px;line-height:1.65">
      A senior member of our team will review your project details and get back to you within one business day with next steps.
    </p>
    <p style="margin:0 0 22px;color:#334155;font-size:15px;line-height:1.65">
      Need something sooner? Message us on WhatsApp at <strong>${siteConfig.phone}</strong>.
    </p>
    <div style="padding:16px 18px;background:#f8fafc;border-radius:12px;border:1px solid #e2e8f0">
      <div style="font-size:12px;color:#64748b;margin-bottom:6px">Your message</div>
      <div style="font-size:14px;color:#0f172a;line-height:1.6;white-space:pre-wrap">${escapeHtml(message)}</div>
    </div>
    <p style="margin:24px 0 0;color:#0f172a;font-size:14px">— Team ${siteConfig.name}</p>
  `);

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
