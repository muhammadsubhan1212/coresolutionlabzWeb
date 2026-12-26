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
            These are starting ranges, converted to {page.currency} at the fixed USD peg. They are not fixed prices: larger
            or more complex work is quoted separately, and every price is open to discussion on a free call.
          </p>
          <div className="overflow-x-auto rounded-[1.25rem] border border-border">
            <table className="w-full min-w-[560px] text-left text-[14.5px]">
              <thead className="bg-surface text-primary">
                <tr>
                  <th scope="col" className="px-5 py-3 font-semibold">Budget (USD)</th>
                  <th scope="col" className="px-5 py-3 font-semibold">Approx. {page.currency}</th>
                  <th scope="col" className="px-5 py-3 font-semibold">Typical projects</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border text-primary/85">
                {page.budgetBands.map((b) => (
                  <tr key={b.band}>
                    <td className="px-5 py-3">{b.band}</td>
                    <td className="px-5 py-3">{b.local}</td>
                    <td className="px-5 py-3 text-muted">{b.typical}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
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
