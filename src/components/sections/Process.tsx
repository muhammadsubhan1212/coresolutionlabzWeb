import { Container } from "@/components/ui/Container";
import { processSteps } from "@/lib/data";

export function Process() {
  return (
    <section id="process" aria-labelledby="process-heading" className="section-padding bg-white">
      <Container>
        <h2 id="process-heading" className="display max-w-[20ch] pb-12 lg:pb-20">
          Six steps, and you see progress at every one
        </h2>
        <ol className="grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3 lg:gap-y-16">
          {processSteps.map((item) => (
            <li key={item.step}>
              <span aria-hidden="true" className="font-heading text-[3.5rem] font-semibold leading-none tracking-[-0.04em] text-secondary">
                {Number(item.step)}
              </span>
              <h3 className="pt-5 text-[1.35rem] font-semibold leading-tight">{item.title}</h3>
              <p className="max-w-[48ch] pt-2.5 text-[15.5px] leading-relaxed text-muted">{item.description}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
