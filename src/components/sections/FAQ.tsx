import { MessageCircle } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { FAQAccordion } from "@/components/sections/FAQAccordion";
import { faqs, siteConfig } from "@/lib/data";

export function FAQ() {
  const wa = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
    "Hi! I have a question about working with CoreSolutionLabz."
  )}`;

  return (
    <section className="section-padding bg-white">
      <Container className="grid grid-cols-1 gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div className="flex flex-col gap-6 lg:sticky lg:top-32 lg:self-start">
          <Reveal>
            <Eyebrow>FAQ</Eyebrow>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="text-balance text-[2rem] font-bold leading-[1.1] text-primary sm:text-[2.6rem] lg:text-[3rem]">
              Answers <span className="text-gradient-dark">before you ask.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="max-w-md text-[15.5px] leading-relaxed text-muted sm:text-[16.5px]">
              Common questions from teams evaluating a technology partner. Don&apos;t see yours? Reach
              out directly.
            </p>
          </Reveal>
          <Reveal delay={0.15} className="hidden rounded-[1.5rem] bg-surface p-6 lg:block">
            <div className="flex items-start gap-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#25D366]/15 text-[#128C7E]">
                <MessageCircle size={22} />
              </span>
              <div className="flex flex-col gap-3">
                <div>
                  <p className="font-heading text-[1.05rem] font-bold text-primary">Still have questions?</p>
                  <p className="text-[14px] text-muted">Chat with our team on WhatsApp — we reply fast.</p>
                </div>
                <Button href={wa} target="_blank" rel="noopener noreferrer" variant="secondary" size="sm" className="w-fit">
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
