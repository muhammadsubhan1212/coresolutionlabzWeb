import {
  Landmark,
  HeartPulse,
  ShoppingBag,
  Truck,
  Building2,
  GraduationCap,
  Factory,
  Scale,
  type LucideIcon,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { industries } from "@/lib/data";

const icons: LucideIcon[] = [
  Landmark,
  HeartPulse,
  ShoppingBag,
  Truck,
  Building2,
  GraduationCap,
  Factory,
  Scale,
];

export function Industries() {
  return (
    <section
      aria-label="Industries served by CoreSolutionLabz"
      className="section-padding bg-white"
    >
      <Container className="flex flex-col gap-12 lg:gap-16">
        <SectionHeading
          eyebrow="Industries We Serve"
          title="Technology solutions for"
          highlight="different industries."
          description="We develop software and digital solutions with an understanding of the different operational, technical, and business requirements across industries. Our approach focuses on building practical technology that supports each organization's specific needs."
        />

        <div
          className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4 lg:gap-4"
          aria-label="Industries and business sectors"
        >
          {industries.map((industry, index) => {
            const Icon = icons[index] ?? Building2;

            return (
              <Reveal key={industry.name} delay={(index % 4) * 0.06}>
                <article className="group relative flex h-full items-start gap-4 overflow-hidden rounded-[1.5rem] border border-border bg-white p-5 transition-all duration-500 hover:-translate-y-1 hover:border-transparent hover:bg-ink hover:shadow-lift sm:flex-col sm:gap-5 sm:p-6">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-accent-50 text-accent transition-colors duration-500 group-hover:bg-white/10 group-hover:text-accent-300">
                    <Icon
                      size={21}
                      strokeWidth={2}
                      aria-hidden="true"
                    />
                  </span>

                  <div className="flex flex-col gap-1.5">
                    <h3 className="text-[1.02rem] font-bold text-primary transition-colors duration-500 group-hover:text-white">
                      {industry.name}
                    </h3>

                    <p className="text-[13.5px] leading-relaxed text-muted transition-colors duration-500 group-hover:text-white/60">
                      {industry.description}
                    </p>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
