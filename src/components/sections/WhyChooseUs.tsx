import { Container } from "@/components/ui/Container";
import { whyChooseUs } from "@/lib/data";

export function WhyChooseUs() {
  return (
    <section aria-labelledby="why-heading" className="section-padding bg-primary text-white">
      <Container className="grid gap-12 lg:grid-cols-[1fr_1.35fr] lg:gap-16">
        <h2 id="why-heading" className="display text-white lg:sticky lg:top-32 lg:self-start">
          Work directly with the engineers on your project
        </h2>
        <ul>
          {whyChooseUs.map((item) => (
            <li key={item.title} className="border-t border-white/25 py-8 last:pb-0">
              <h3 className="text-[1.45rem] font-semibold leading-tight text-white lg:text-[1.7rem]">{item.title}</h3>
              <p className="max-w-[62ch] pt-3 text-[16.5px] leading-relaxed text-secondary-100">{item.description}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
