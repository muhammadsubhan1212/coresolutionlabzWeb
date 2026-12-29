import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/data";
import { servicePages } from "@/lib/servicePages";
import { marketPages } from "@/lib/markets";
import { blogPosts } from "@/lib/blogPosts";
import { tailorPos } from "@/lib/solutions";

// Bump this date whenever page content changes, so lastModified stays truthful.
const CONTENT_UPDATED = new Date("2026-12-29");

export default function sitemap(): MetadataRoute.Sitemap {
  const url = (path: string) => `${siteConfig.url}${path}`;
  return [
    { url: url("/"), lastModified: CONTENT_UPDATED, changeFrequency: "monthly", priority: 1 },
    { url: url("/services"), lastModified: CONTENT_UPDATED, changeFrequency: "monthly", priority: 0.9 },
    ...servicePages.map((s) => ({
      url: url(`/services/${s.slug}`),
      lastModified: CONTENT_UPDATED,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...marketPages.map((m) => ({
      url: url(`/${m.slug}`),
      lastModified: CONTENT_UPDATED,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    { url: url(tailorPos.path), lastModified: CONTENT_UPDATED, changeFrequency: "monthly", priority: 0.8 },
    { url: url("/pricing"), lastModified: CONTENT_UPDATED, changeFrequency: "monthly", priority: 0.8 },
    { url: url("/blog"), lastModified: CONTENT_UPDATED, changeFrequency: "weekly", priority: 0.8 },
    ...blogPosts.map((p) => ({
      url: url(`/blog/${p.slug}`),
      lastModified: new Date(p.updatedAt),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    { url: url("/about"), lastModified: CONTENT_UPDATED, changeFrequency: "yearly", priority: 0.6 },
    { url: url("/privacy-policy"), lastModified: new Date("2026-12-26"), changeFrequency: "yearly", priority: 0.2 },
    { url: url("/terms-of-service"), lastModified: new Date("2026-01-01"), changeFrequency: "yearly", priority: 0.2 },
  ];
}
