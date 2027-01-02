import Link from "next/link";
import { Check, ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { JsonLd } from "@/components/seo/JsonLd";
import { ContactCTA, FAQList, PageHero } from "@/components/seo/InnerPage";
import { siteConfig } from "@/lib/data";
import { breadcrumbSchema, faqSchema, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Pricing & Budget Guide",
  description:
    "Every software project is quoted for the work. As a showcase, a simple website can start under USD 500. The exact price is confirmed in writing after a free call.",
  path: "/pricing",
});

const crumbs = [{ name: "Pricing", path: "/pricing" }];

const bands = [
  {
    label: "From under USD 500",
    examples: [
      "A small business website or landing page",
      "A one-off automation, shown as a starting example",
      "Larger websites, stores, apps and custom systems are quoted separately",
    ],
    timeline: "Confirmed in the quote",
    services: [
      { name: "Website Development", slug: "web-development" },
      { name: "SEO & Digital Marketing", slug: "seo-digital-marketing" },
    ],
  },
];

const faqs = [
  {
    question: "How much does a business website cost?",
    answer:
      "A business website is quoted for the pages, design and integrations you need. As a showcase, a simple site can start from USD 300. That is not a fixed price. We confirm the amount in writing after a free call.",
  },
  {
    question: "How much does a mobile app cost?",
    answer:
      "A mobile app is quoted for the screens, users and features you need. As a showcase, a simple app can start under USD 1,500. That is not a fixed price. The quote includes a milestone plan and a timeline.",
  },
  {
    question: "How much does custom software cost?",
    answer:
      "Custom software is quoted for the screens, user roles and integrations. As a showcase, a smaller system can start from USD 1,500. You get the price in writing before any development work starts.",
  },
  {
    question: "Do you charge by the hour or give a fixed price?",
    answer:
      "The figures on this page are showcase starting points, not a fixed rate card. After a free discovery call we agree a written price for your project, so you know the total cost before work begins. The quote covers scope, milestones, deliverables and a timeline. Changes to scope during the project are quoted separately before they are built.",
  },
  {
    question: "Can you quote in AED, SAR or PKR?",
    answer:
      "Yes. We can quote and invoice in UAE dirhams (AED), Saudi riyals (SAR) or Pakistani rupees (PKR), as well as US dollars. The currency is agreed before the project starts.",
  },
  {
    question: "What is included in the quote?",
    answer:
      "The quote covers discovery, design, development, testing, deployment and a documented handover with source code. It also includes 30 days of post-launch bug fixes. Hosting, domain registration and third-party subscriptions are listed separately so you know the ongoing costs.",
  },
  {
    question: "Are there ongoing costs after launch?",
    answer:
      "Hosting, domain renewal and any third-party services (such as a payment gateway or email provider) are ongoing costs that vary by project. We list these in the quote. After launch you can choose a monthly support plan for updates, backups and small changes, or contact us only when you need new features.",
  },
  {
    question: "What if the scope changes during the project?",
    answer:
      "If you want to add or change features after the quote is agreed, we write a short change request with the extra cost and timeline before building it. The original scope and price stay fixed.",
  },
];

