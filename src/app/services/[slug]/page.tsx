import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { JsonLd } from "@/components/seo/JsonLd";
import { ContactCTA, FAQList, PageHero } from "@/components/seo/InnerPage";
import { siteConfig } from "@/lib/data";
import { getServicePage, servicePages } from "@/lib/servicePages";
import { ORG_ID, absoluteUrl, breadcrumbSchema, faqSchema, pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return servicePages.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const page = getServicePage(slug);
  if (!page) return {};
  return pageMetadata({ title: page.seoTitle, description: page.metaDescription, path: `/services/${page.slug}` });
}

export default async function ServicePageRoute({ params }: Props) {
  const { slug } = await params;
  const page = getServicePage(slug);
  if (!page) notFound();

  const path = `/services/${page.slug}`;
  const crumbs = [
    { name: "Services", path: "/services" },
    { name: page.name, path },
  ];
  const related = page.related.map(getServicePage).filter((p) => p !== undefined);

  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": `${absoluteUrl(path)}#service`,
      name: page.name,
      serviceType: page.name,
      description: page.metaDescription,
      url: absoluteUrl(path),
      provider: { "@id": ORG_ID },
      areaServed: ["AE", "SA", "QA", "PK"].map((c) => ({ "@type": "Country", name: c })),
    },
    breadcrumbSchema(crumbs),
    faqSchema(page.faqs),
  ];

  return (
    <>
      <JsonLd data={schema} />
      <PageHero
        crumbs={crumbs}
        eyebrow={`${page.name} · UAE, Saudi Arabia, Qatar & Pakistan`}
        title={page.h1}
        intro={page.intro}
        whatsappMessage={page.whatsappMessage}
      />

      <section className="section-padding bg-white">
        <Container className="grid max-w-6xl gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
          <div className="flex flex-col gap-4">
            <h2 className="text-[1.75rem] font-bold leading-tight text-primary">Who this service is for</h2>
            <ul className="flex flex-col gap-3">
              {page.forWho.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-[15px] leading-relaxed text-primary/85">
                  <Check size={17} className="mt-1 shrink-0 text-accent" strokeWidth={2.75} aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col gap-6">
            <h2 className="text-[1.75rem] font-bold leading-tight text-primary">What we build</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              {page.offerings.map((o) => (
                <div key={o.title} className="rounded-[1.25rem] border border-border bg-surface p-6">
                  <h3 className="text-[1.05rem] font-bold text-primary">{o.title}</h3>
                  <p className="mt-2 text-[14.5px] leading-relaxed text-muted">{o.text}</p>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <section className="section-padding bg-surface">
        <Container className="grid max-w-6xl gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="flex flex-col gap-4">
            <h2 className="text-[1.75rem] font-bold leading-tight text-primary">What you get</h2>
            <ul className="flex flex-col gap-3">
              {page.deliverables.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-[15px] leading-relaxed text-primary/85">
                  <Check size={17} className="mt-1 shrink-0 text-accent" strokeWidth={2.75} aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
            <h2 className="mt-6 text-[1.75rem] font-bold leading-tight text-primary">
              How long does {page.name.toLowerCase()} take?
            </h2>
            <p className="text-[15px] leading-relaxed text-muted">{page.timeline}</p>
          </div>
          <div className="flex flex-col gap-4">
            <h2 className="text-[1.75rem] font-bold leading-tight text-primary">Technologies we use</h2>
            <ul className="flex flex-wrap gap-2">
              {page.tools.map((t) => (
                <li key={t} className="rounded-full border border-border bg-white px-3 py-1.5 text-[13.5px] font-medium text-primary/85">
                  {t}
                </li>
              ))}
            </ul>
            <h2 className="mt-6 text-[1.75rem] font-bold leading-tight text-primary">For clients in the Gulf</h2>
            <p className="text-[15px] leading-relaxed text-muted">{page.gulfNote}</p>
            <p className="text-[15px] leading-relaxed text-muted">
              Our team works from Karachi, one hour ahead of the UAE and two hours ahead of Saudi Arabia, so calls and
              updates happen during your working day. See our pages for{" "}
              <Link href="/uae" className="font-semibold text-secondary hover:underline">UAE businesses</Link> and{" "}
              <Link href="/saudi-arabia" className="font-semibold text-secondary hover:underline">Saudi businesses</Link>.
            </p>
          </div>
        </Container>
      </section>

      <FAQList faqs={page.faqs} heading={`${page.name}: common questions`} />

      <section className="pb-16">
        <Container className="flex max-w-6xl flex-col gap-5">
          <h2 className="text-[1.5rem] font-bold text-primary">Related services</h2>
          <div className="grid gap-4 sm:grid-cols-3">
            {related.map((r) => (
              <Link
                key={r.slug}
                href={`/services/${r.slug}`}
                className="rounded-[1.25rem] border border-border p-5 transition-colors hover:border-secondary/40 hover:bg-surface"
              >
                <span className="font-heading text-[1.05rem] font-bold text-primary">{r.name}</span>
                <span className="mt-1 block text-[14px] text-muted">{r.metaDescription}</span>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      <ContactCTA text={`Tell us what you need and we'll send a fixed quote for your ${page.name.toLowerCase()} project. ${siteConfig.responsePromise}`} />
    </>
  );
}
