import { Container } from "@/components/ui/Container";
import { industries } from "@/lib/data";

export function Industries() {
  return (
    <section aria-labelledby="industries-heading" className="section-padding bg-surface">
      <Container>
        <h2 id="industries-heading" className="display max-w-[18ch] pb-10 lg:pb-14">
          Industries we build for
        </h2>
        <dl className="grid gap-x-16 md:grid-cols-2">
          {industries.map((industry) => (
            <div key={industry.name} className="grid gap-x-8 gap-y-1.5 border-t border-primary/20 py-6 xl:grid-cols-[1fr_1.4fr]">
              <dt className="font-heading text-[1.2rem] font-semibold leading-snug tracking-[-0.02em] text-primary">
                {industry.name}
              </dt>
              <dd className="text-[15.5px] leading-relaxed text-muted">{industry.description}</dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
