import { Container } from "@/components/ui/Container";
import { techStack } from "@/lib/data";

export function TechStack() {
  return (
    <section aria-labelledby="tech-heading" className="section-padding bg-surface">
      <Container className="grid gap-12 lg:grid-cols-[1fr_1.9fr] lg:gap-16">
        <div className="flex flex-col gap-6 lg:sticky lg:top-32 lg:self-start">
          <h2 id="tech-heading" className="display">
            Proven tools, chosen for your project
          </h2>
          <p className="max-w-[46ch] text-[17px] leading-relaxed text-muted">
            We choose technology for performance, security and how easily any developer can maintain it later.
          </p>
        </div>
        <dl>
          {techStack.map((group) => (
            <div key={group.category} className="border-t border-primary/20 py-7 last:pb-0">
              <dt className="text-[15.5px] font-medium text-muted">{group.category}</dt>
              <dd className="flex flex-wrap gap-x-7 gap-y-1 pt-2 font-heading text-[1.4rem] font-semibold tracking-[-0.02em] text-primary lg:text-[1.85rem]">
                {group.tools.map((tool) => (
                  <span key={tool}>{tool}</span>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
