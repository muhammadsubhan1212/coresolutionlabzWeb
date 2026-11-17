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

const icons: LucideIcon[] = [Landmark, HeartPulse, ShoppingBag, Truck, Building2, GraduationCap, Factory, Scale];

export function Industries() {
  return (
    <section className="section-padding bg-white">
      <Container className="flex flex-col gap-12 lg:gap-16">
        <SectionHeading
          eyebrow="Industries"
          title="Domain experience across"
          highlight="critical sectors."
          description="We bring context, not just code — engineering with a real understanding of the regulatory, operational, and technical realities of your industry."
        />

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4 lg:gap-4">
          {industries.map((industry, index) => {
            const Icon = icons[index];
            return (
              <Reveal key={industry.name} delay={(index % 4) * 0.06}>
                <div className="group relative flex h-full items-start gap-4 overflow-hidden rounded-[1.5rem] border border-border bg-white p-5 transition-all duration-500 hover:-translate-y-1 hover:border-transparent hover:bg-ink hover:shadow-lift sm:flex-col sm:gap-5 sm:p-6">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-accent-50 text-accent transition-colors duration-500 group-hover:bg-white/10 group-hover:text-accent-300">
                    <Icon size={21} strokeWidth={2} />
                  </span>
                  <div className="flex flex-col gap-1.5">
                    <h3 className="text-[1.02rem] font-bold text-primary transition-colors duration-500 group-hover:text-white">
                      {industry.name}
                    </h3>
                    <p className="text-[13.5px] leading-relaxed text-muted transition-colors duration-500 group-hover:text-white/60">
                      {industry.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