export default function PricingPage() {
  const schema = [
    breadcrumbSchema(crumbs),
    faqSchema(faqs),
  ];

  return (
    <>
      <JsonLd data={schema} />
      <PageHero
        crumbs={crumbs}
        eyebrow="Pricing · Flexible, open to discussion"
        title="How Much Does Software Development Cost?"
        intro="Every project is priced for the work you need. As a showcase, a simple website can start under USD 500. That is a starting example, not a rate card. We confirm the price in writing after a free discovery call, and we can quote in AED, SAR or PKR."
        whatsappMessage="Hi, I'd like to discuss pricing for a project."
      />

      {/* Budget bands table */}
      <section className="section-padding bg-white">
        <Container className="flex max-w-6xl flex-col gap-8">
          <div className="flex flex-col gap-3">
            <h2 className="text-[1.75rem] font-bold leading-tight text-primary sm:text-[2rem]">
              Showcase starting point
            </h2>
            <p className="max-w-3xl text-[15.5px] leading-relaxed text-muted">
              This is a starting example for small work. Your quote depends on scope, features and integrations, which we define together on a free discovery call before any work starts.
            </p>
          </div>

          {/* Desktop table */}
          <div className="hidden overflow-hidden rounded-[1.25rem] border border-border lg:block">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-border bg-surface">
                  <th className="px-6 py-4 text-[13.5px] font-bold uppercase tracking-[0.1em] text-primary/60">
                    Starting point
                  </th>
                  <th className="px-6 py-4 text-[13.5px] font-bold uppercase tracking-[0.1em] text-primary/60">
                    What it typically covers
                  </th>
                  <th className="px-6 py-4 text-[13.5px] font-bold uppercase tracking-[0.1em] text-primary/60">
                    Typical timeline
                  </th>
                </tr>
              </thead>
              <tbody>
                {bands.map((band, i) => (
                  <tr key={band.label} className={i < bands.length - 1 ? "border-b border-border" : ""}>
                    <td className="px-6 py-5 align-top">
                      <span className="font-heading text-[1.05rem] font-bold text-primary">{band.label}</span>
                    </td>
                    <td className="px-6 py-5 align-top">
                      <ul className="flex flex-col gap-1.5">
                        {band.examples.map((ex) => (
                          <li key={ex} className="flex items-start gap-2 text-[14.5px] leading-relaxed text-muted">
                            <Check
                              size={15}
                              className="mt-0.5 shrink-0 text-accent"
                              strokeWidth={2.75}
                              aria-hidden="true"
                            />
                            {ex}
                          </li>
                        ))}
                      </ul>
                    </td>
                    <td className="px-6 py-5 align-top text-[14.5px] text-muted">{band.timeline}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile cards */}
          <div className="flex flex-col gap-4 lg:hidden">
            {bands.map((band) => (
              <div key={band.label} className="rounded-[1.25rem] border border-border bg-surface p-6">
                <p className="font-heading text-[1.1rem] font-bold text-primary">{band.label}</p>
                <p className="mt-1 text-[13.5px] text-muted">Typical timeline: {band.timeline}</p>
                <ul className="mt-4 flex flex-col gap-2">
                  {band.examples.map((ex) => (
                    <li key={ex} className="flex items-start gap-2 text-[14.5px] leading-relaxed text-primary/85">
                      <Check
                        size={15}
                        className="mt-0.5 shrink-0 text-accent"
                        strokeWidth={2.75}
                        aria-hidden="true"
                      />
                      {ex}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Per-band service links */}
      <section className="section-padding bg-surface">
        <Container className="flex max-w-6xl flex-col gap-8">
          <div className="flex flex-col gap-3">
            <h2 className="text-[1.75rem] font-bold leading-tight text-primary">
              What drives the price up or down?
            </h2>
            <p className="max-w-3xl text-[15.5px] leading-relaxed text-muted">
              Every project is different, but these are the factors that change a quote.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-[1.25rem] border border-border bg-white p-6">
              <h3 className="text-[1.05rem] font-bold text-primary">Number of screens and features</h3>
              <p className="mt-2 text-[14.5px] leading-relaxed text-muted">
                A 5-screen system costs less than a 20-screen platform. We scope every screen and feature before
                quoting, so there are no surprises.
              </p>
            </div>
            <div className="rounded-[1.25rem] border border-border bg-white p-6">
              <h3 className="text-[1.05rem] font-bold text-primary">User types and permissions</h3>
              <p className="mt-2 text-[14.5px] leading-relaxed text-muted">
                An app with one user type is simpler than one with admin, manager, staff and customer roles, each with
                different permissions and dashboards.
              </p>
            </div>
            <div className="rounded-[1.25rem] border border-border bg-white p-6">
              <h3 className="text-[1.05rem] font-bold text-primary">Third-party integrations</h3>
              <p className="mt-2 text-[14.5px] leading-relaxed text-muted">
                Connecting to payment gateways, accounting tools, WhatsApp, courier APIs or other systems adds
                development and testing time.
              </p>
            </div>
            <div className="rounded-[1.25rem] border border-border bg-white p-6">
              <h3 className="text-[1.05rem] font-bold text-primary">Bilingual Arabic and English</h3>
              <p className="mt-2 text-[14.5px] leading-relaxed text-muted">
                A bilingual site or app with right-to-left Arabic layouts costs more because every page is designed and
                built twice with proper mirroring.
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* How we quote */}
      <section className="section-padding bg-white">
        <Container className="grid max-w-6xl gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="flex flex-col gap-4">
            <h2 className="text-[1.75rem] font-bold leading-tight text-primary">How we quote a project</h2>
            <ol className="flex flex-col gap-4">
              {[
                {
                  step: "Free discovery call",
                  text: "You tell us what your business does and what you need built. We ask questions about users, features, timeline and budget. The call takes about 30 minutes.",
                },
                {
                  step: "Written scope and quote",
                  text: "We send a document listing every screen, feature, deliverable, milestone and the fixed price. You review it and ask questions before agreeing.",
                },
                {
                  step: "Milestones with working builds",
                  text: "We build in milestones you can test. Payment follows milestones, so you see progress before each payment.",
                },
                {
                  step: "Handover and support",
                  text: "At the end you receive source code, documentation and 30 days of post-launch bug fixes. Optional monthly support is a separate agreement.",
                },
              ].map((item) => (
                <li key={item.step} className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-secondary text-[12px] font-bold text-white" aria-hidden="true">
                    ✓
                  </span>
                  <div>
                    <p className="text-[15.5px] font-bold text-primary">{item.step}</p>
                    <p className="mt-1 text-[14.5px] leading-relaxed text-muted">{item.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <div className="flex flex-col gap-4">
            <h2 className="text-[1.75rem] font-bold leading-tight text-primary">Service pricing at a glance</h2>
            <p className="text-[15px] leading-relaxed text-muted">
              These are showcase starting points only. The real price is made for your project and confirmed in writing.
            </p>
            <div className="flex flex-col gap-3">
              {[
                { name: "Business website", range: "From USD 300", slug: "web-development" },
                { name: "Shopify or WooCommerce store", range: "From USD 500", slug: "ecommerce-development" },
                { name: "Custom software system", range: "From USD 1,500", slug: "custom-software-development" },
                { name: "Mobile app", range: "From under USD 1,500", slug: "mobile-app-development" },
                { name: "Business automation", range: "From USD 150", slug: "business-automation" },
                { name: "Cloud migration and DevOps", range: "From USD 300", slug: "cloud-solutions" },
                { name: "Security assessment", range: "From USD 300", slug: "cybersecurity" },
                { name: "IT consulting and scoping", range: "From USD 100", slug: "it-consulting" },
              ].map((item) => (
                <Link
                  key={item.slug}
                  href={`/services/${item.slug}`}
                  className="flex items-center justify-between rounded-xl border border-border bg-surface px-5 py-3.5 transition-colors hover:border-secondary/40"
                >
                  <div>
                    <span className="text-[14.5px] font-bold text-primary">{item.name}</span>
                    <span className="ml-2 text-[13.5px] text-muted">{item.range}</span>
                  </div>
                  <ArrowRight size={16} className="shrink-0 text-secondary" aria-hidden="true" />
                </Link>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <FAQList faqs={faqs} heading="Pricing: common questions" />

      <ContactCTA
        text={`Tell us what you need and we'll send a quote within one business day, and we're open to discussing it. We can quote in USD, AED, SAR or PKR. ${siteConfig.responsePromise}`}
      />
    </>
  );
}
