
import { MessageCircle } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { FAQAccordion } from "@/components/sections/FAQAccordion";
import { faqs, siteConfig } from "@/lib/data";

export function FAQ() {
  const wa = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
    "Hi! I have a question about your software development services at CoreSolutionLabz."
  )}`;

  return (
    <section
      aria-label="Frequently asked questions about CoreSolutionLabz"
      className="section-padding bg-white"
    >
      <Container className="grid grid-cols-1 gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div className="flex flex-col gap-6 lg:sticky lg:top-32 lg:self-start">
          <Reveal>
            <Eyebrow>Frequently Asked Questions</Eyebrow>
          </Reveal>

          <Reveal delay={0.05}>
            <h2 className="text-balance text-[2rem] font-bold leading-[1.1] text-primary sm:text-[2.6rem] lg:text-[3rem]">
              Answers to your{" "}
              <span className="text-gradient-dark">
                software development questions.
              </span>
            </h2>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="max-w-md text-[15.5px] leading-relaxed text-muted sm:text-[16.5px]">
              Find answers to common questions about our software development
              services, project planning, collaboration, and delivery process.
              If you need more information, our team is ready to help.
            </p>
          </Reveal>

          <Reveal
            delay={0.15}
            className="hidden rounded-[1.5rem] bg-surface p-6 lg:block"
          >
            <div className="flex items-start gap-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#25D366]/15 text-[#128C7E]">
                <MessageCircle size={22} aria-hidden="true" />
              </span>

              <div className="flex flex-col gap-3">
                <div>
                  <p className="font-heading text-[1.05rem] font-bold text-primary">
                    Still have questions?
                  </p>

                  <p className="text-[14px] text-muted">
                    Contact our team on WhatsApp to discuss your project or
                    ask about our services.
                  </p>
                </div>

                <Button
                  href={wa}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="secondary"
                  size="sm"
                  className="w-fit"
                >
                  Message us
                </Button>
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal>
          <FAQAccordion items={faqs} />
        </Reveal>
      </Container>
    </section>
  );
}
