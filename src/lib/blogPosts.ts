import { siteConfig } from "@/lib/data";

export type BlogPost = {
  slug: string;
  title: string;
  seoTitle: string;
  metaDescription: string;
  publishedAt: string;
  updatedAt: string;
  author: { name: string; url?: string };
  image: string;
  imageAlt: string;
  readingTime: string;
  excerpt: string;
  tags: string[];
  content: BlogSection[];
  faqs?: { question: string; answer: string }[];
};

export type BlogSection = {
  heading: string;
  body: string[];
};

export const blogConfig = {
  title: "Blog",
  seoTitle: "Blog – Software Development Insights",
  description: `Articles on software development, mobile apps, web development and technology for businesses in the UAE, Saudi Arabia and Pakistan, by the ${siteConfig.name} team.`,
};

export const blogPosts: BlogPost[] = [];

export function getBlogPost(slug: string): BlogPost | undefined {
  return blogPosts.find((p) => p.slug === slug);
}
