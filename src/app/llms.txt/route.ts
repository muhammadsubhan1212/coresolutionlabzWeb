import { faqs, khayati, siteConfig, workplexa } from "@/lib/data";
import { servicePages } from "@/lib/servicePages";
import { marketPages } from "@/lib/markets";
import { blogPosts } from "@/lib/blogPosts";
import { tailorPos } from "@/lib/solutions";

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
    "## Solutions",
    `- [${tailorPos.name}](${u(tailorPos.path)}): ${tailorPos.metaDescription}`,
    "",
    "## Products and apps we built",
    `- [${workplexa.name}](${workplexa.url}): ${workplexa.description}`,
    `- ${khayati.name}: ${khayati.description}`,
    "",
    "## Countries we serve",
    ...marketPages.map((m) => `- [${m.seoTitle}](${u(`/${m.slug}`)})`),
    "- Qatar and Pakistan: see the homepage and service pages",
    "",
    ...(blogPosts.length > 0
      ? [
          "## Blog",
          ...blogPosts.map((p) => `- [${p.title}](${u(`/blog/${p.slug}`)}): ${p.metaDescription}`),
          "",
        ]
      : []),
    "## Company",
    `- [About ${siteConfig.name}](${u("/about")})`,
    `- [Pricing & budget guide](${u("/pricing")}): starting ranges from under USD 500 to custom quotes above USD 4,000, with per-service pricing and timelines (not fixed, open to discussion)`,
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
