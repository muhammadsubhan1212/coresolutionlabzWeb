import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { services } from "@/lib/data";

export function Services() {
  return (
    <section id="services" aria-labelledby="services-heading" className="section-padding bg-surface">
      <Container>
        <div className="grid gap-6 pb-12 lg:grid-cols-[1.5fr_1fr] lg:items-end lg:gap-16 lg:pb-16">
          <h2 id="services-heading" className="display">
            One team for the whole build, from first sketch to long-term support
          </h2>
          <p className="max-w-[52ch] text-[17px] leading-relaxed text-muted">
            Most clients start with one project and add services as they grow. Pick the closest fit, or{" "}
            <a href="#contact" className="font-semibold text-secondary underline-offset-4 hover:underline">
              tell us the problem
            </a>{" "}
            and we&apos;ll recommend an approach, free.
          </p>
        </div>

        <ul className="border-t border-primary/20">
          {services.map((service) => (
            <li key={service.slug} className="border-b border-primary/20">
              <Link
                href={`/services/${service.slug}`}
                className="group grid grid-cols-[1fr_auto] items-start gap-x-6 gap-y-2 py-6 lg:grid-cols-[1fr_1.35fr_auto] lg:gap-x-16 lg:py-7"
              >
                <h3 className="text-[1.45rem] font-semibold leading-tight transition-colors duration-200 group-hover:text-secondary lg:text-[1.85rem]">
                  {service.title}
                </h3>
                <p className="col-start-1 max-w-[68ch] text-[15.5px] leading-relaxed text-muted lg:col-start-2 lg:pt-1">
                  {service.description}
                </p>
                <ArrowRight
                  size={26}
                  strokeWidth={1.75}
                  aria-hidden="true"
                  className="col-start-2 row-start-1 mt-0.5 text-primary transition-[transform,color] duration-300 group-hover:translate-x-1.5 group-hover:text-secondary lg:col-start-3 lg:mt-1"
                />
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
