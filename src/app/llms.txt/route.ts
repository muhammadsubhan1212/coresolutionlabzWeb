import { faqs, siteConfig } from "@/lib/data";
import { servicePages } from "@/lib/servicePages";
import { marketPages } from "@/lib/markets";

export const dynamic = "force-static";

export function GET() {
  const u = (p: string) => `${siteConfig.url}${p}`;
  const body = [
    `# ${siteConfig.name}`,
    "",
    `> ${siteConfig.description}`,
    "",
    `Founded by ${siteConfig.founders.join(" and ")}. Office: ${siteConfig.location}.`,
    "",
    "## Services",
    ...servicePages.map((s) => `- [${s.name}](${u(`/services/${s.slug}`)}): ${s.metaDescription}`),
    "",
    "## Countries we serve",
    ...marketPages.map((m) => `- [${m.seoTitle}](${u(`/${m.slug}`)})`),
    "- Qatar and Pakistan: see the homepage and service pages",
    "",
    "## Company",
    `- [About ${siteConfig.name}](${u("/about")})`,
    `- [Pricing & budget guide](${u("/pricing")}): budget bands from under USD 2,000 to above USD 15,000, with per-service pricing and timelines`,
    `- [All services](${u("/services")})`,
    "",
    "## Frequently asked questions",
    ...faqs.map((f) => `- ${f.question} ${f.answer}`),
    "",
    "## Contact",
    `- Email: ${siteConfig.email}`,
    `- WhatsApp / phone: ${siteConfig.phone}`,
    `- Website: ${siteConfig.url}`,
    "",
  ].join("\n");
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
