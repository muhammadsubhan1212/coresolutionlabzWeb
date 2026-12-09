
import Image from "next/image";
import { ArrowRight, Quote } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Eyebrow } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { photos, siteConfig } from "@/lib/data";

const highlights = [
  { value: "100+", label: "Projects delivered" },
  { value: "8+", label: "Industries served" },
  { value: "100%", label: "Senior-led delivery" },
];

const values = ["Think like owners", "Honest timelines", "Code that lasts"];

export function About() {
  return (
    <section
      id="about"
      aria-label="About CoreSolutionLabz software development company"
      className="section-padding relative overflow-hidden bg-surface"
    >
      <div
        className="bg-grid-light mask-fade pointer-events-none absolute inset-0"
        aria-hidden="true"
      />

      <Container className="relative grid grid-cols-1 items-center gap-14 lg:grid-cols-[1fr_1.05fr] lg:gap-20">
        <Reveal direction="right" className="relative">
          <div className="relative pb-10 pr-6 sm:pb-14 sm:pr-14">
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[1.75rem] shadow-lift">
              <Image
                src={photos.about}
                alt="CoreSolutionLabz team working on software development and technology solutions"
                fill
                sizes="(max-width: 1024px) 90vw, 42vw"
                className="object-cover object-center"
              />
            </div>

            <div className="absolute bottom-0 right-0 w-[48%] overflow-hidden rounded-2xl border-[6px] border-surface shadow-lift">
              <div className="relative aspect-[4/3.4] w-full">
                <Image
                  src={photos.aboutAccent}
                  alt="Collaborative software project planning and engineering"
                  fill
                  sizes="(max-width: 1024px) 45vw, 20vw"
                  className="object-cover object-[center_20%]"
                />
              </div>
            </div>

            <div className="absolute left-4 right-4 top-4 flex items-center gap-3 rounded-2xl bg-white/95 p-3 pr-4 shadow-soft backdrop-blur sm:left-6 sm:right-auto sm:top-6">
              <span className="flex -space-x-2.5">
                {siteConfig.founders.map((name, i) => (
                  <span
                    key={name}
                    className={`flex h-11 w-11 items-center justify-center rounded-xl border-2 border-white font-heading text-[14px] font-extrabold text-white ${
                      i === 0 ? "bg-primary" : "bg-secondary"
                    }`}
                  >
                    {name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </span>
                ))}
              </span>

              <span className="flex flex-col">
                <span className="text-balance text-[13.5px] font-bold leading-tight text-primary">
                  {siteConfig.founders.join(" & ")}
                </span>

                <span className="text-[12px] text-muted">
                  {siteConfig.foundersTitle}, {siteConfig.name}
                </span>
              </span>
            </div>
          </div>
        </Reveal>

        <div className="flex flex-col gap-7">
          <Reveal>
            <Eyebrow>About CoreSolutionLabz</Eyebrow>
          </Reveal>

          <Reveal delay={0.05}>
            <h2 className="text-balance text-[2rem] font-bold leading-[1.1] text-primary sm:text-[2.6rem] lg:text-[3rem]">
              Your technology partner for{" "}
              <span className="text-gradient-dark">
                software development and digital innovation.
              </span>
            </h2>
          </Reveal>

          <Reveal
            delay={0.1}
            className="flex flex-col gap-4 text-[15.5px] leading-relaxed text-muted sm:text-[16.5px]"
          >
            <p>
              CoreSolutionLabz is a software engineering company helping
              businesses build, launch, and scale digital products. We provide
              website development, custom software development, mobile app
              development, cloud solutions, business automation, and
              cybersecurity services.
            </p>

            <p>
              We believe businesses deserve technology partners who think like
              owners, not vendors. Our approach combines practical engineering,
              thoughtful architecture, and a focus on building reliable
              solutions around real business requirements.
            </p>

            <p>
              Every engagement is led by senior engineers who stay accountable
              from discovery and planning through development, deployment, and
              long-term support. Our goal is to deliver technology that works
              reliably today and can grow with your business tomorrow.
            </p>
          </Reveal>

          <Reveal delay={0.12}>
            <figure className="relative rounded-2xl border-l-4 border-secondary bg-white p-5 shadow-soft sm:p-6">
              <Quote
                size={22}
                className="absolute right-5 top-5 text-secondary/15"
                aria-hidden="true"
              />

              <blockquote className="pr-6 font-heading text-[16px] font-semibold leading-snug text-primary sm:text-[17.5px]">
                Clear architecture, honest timelines, and code that holds up
                long after launch.
              </blockquote>

              <figcaption className="mt-2 text-[13px] text-muted">
                Our promise on every engagement
              </figcaption>
            </figure>
          </Reveal>

          <Reveal delay={0.15} className="grid grid-cols-3 gap-3">
            {highlights.map((item) => (
              <div
                key={item.label}
                className="flex flex-col gap-1 rounded-2xl bg-white p-4 shadow-soft sm:p-5"
              >
                <span className="font-heading text-[1.6rem] font-extrabold leading-none text-primary sm:text-[2rem]">
                  {item.value}
                </span>

                <span className="text-[12px] leading-snug text-muted sm:text-[13px]">
                  {item.label}
                </span>
              </div>
            ))}
          </Reveal>

          <Reveal delay={0.2} className="flex flex-wrap items-center gap-x-6 gap-y-4">
            <Button href="#contact" size="md">
              Work with us
              <ArrowRight
                size={17}
                className="transition-transform duration-300 group-hover/btn:translate-x-1"
                aria-hidden="true"
              />
            </Button>

            <ul className="flex flex-wrap gap-x-4 gap-y-1 text-[13px] font-medium text-primary/60">
              {values.map((v) => (
                <li key={v} className="flex items-center gap-1.5">
                  <span
                    className="h-1 w-1 rounded-full bg-accent"
                    aria-hidden="true"
                  />
                  {v}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
