import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { JsonLd } from "@/components/seo/JsonLd";
import { ContactCTA, FAQList, PageHero } from "@/components/seo/InnerPage";
import { servicePages } from "@/lib/servicePages";
import { tailorPos } from "@/lib/solutions";
import type { MarketPage } from "@/lib/markets";
import { ORG_ID, absoluteUrl, breadcrumbSchema, faqSchema } from "@/lib/seo";

export function MarketPageView({ page }: { page: MarketPage }) {
  const path = `/${page.slug}`;
  const crumbs = [{ name: page.country.replace(/^the /, "The "), path }];
  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "@id": `${absoluteUrl(path)}#webpage`,
      url: absoluteUrl(path),
      name: page.seoTitle,
      description: page.metaDescription,
      about: { "@id": ORG_ID },
      audience: { "@type": "BusinessAudience", geographicArea: { "@type": "Country", name: page.countryCode } },
    },
    breadcrumbSchema(crumbs),
    faqSchema(page.faqs),
  ];

  return (
    <>
      <JsonLd data={schema} />
      <PageHero
        crumbs={crumbs}
        eyebrow={`For businesses in ${page.country}`}
        title={page.h1}
        intro={page.intro}
        whatsappMessage={page.whatsappMessage}
      />

      <section className="section-padding bg-white">
        <Container className="flex max-w-4xl flex-col gap-6">
          <h2 className="text-[1.9rem] font-bold leading-tight text-primary">
            How much does a software project cost in {page.country}?
          </h2>
          <p className="text-[15.5px] leading-relaxed text-muted">
            Every project is quoted for the work, in {page.currency} if you want. The price is confirmed in writing after a free call. A showcase starting point for small work is on the{" "}
            <Link href="/pricing" className="font-semibold text-secondary underline-offset-2 hover:underline">pricing page</Link>.
          </p>
        </Container>
      </section>

      <section className="section-padding bg-surface">
        <Container className="grid max-w-6xl gap-10 md:grid-cols-2">
          {page.sections.map((s) => (
            <div key={s.heading} className="flex flex-col gap-3">
              <h2 className="text-[1.5rem] font-bold leading-tight text-primary">{s.heading}</h2>
              {s.body.map((p) => (
                <p key={p.slice(0, 40)} className="text-[15px] leading-relaxed text-muted">
                  {p}
                </p>
              ))}
            </div>
          ))}
        </Container>
      </section>

      <section className="section-padding bg-white">
        <Container className="flex max-w-6xl flex-col gap-5">
          <h2 className="text-[1.6rem] font-bold text-primary">Services for businesses in {page.country}</h2>
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {[...servicePages.map((s) => ({ name: s.name, href: `/services/${s.slug}` })), { name: tailorPos.name, href: tailorPos.path }].map((s) => (
              <li key={s.href}>
                <Link
                  href={s.href}
                  className="block rounded-[1rem] border border-border px-5 py-4 font-semibold text-primary transition-colors hover:border-secondary/40 hover:bg-surface"
                >
                  {s.name}
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <FAQList faqs={page.faqs} heading={`Questions from businesses in ${page.country}`} />
      <ContactCTA text={`Tell us about your business in ${page.country} and what you need built. We reply within one business day.`} />
    </>
  );
}
