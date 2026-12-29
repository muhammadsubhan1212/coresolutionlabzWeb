import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Calendar, Clock, ArrowLeft } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs, ContactCTA, FAQList } from "@/components/seo/InnerPage";
import { siteConfig } from "@/lib/data";
import { getBlogPost, blogPosts } from "@/lib/blogPosts";
import { ORG_ID, absoluteUrl, breadcrumbSchema, faqSchema, pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

const linkClass = "font-semibold text-secondary underline underline-offset-4 hover:text-primary";

export function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) return {};
  return pageMetadata({
    title: post.seoTitle,
    description: post.metaDescription,
    path: `/blog/${post.slug}`,
    image: post.image,
  });
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) notFound();

  const crumbs = [
    { name: "Blog", path: "/blog" },
    { name: post.title, path: `/blog/${post.slug}` },
  ];

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.metaDescription,
    image: absoluteUrl(post.image),
    datePublished: post.publishedAt,
    dateModified: post.updatedAt,
    author: {
      "@type": "Person",
      name: post.author.name,
      ...(post.author.url ? { url: post.author.url } : {}),
    },
    publisher: { "@id": ORG_ID },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": absoluteUrl(`/blog/${post.slug}`),
    },
    wordCount: post.content.reduce(
      (sum, s) => sum + s.body.join(" ").split(/\s+/).length,
      0
    ),
  };

  const schema = [
    breadcrumbSchema(crumbs),
    articleSchema,
    ...(post.faqs && post.faqs.length > 0 ? [faqSchema(post.faqs)] : []),
  ];

  return (
    <>
      <JsonLd data={schema} />

      <section className="bg-surface pb-14 pt-32 sm:pt-36 lg:pb-20 lg:pt-44">
        <Container className="flex max-w-3xl flex-col gap-6">
          <Breadcrumbs items={crumbs} />

          <div className="flex items-center gap-3 text-[13.5px] text-muted">
            <span className="flex items-center gap-1.5">
              <Calendar size={14} aria-hidden="true" />
              <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
            </span>
            <span className="flex items-center gap-1.5">
              <Clock size={14} aria-hidden="true" />
              {post.readingTime}
            </span>
          </div>

          <h1 className="text-balance text-[2rem] font-extrabold leading-[1.1] tracking-tight text-primary sm:text-[2.6rem]">
            {post.title}
          </h1>

          <p className="max-w-3xl text-[16.5px] leading-relaxed text-primary/80 sm:text-[18px]">
            {post.excerpt}
          </p>

          <p className="text-[13.5px] text-muted">
            By {post.author.name} · {siteConfig.name}
          </p>
        </Container>
      </section>

      <article className="section-padding bg-white">
        <Container className="flex max-w-3xl flex-col gap-10">
          {post.content.map((section) => (
            <section key={section.heading} className="flex flex-col gap-4">
              <h2 className="text-[1.5rem] font-bold leading-tight text-primary sm:text-[1.75rem]">
                {section.heading}
              </h2>
              {section.body.map((paragraph, i) => (
                <p key={i} className="text-[15.5px] leading-relaxed text-muted">
                  {paragraph}
                </p>
              ))}
              {section.table && (
                <div className="overflow-x-auto rounded-xl border border-border">
                  <table className="w-full text-left text-[14.5px]">
                    <thead>
                      <tr className="border-b border-border bg-surface">
                        {section.table.headers.map((h) => (
                          <th key={h} className="px-4 py-3 font-bold text-primary/70 sm:px-5">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {section.table.rows.map((row, ri) => (
                        <tr key={ri} className={ri < section.table!.rows.length - 1 ? "border-b border-border" : ""}>
                          {row.map((cell, ci) => (
                            <td key={ci} className="px-4 py-3 text-muted sm:px-5">
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
              {section.links && (
                <ul className="flex list-disc flex-col gap-2 pl-5 text-[15.5px] text-muted">
                  {section.links.map((l) => (
                    <li key={l.href}>
                      {l.href.startsWith("/") ? (
                        <Link href={l.href} className={linkClass}>
                          {l.label}
                        </Link>
                      ) : (
                        <a href={l.href} target="_blank" rel="noopener noreferrer" className={linkClass}>
                          {l.label}
                        </a>
                      )}
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </Container>
      </article>

      {post.faqs && post.faqs.length > 0 && (
        <FAQList faqs={post.faqs} heading="Frequently asked questions" />
      )}

      <section className="section-padding bg-surface">
        <Container className="flex max-w-3xl flex-col items-start gap-4">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-[15px] font-semibold text-secondary hover:underline"
          >
            <ArrowLeft size={16} aria-hidden="true" />
            Back to all articles
          </Link>
        </Container>
      </section>

      <ContactCTA
        text={`Have a question about this topic or need help with your project? Send us a message. ${siteConfig.responsePromise}`}
      />
    </>
  );
}
