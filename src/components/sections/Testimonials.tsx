import { Quote } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { MobileSlider } from "@/components/ui/MobileSlider";
import { testimonials } from "@/lib/data";
import { cn } from "@/lib/utils";

export function Testimonials() {
  return (
    <section
      aria-label="Client testimonials and feedback about CoreSolutionLabz"
      className="section-padding relative overflow-hidden bg-surface"
    >
      <Container className="flex flex-col gap-12 lg:gap-16">
        <SectionHeading
          eyebrow="Client Testimonials"
          title="What clients say"
          highlight="about working with us."
          description="Discover feedback from clients and business professionals about their experience working with CoreSolutionLabz, our software development approach, communication, and project delivery."
        />

        <Reveal>
          <MobileSlider
            label="Client testimonials and feedback"
            className="-mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 no-scrollbar md:mx-0 md:grid md:grid-cols-2 md:overflow-visible md:px-0 md:pb-0 lg:gap-5"
          >
            {testimonials.map((t, index) => {
              const dark = index === 0 || index === 3;

              return (
                <div
                  key={t.name}
                  className="w-[86%] shrink-0 snap-start md:w-auto"
                >
                  <figure
                    className={cn(
                      "relative flex h-full flex-col gap-6 overflow-hidden rounded-[1.75rem] p-7 sm:p-9",
                      dark
                        ? "bg-ink text-white"
                        : "border border-border bg-white"
                    )}
                  >
                    {dark ? (
                      <div
                        className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-secondary/30 blur-[80px]"
                        aria-hidden="true"
                      />
                    ) : null}

                    <Quote
                      size={34}
                      className={cn(
                        "relative",
                        dark ? "text-accent-300/60" : "text-secondary/30"
                      )}
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />

                    <blockquote
                      className={cn(
                        "relative flex-1 font-heading text-[1.05rem] font-medium leading-relaxed sm:text-[1.2rem]",
                        dark ? "text-white/90" : "text-primary"
                      )}
                    >
                      &ldquo;{t.quote}&rdquo;
                    </blockquote>

                    <figcaption
                      className={cn(
                        "relative flex items-center gap-3 border-t pt-5",
                        dark ? "border-white/10" : "border-border"
                      )}
                    >
                      <span
                        className={cn(
                          "flex h-11 w-11 items-center justify-center rounded-full font-heading text-sm font-bold",
                          dark
                            ? "bg-gradient-to-br from-secondary to-accent text-white"
                            : "bg-primary text-white"
                        )}
                        aria-hidden="true"
                      >
                        {t.name.replace(/[^A-Z]/g, "").slice(0, 2)}
                      </span>

                      <div>
                        <p
                          className={cn(
                            "text-[14.5px] font-bold",
                            dark ? "text-white" : "text-primary"
                          )}
                        >
                          {t.name}
                        </p>

                        <p
                          className={cn(
                            "text-[13px]",
                            dark ? "text-white/55" : "text-muted"
                          )}
                        >
                          {t.role}
                        </p>
                      </div>
                    </figcaption>
                  </figure>
                </div>
              );
            })}
          </MobileSlider>
        </Reveal>
      </Container>
    </section>
  );
}
