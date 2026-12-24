import { Container } from "@/components/ui/Container";
import { FAQAccordion } from "@/components/sections/FAQAccordion";
import { faqs, siteConfig } from "@/lib/data";

export function FAQ() {
  const wa = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
    "Hi! I have a question about your software development services at CoreSolutionLabz."
  )}`;

  return (
    <section aria-labelledby="faq-heading" className="section-padding bg-white">
      <Container className="grid gap-12 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
        <div className="flex flex-col gap-6 lg:sticky lg:top-32 lg:self-start">
          <h2 id="faq-heading" className="display">
            Questions, answered
          </h2>
          <p className="max-w-[44ch] text-[17px] leading-relaxed text-muted">
            Can&apos;t find yours?{" "}
            <a
              href={wa}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-secondary underline-offset-4 hover:underline"
            >
              Ask us on WhatsApp
            </a>
            .
          </p>
        </div>
        <FAQAccordion items={faqs} />
      </Container>
    </section>
  );
}
