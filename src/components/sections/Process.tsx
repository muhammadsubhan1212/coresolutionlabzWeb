import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { processSteps } from "@/lib/data";

export function Process() {
  return (
    <section id="process" className="section-padding bg-white">
      <Container className="grid grid-cols-1 gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
        {/* Sticky intro */}
        <div className="lg:sticky lg:top-32 lg:self-start">
          <div className="flex flex-col gap-6">
            <Reveal>
              <Eyebrow>How we work</Eyebrow>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="text-balance text-[2rem] font-bold leading-[1.1] text-primary sm:text-[2.6rem] lg:text-[3rem]">
                A disciplined process, <span className="text-gradient-dark">first call to long-term support.</span>
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="max-w-md text-[15.5px] leading-relaxed text-muted sm:text-[16.5px]">
                No black boxes. Every engagement follows the same proven structure, adapted to the
                scale and complexity of your project.
              </p>
            </Reveal>
            <Reveal delay={0.15} className="relative mt-2 hidden aspect-[16/11] overflow-hidden rounded-[1.5rem] lg:block">
              <Image
                src={processSteps[0].image}
                alt="Team planning a software project"
                fill
                sizes="35vw"
                className="object-cover"
              />
            </Reveal>
            <Reveal delay={0.2}>
              <Button href="#contact" variant="secondary">
                Start with a discovery call
                <ArrowRight size={17} className="transition-transform duration-300 group-hover/btn:translate-x-1" />
              </Button>
            </Reveal>
          </div>
        </div>

        {/* Timeline */}
        <ol className="relative flex flex-col">
          <span
            className="absolute bottom-10 left-[23px] top-10 w-px bg-gradient-to-b from-secondary via-accent to-secondary/10 sm:left-[27px]"
            aria-hidden="true"
          />
          {processSteps.map((item, index) => (
            <Reveal as="li" key={item.step} delay={index * 0.04} className="group relative flex gap-5 pb-5 sm:gap-7">
              <>
                <span className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-4 border-white bg-primary font-heading text-[13px] font-bold text-white shadow-soft transition-colors duration-300 group-hover:bg-secondary sm:h-14 sm:w-14 sm:text-sm">
                  {item.step}
                </span>
                <div className="flex flex-1 flex-col gap-4 rounded-[1.5rem] border border-border bg-surface p-5 transition-all duration-500 group-hover:-translate-y-0.5 group-hover:border-secondary/20 group-hover:bg-white group-hover:shadow-soft sm:flex-row sm:items-center sm:p-6">
                  <div className="flex flex-1 flex-col gap-2">
                    <h3 className="text-[1.15rem] font-bold text-primary sm:text-[1.25rem]">{item.title}</h3>
                    <p className="text-[14.5px] leading-relaxed text-muted">{item.description}</p>
                  </div>
                  <div className="relative hidden h-24 w-32 shrink-0 overflow-hidden rounded-xl sm:block">
                    <Image
                      src={item.image}
                      alt=""
                      fill
                      sizes="128px"
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                  </div>
                </div>
              </>
            </Reveal>
          ))}
        </ol>
      </Container>
    </section>
  );
}
