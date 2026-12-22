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
    "How much does custom software, a website or a mobile app cost? See CoreSolutionLabz budget bands from under USD 500 for a website to custom quotes for larger systems.",
  path: "/pricing",
});

const crumbs = [{ name: "Pricing", path: "/pricing" }];

const bands = [
  {
    label: "Under USD 500",
    examples: [
      "Business website with 5 to 8 pages",
      "Single landing page for a campaign",
      "One-off automation or integration",
      "SEO audit and technical fixes",
    ],
    timeline: "1 to 4 weeks",
    services: [
      { name: "Website Development", slug: "web-development" },
      { name: "SEO & Digital Marketing", slug: "seo-digital-marketing" },
    ],
  },
  {
    label: "USD 500 – 1,500",
    examples: [
      "Larger business website or redesign",
      "Bilingual Arabic and English website",
      "Shopify or WooCommerce store",
      "IT consulting and project scoping",
      "Security assessment and hardening",
    ],
    timeline: "2 to 6 weeks",
    services: [
      { name: "Website Development", slug: "web-development" },
      { name: "E-commerce Development", slug: "ecommerce-development" },
      { name: "IT Consulting", slug: "it-consulting" },
      { name: "Cybersecurity", slug: "cybersecurity" },
    ],
  },
  {
    label: "USD 1,500 – 4,000",
    examples: [
      "Custom management system (5 to 10 screens)",
      "Mobile app MVP with admin panel",
      "Custom Next.js storefront",
      "Connected set of business automations",
      "Cloud migration with CI/CD setup",
    ],
    timeline: "6 to 14 weeks",
    services: [
      { name: "Custom Software", slug: "custom-software-development" },
      { name: "Mobile App Development", slug: "mobile-app-development" },
      { name: "Business Automation", slug: "business-automation" },
      { name: "Cloud Solutions", slug: "cloud-solutions" },
    ],
  },
  {
    label: "Above USD 4,000 (custom quote)",
    examples: [
      "Large platform with several user types",
      "Mobile app with payments, maps and real-time tracking",
      "Multi-system integration programme",
      "Full security overhaul for a regulated business",
    ],
    timeline: "10 to 16+ weeks",
    services: [
      { name: "Custom Software", slug: "custom-software-development" },
      { name: "Mobile App Development", slug: "mobile-app-development" },
      { name: "Cloud Solutions", slug: "cloud-solutions" },
    ],
  },
];

const faqs = [
  {
    question: "How much does a business website cost?",
    answer:
      "A business website with 5 to 8 pages usually costs USD 300 to 1,200, depending on design, number of pages and integrations. A bilingual Arabic and English site costs a bit more because every page is built twice. These are starting ranges, not fixed prices. Bigger or more complex work, like enterprise systems or projects with many integrations, is quoted separately, and every price is open to discussion.",
  },
  {
    question: "How much does a mobile app cost?",
    answer:
      "An MVP mobile app with an admin panel usually costs USD 1,500 to 4,000 when built by our team in Pakistan. Simple apps can cost less; apps with payments, maps and several user types are quoted separately. The quote includes a milestone plan with a timeline.",
  },
  {
    question: "How much does custom software cost?",
    answer:
      "Most custom systems start from about USD 1,500, and smaller tools can cost less. The price depends on the number of screens, user roles and integrations, and larger systems get a custom quote. You get the price in writing before any development work starts.",
  },
  {
    question: "Do you charge by the hour or give a fixed price?",
    answer:
      "Our listed ranges are a starting point, not a fixed rate card. After a free discovery call we agree a written price for your project, so you know the total cost before work begins. The quote covers scope, milestones, deliverables and a timeline. Changes to scope during the project are quoted separately before they are built.",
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
        intro="Most projects we quote fall into one of four budget bands: under USD 500, USD 500 to 1,500, USD 1,500 to 4,000, or above USD 4,000 for larger custom work. A simple business website sits at the lower end; a mobile app or a custom management system usually sits in the middle or upper bands. These are starting ranges, not fixed prices. Bigger or more complex work, like enterprise systems or projects with many integrations, is quoted separately, and every price is open to discussion. We confirm the price in writing after a free discovery call, and we can quote in AED, SAR or PKR."
        whatsappMessage="Hi, I'd like to discuss pricing for a project."
      />

      {/* Budget bands table */}
      <section className="section-padding bg-white">
        <Container className="flex max-w-6xl flex-col gap-8">
          <div className="flex flex-col gap-3">
            <h2 className="text-[1.75rem] font-bold leading-tight text-primary sm:text-[2rem]">
              Budget bands at a glance
            </h2>
            <p className="max-w-3xl text-[15.5px] leading-relaxed text-muted">
              These bands cover most of the projects we deliver. Your actual quote depends on scope, features and
              integrations, which we define together on a free discovery call before any work starts.
            </p>
          </div>

          {/* Desktop table */}
          <div className="hidden overflow-hidden rounded-[1.25rem] border border-border lg:block">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-border bg-surface">
                  <th className="px-6 py-4 text-[13.5px] font-bold uppercase tracking-[0.1em] text-primary/60">
                    Budget band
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
              Every project is different, but these are the factors that move a quote between budget bands.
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
              Each service page has specific cost and timeline information. Here are the most common starting points. They are not fixed: larger work is quoted separately and we are happy to talk about price.
            </p>
            <div className="flex flex-col gap-3">
              {[
                { name: "Business website (5–8 pages)", range: "USD 300 to 1,200", slug: "web-development" },
                { name: "Shopify or WooCommerce store", range: "USD 500 to 1,500", slug: "ecommerce-development" },
                { name: "Custom software system", range: "From USD 1,500", slug: "custom-software-development" },
                { name: "Mobile app MVP", range: "USD 1,500 to 4,000", slug: "mobile-app-development" },
                { name: "Business automation", range: "USD 150 to 1,000", slug: "business-automation" },
                { name: "Cloud migration and DevOps", range: "USD 300 to 2,500", slug: "cloud-solutions" },
                { name: "Security assessment", range: "USD 300 to 1,500", slug: "cybersecurity" },
                { name: "IT consulting and scoping", range: "USD 100 to 800", slug: "it-consulting" },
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
