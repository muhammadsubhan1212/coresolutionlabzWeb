
import {
  Cloud,
  Database,
  Layout,
  Server,
  Smartphone,
  type LucideIcon,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { techStack } from "@/lib/data";

const icons: LucideIcon[] = [
  Layout,
  Server,
  Smartphone,
  Cloud,
  Database,
];

export function TechStack() {
  return (
    <section
      aria-label="Technologies and development expertise at CoreSolutionLabz"
      className="section-padding relative overflow-hidden bg-surface"
    >
      <Container className="flex flex-col gap-12 lg:gap-16">
        <SectionHeading
          split
          eyebrow="Our Technology Stack"
          title="The right technologies"
          highlight="for reliable digital products."
          description="We select software development technologies based on project requirements, performance, security, scalability, and long-term maintainability. Our approach combines proven platforms and modern frameworks to build dependable business solutions."
        />

        <div
          className="grid grid-cols-1 gap-px overflow-hidden rounded-[1.75rem] border border-border bg-border sm:grid-cols-2 lg:grid-cols-5"
          aria-label="Technology expertise and development capabilities"
        >
          {techStack.map((group, index) => {
            const Icon = icons[index] ?? Layout;

            return (
              <Reveal
                key={group.category}
                delay={index * 0.06}
                className="group relative flex flex-col gap-4 bg-white p-7 transition-colors duration-300 hover:bg-surface sm:last:col-span-2 lg:last:col-span-1"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-secondary-50 text-secondary transition-all duration-300 group-hover:scale-110 group-hover:bg-secondary group-hover:text-white">
                  <Icon
                    size={21}
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                </span>

                <h3 className="text-[1.05rem] font-bold text-primary">
                  {group.category}
                </h3>

                <p className="text-[14px] leading-relaxed text-muted">
                  {group.description}
                </p>

                <ul className="mt-auto flex flex-wrap gap-1.5 pt-1" aria-label={`${group.category} technologies`}>
                  {group.tools.map((tool) => (
                    <li key={tool} className="rounded-full border border-border bg-surface px-2.5 py-1 text-[12px] font-medium text-primary/80">
                      {tool}
                    </li>
                  ))}
                </ul>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
