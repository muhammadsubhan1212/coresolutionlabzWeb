import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { WorkStage } from "@/components/sections/WorkStage";
import { projects, siteConfig } from "@/lib/data";

export function Hero() {
  return (
    <section id="home" aria-labelledby="hero-heading" className="overflow-hidden bg-white pb-12 pt-[72px] lg:pb-16">
      <Container className="grid gap-x-16 gap-y-7 pb-10 pt-12 sm:pt-16 lg:grid-cols-[1.5fr_1fr] lg:items-end lg:pb-12">
        <h1
          id="hero-heading"
          className="text-balance text-[clamp(2.5rem,1.2rem+4.6vw,5.25rem)] font-semibold leading-[0.98] tracking-[-0.038em]"
        >
          Custom software, web and mobile development
        </h1>

        <div className="flex flex-col gap-6 lg:pb-2">
          <p className="max-w-[52ch] text-[17px] leading-relaxed text-muted">
            We design, build and support websites, apps and business systems. {siteConfig.marketsSentence}
          </p>
          <div className="flex flex-wrap gap-3">
            <Button href="#contact" size="md">
              Get a free consultation
            </Button>
            <Button href="#portfolio" variant="secondary" size="md">
              View our work
            </Button>
          </div>
        </div>
      </Container>

      <div className="mx-auto max-w-[var(--container-max)] md:px-10">
        <WorkStage items={projects.slice(0, 5)} />
      </div>
    </section>
  );
}
