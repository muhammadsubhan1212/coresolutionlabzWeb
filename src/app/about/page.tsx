import { Container } from "@/components/ui/Container";
import { JsonLd } from "@/components/seo/JsonLd";
import { ContactCTA, PageHero } from "@/components/seo/InnerPage";
import { siteConfig, socialLinks, techStack } from "@/lib/data";
import { ORG_ID, absoluteUrl, breadcrumbSchema, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "About CoreSolutionLabz",
  description:
    "CoreSolutionLabz is a Karachi-based software company founded by Muhammad Subhan and Saud Ashfaq, building software for businesses in the UAE, Saudi Arabia and Pakistan.",
  path: "/about",
});

const crumbs = [{ name: "About", path: "/about" }];

const principles = [
  {
    title: "A fixed quote before any work",
    text: "Every project starts with a free discovery call and a written scope, timeline and price. Changes are quoted before they are built.",
  },
  {
    title: "Weekly progress you can see",
    text: "You get a working build to test at each milestone and a short written update every week, not a surprise at the end.",
  },
  {
    title: "You own everything",
    text: "Source code, designs, domains and hosting accounts belong to your business. We hand them over with documentation.",
  },
  {
    title: "Your working hours",
    text: "Karachi is one hour ahead of the UAE and two hours ahead of Saudi Arabia, so we answer during your business day.",
  },
];

export default function AboutPage() {
  const schema = [
    breadcrumbSchema(crumbs),
    {
      "@context": "https://schema.org",
      "@type": "AboutPage",
      url: absoluteUrl("/about"),
      name: "About CoreSolutionLabz",
      mainEntity: { "@id": ORG_ID },
    },
    ...siteConfig.founders.map((name) => ({
      "@context": "https://schema.org",
      "@type": "Person",
      name,
      jobTitle: "Co-founder",
      worksFor: { "@id": ORG_ID },
    })),
  ];

  return (
    <>
      <JsonLd data={schema} />
      <PageHero
        crumbs={crumbs}
        eyebrow="About us"
        title="What is CoreSolutionLabz?"
        intro={siteConfig.description}
        whatsappMessage="Hi, I'd like to know more about CoreSolutionLabz."
      />

      <section className="section-padding bg-white">
        <Container className="grid max-w-6xl gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="flex flex-col gap-4">
            <h2 className="text-[1.75rem] font-bold leading-tight text-primary">Who runs CoreSolutionLabz</h2>
            <p className="text-[15.5px] leading-relaxed text-muted">
              CoreSolutionLabz was founded by {siteConfig.founders[0]} and {siteConfig.founders[1]}, who lead every
              project personally, from the first discovery call to the final handover. You talk directly to the people
              designing and building your software.
            </p>
            <p className="text-[15.5px] leading-relaxed text-muted">
              Our office is in Karachi, Pakistan, at {siteConfig.location.replace("CoreSolutionLabz, ", "")}. We work
              with businesses in the UAE, Saudi Arabia, Qatar and Pakistan, and with remote clients elsewhere.
            </p>
            <p className="text-[15.5px] leading-relaxed text-muted">
              Follow us on{" "}
              <a href={socialLinks.linkedin} target="_blank" rel="noopener noreferrer" className="font-semibold text-secondary hover:underline">
                LinkedIn
              </a>{" "}
              and{" "}
              <a href={socialLinks.facebook} target="_blank" rel="noopener noreferrer" className="font-semibold text-secondary hover:underline">
                Facebook
              </a>
              .
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {principles.map((p) => (
              <div key={p.title} className="rounded-[1.25rem] border border-border bg-surface p-6">
                <h3 className="text-[1.05rem] font-bold text-primary">{p.title}</h3>
                <p className="mt-2 text-[14.5px] leading-relaxed text-muted">{p.text}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="section-padding bg-surface">
        <Container className="flex max-w-6xl flex-col gap-6">
          <h2 className="text-[1.75rem] font-bold leading-tight text-primary">Technologies we work with</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {techStack.map((t) => (
              <div key={t.category} className="rounded-[1.25rem] border border-border bg-white p-5">
                <h3 className="text-[1rem] font-bold text-primary">{t.category}</h3>
                <p className="mt-2 text-[13.5px] leading-relaxed text-muted">{t.tools.join(", ")}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <ContactCTA text={`Email ${siteConfig.email}, call ${siteConfig.phone} or message us on WhatsApp.`} />
    </>
  );
}
