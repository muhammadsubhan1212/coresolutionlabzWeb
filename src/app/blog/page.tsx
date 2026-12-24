import Link from "next/link";
import { ArrowRight, Calendar, Clock } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs, ContactCTA } from "@/components/seo/InnerPage";
import { siteConfig } from "@/lib/data";
import { blogConfig, blogPosts } from "@/lib/blogPosts";
import { breadcrumbSchema, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: blogConfig.seoTitle,
  description: blogConfig.description,
  path: "/blog",
});

const crumbs = [{ name: "Blog", path: "/blog" }];

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default function BlogIndexPage() {
  const schema = [breadcrumbSchema(crumbs)];

  return (
    <>
      <JsonLd data={schema} />

      <section className="bg-surface pb-14 pt-32 sm:pt-36 lg:pb-20 lg:pt-44">
        <Container className="flex max-w-4xl flex-col gap-6">
          <Breadcrumbs items={crumbs} />
          <p className="font-heading text-[13px] font-bold uppercase tracking-[0.16em] text-secondary">
            Blog · Insights for businesses
          </p>
          <h1 className="text-balance text-[2.2rem] font-extrabold leading-[1.08] tracking-tight text-primary sm:text-5xl">
            Software Development Insights
          </h1>
          <p className="max-w-3xl text-[16.5px] leading-relaxed text-primary/80 sm:text-[18px]">
            {blogConfig.description}
          </p>
        </Container>
      </section>

      <section className="section-padding bg-white">
        <Container className="flex max-w-5xl flex-col gap-8">
          {blogPosts.length === 0 ? (
            <div className="flex flex-col items-center gap-4 py-16 text-center">
              <p className="text-[1.1rem] font-bold text-primary">Articles coming soon</p>
              <p className="max-w-md text-[15px] leading-relaxed text-muted">
                We are writing practical guides on software development, mobile apps, web development and technology
                decisions for businesses in the Gulf and Pakistan. Check back soon.
              </p>
            </div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2">
              {blogPosts.map((post) => (
                <Link
                  key={post.slug}
                  href={`/blog/${post.slug}`}
                  className="group flex flex-col gap-4 rounded-[1.25rem] border border-border bg-white p-6 transition-all hover:border-secondary/40 hover:shadow-soft"
                >
                  <div className="flex flex-col gap-2">
                    <div className="flex items-center gap-3 text-[13px] text-muted">
                      <span className="flex items-center gap-1.5">
                        <Calendar size={13} aria-hidden="true" />
                        {formatDate(post.publishedAt)}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Clock size={13} aria-hidden="true" />
                        {post.readingTime}
                      </span>
                    </div>
                    <h2 className="text-[1.1rem] font-bold leading-snug text-primary group-hover:text-secondary">
                      {post.title}
                    </h2>
                    <p className="text-[14.5px] leading-relaxed text-muted">{post.excerpt}</p>
                  </div>
                  <div className="mt-auto flex items-center gap-1 text-[14px] font-semibold text-secondary">
                    Read article
                    <ArrowRight
                      size={15}
                      className="transition-transform group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </div>
                </Link>
              ))}
            </div>
          )}
        </Container>
      </section>

      <ContactCTA
        text={`Have a question about software development for your business? Send us a message and we will help. ${siteConfig.responsePromise}`}
      />
    </>
  );
}
