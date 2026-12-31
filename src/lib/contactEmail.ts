import { siteConfig } from "@/lib/data";

function escapeHtml(s: string) {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function field(label: string, value: string) {
  if (!value) return "";
  return `<tr>
    <td class="stack" style="padding:12px 0;border-bottom:1px solid #e2e8f0;width:132px;vertical-align:top;color:#64748b;font-size:12px;letter-spacing:.04em;text-transform:uppercase">${escapeHtml(label)}</td>
    <td class="stack" style="padding:12px 0;border-bottom:1px solid #e2e8f0;vertical-align:top;color:#0f172a;font-size:15px;line-height:1.5;font-weight:600">${escapeHtml(value)}</td>
  </tr>`;
}

function shell(preview: string, inner: string) {
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="color-scheme" content="light">
  <title>${escapeHtml(preview)}</title>
  <style>
    @media only screen and (max-width:620px) {
      .wrap { padding:12px 8px !important; }
      .pad { padding:22px 16px !important; }
      .stack { display:block !important; width:100% !important; padding-bottom:4px !important; }
      .btn a { display:block !important; text-align:center !important; }
      h1 { font-size:22px !important; }
    }
  </style>
</head>
<body style="margin:0;padding:0;background:#e8eef8;font-family:Segoe UI,Helvetica,Arial,sans-serif">
  <div style="display:none;max-height:0;overflow:hidden">${escapeHtml(preview)}</div>
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" class="wrap" style="background:#e8eef8;padding:28px 12px">
    <tr><td align="center">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;background:#ffffff;border-radius:18px;overflow:hidden;border:1px solid #e2e8f0">
        <tr><td style="background:#0b1530;padding:26px 28px">
          <div style="color:#5eead4;font-size:11px;letter-spacing:.16em;text-transform:uppercase">Build · Innovate · Transform</div>
          <div style="color:#ffffff;font-size:24px;font-weight:800;margin-top:8px">Core<span style="color:#60a5fa">Solution</span>Labz</div>
          <div style="height:3px;width:56px;background:#5eead4;margin-top:14px;border-radius:99px"></div>
        </td></tr>
        <tr><td class="pad" style="padding:28px">${inner}</td></tr>
        <tr><td style="padding:16px 28px;background:#f8fafc;color:#64748b;font-size:12px;border-top:1px solid #e2e8f0">
          ${escapeHtml(siteConfig.name)} · ${escapeHtml(siteConfig.phone)} · ${escapeHtml(siteConfig.url.replace("https://", ""))}
        </td></tr>
      </table>
    </td></tr>
  </table>
</body>
</html>`;
}

export function leadEmailHtml(fields: {
  name: string;
  email: string;
  phone: string;
  company: string;
  service: string;
  budget: string;
  source: string;
  message: string;
}) {
  return shell(
    `New project enquiry from ${fields.name}`,
    `<div style="display:inline-block;background:#f8fafc;color:#64748b;font-size:11px;letter-spacing:.12em;text-transform:uppercase;padding:6px 10px;border-radius:999px">Website form</div>
    <h1 style="margin:14px 0 8px;font-size:26px;line-height:1.25;color:#0f172a">New project enquiry</h1>
    <p style="margin:0 0 18px;color:#64748b;font-size:15px;line-height:1.6">Submitted from the CoreSolutionLabz contact form.</p>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
      ${field("Name", fields.name)}${field("Email", fields.email)}${field("Phone", fields.phone)}${field("Company", fields.company)}
      ${field("Service", fields.service)}${field("Budget", fields.budget)}${field("Heard via", fields.source)}
    </table>
    <div style="margin-top:20px;padding:16px 18px;background:#f8fafc;border-radius:14px;border:1px solid #e2e8f0">
      <div style="color:#64748b;font-size:11px;letter-spacing:.1em;text-transform:uppercase;margin-bottom:8px">Message</div>
      <div style="color:#0f172a;font-size:15px;line-height:1.6;white-space:pre-wrap">${escapeHtml(fields.message)}</div>
    </div>
    <div class="btn" style="margin-top:22px">
      <a href="mailto:${escapeHtml(fields.email)}" style="display:inline-block;background:#2563eb;color:#ffffff;text-decoration:none;padding:14px 22px;border-radius:999px;font-size:15px;font-weight:700">Reply to ${escapeHtml(fields.name)}</a>
    </div>`,
  );
}

export function replyEmailHtml(firstName: string, message: string) {
  return shell(
    `We received your message — ${siteConfig.name}`,
    `<h1 style="margin:0 0 12px;font-size:26px;line-height:1.25;color:#0f172a">Thanks, ${escapeHtml(firstName)}. We have your message.</h1>
    <p style="margin:0 0 14px;color:#334155;font-size:15px;line-height:1.65">
      A senior member of our team will review your project details and get back to you within one business day with next steps.
    </p>
    <p style="margin:0 0 22px;color:#334155;font-size:15px;line-height:1.65">
      Need something sooner? Message us on WhatsApp at <strong>${escapeHtml(siteConfig.phone)}</strong>.
    </p>
    <div style="padding:16px 18px;background:#f8fafc;border-radius:14px;border:1px solid #e2e8f0">
      <div style="color:#64748b;font-size:11px;letter-spacing:.1em;text-transform:uppercase;margin-bottom:8px">Your message</div>
      <div style="color:#0f172a;font-size:15px;line-height:1.6;white-space:pre-wrap">${escapeHtml(message)}</div>
    </div>
    <p style="margin:24px 0 0;color:#0f172a;font-size:14px">— Team ${escapeHtml(siteConfig.name)}</p>`,
  );
}
