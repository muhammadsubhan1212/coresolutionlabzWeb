import { Container } from "@/components/ui/Container";
import { testimonials } from "@/lib/data";

export function Testimonials() {
  return (
    <section aria-labelledby="testimonials-heading" className="section-padding bg-secondary-50">
      <Container className="grid gap-12 lg:grid-cols-[1fr_1.9fr] lg:gap-16">
        <h2 id="testimonials-heading" className="display">
          What clients say
        </h2>
        <div className="grid gap-x-12 gap-y-12 md:grid-cols-2">
          {testimonials.map((t) => (
            <figure key={t.name} className="flex flex-col gap-5 border-t border-primary/20 pt-6">
              <blockquote className="flex-1 text-[18px] leading-relaxed text-primary">&ldquo;{t.quote}&rdquo;</blockquote>
              <figcaption className="text-[15px] text-muted">
                <span className="font-semibold text-primary">{t.name}</span>, {t.role}
              </figcaption>
            </figure>
          ))}
        </div>
      </Container>
    </section>
  );
}
