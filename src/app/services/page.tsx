import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { JsonLd } from "@/components/seo/JsonLd";
import { ContactCTA, PageHero } from "@/components/seo/InnerPage";
import { servicePages } from "@/lib/servicePages";
import { absoluteUrl, breadcrumbSchema, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Software, Web & App Development Services",
  description:
    "All CoreSolutionLabz services: custom software, websites, mobile apps, e-commerce, UI/UX, automation, cloud, security, SEO and IT consulting.",
  path: "/services",
});

const crumbs = [{ name: "Services", path: "/services" }];

export default function ServicesIndexPage() {
  const schema = [
    breadcrumbSchema(crumbs),
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      itemListElement: servicePages.map((s, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: s.name,
        url: absoluteUrl(`/services/${s.slug}`),
      })),
    },
  ];

  return (
    <>
      <JsonLd data={schema} />
      <PageHero
        crumbs={crumbs}
        eyebrow="Our services"
        title="Software, Web and App Development Services"
        intro="CoreSolutionLabz offers ten services for small and mid-sized businesses in the UAE, Saudi Arabia, Qatar and Pakistan. Each project starts with a free discovery call and a fixed written quote, and ends with a documented handover of code and accounts to you."
        whatsappMessage="Hi, I'd like to know which of your services fits my project."
      />
      <section className="section-padding bg-white">
        <Container className="grid max-w-6xl gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {servicePages.map((s) => (
            <Link
              key={s.slug}
              href={`/services/${s.slug}`}
              className="group flex flex-col gap-3 rounded-[1.5rem] border border-border bg-surface p-7 transition-all hover:-translate-y-0.5 hover:border-secondary/30 hover:bg-white"
            >
              <h2 className="flex items-start justify-between gap-3 text-[1.2rem] font-bold text-primary">
                {s.name}
                <ArrowUpRight size={18} className="shrink-0 text-secondary transition-transform group-hover:rotate-45" aria-hidden="true" />
              </h2>
              <p className="text-[14.5px] leading-relaxed text-muted">{s.metaDescription}</p>
            </Link>
          ))}
        </Container>
      </section>
      <ContactCTA text="Not sure which service fits? Describe the problem and we'll recommend the right approach, free." />
    </>
  );
}
