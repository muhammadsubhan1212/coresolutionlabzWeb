
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  Check,
  Cloud,
  Code2,
  Globe,
  Lightbulb,
  PenTool,
  Search,
  ShoppingCart,
  ShieldCheck,
  Smartphone,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { MobileSlider } from "@/components/ui/MobileSlider";
import { services } from "@/lib/data";
import { cn } from "@/lib/utils";

const icons: Record<string, LucideIcon> = {
  "web-development": Globe,
  "ecommerce-development": ShoppingCart,
  "ui-ux-design": PenTool,
  "seo-digital-marketing": Search,
  "custom-software-development": Code2,
  "mobile-app-development": Smartphone,
  "cloud-solutions": Cloud,
  "business-automation": Workflow,
  cybersecurity: ShieldCheck,
  "it-consulting": Lightbulb,
};

/**
 * Bento layout (lg, 4 cols):
 *   [ 0 0 ][ 1 ][ 2 ]
 *   [ 0 0 ][ 3 ][ 4 ]
 *   [ 5 5 ][ 6 6 ]
 *   [ 7 ][ 8 ][ 9 9 ]
 */
const layout = [
  "md:col-span-2 lg:col-span-2 lg:row-span-2",
  "",
  "",
  "",
  "",
  "lg:col-span-2",
  "lg:col-span-2",
  "",
  "",
  "lg:col-span-2",
];
const wideIndexes = new Set([5, 6, 9]);

export function Services() {
  return (
    <section
      id="services"
      aria-label="Software development and technology services"
      className="section-padding relative bg-white"
    >
      <Container className="flex flex-col gap-12 lg:gap-16">
        <SectionHeading
          split
          eyebrow="Our Software Development Services"
          title="Technology solutions built"
          highlight="around your business."
          description="Explore our software development services, including website development, custom software, mobile applications, cloud solutions, cybersecurity, and business automation. We help businesses turn complex requirements into reliable digital products."
        />

        <Reveal>
          <MobileSlider
            label="Software development services"
            className="-mx-5 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 pb-2 no-scrollbar md:mx-0 md:grid md:grid-cols-2 md:gap-4 md:overflow-visible md:px-0 md:pb-0 lg:grid-cols-4 lg:gap-5"
          >
            {services.map((service, index) => {
              const Icon = icons[service.slug] ?? Code2;
              const featured = index === 0;
              const wide = wideIndexes.has(index);

              return (
                <div
                  key={service.slug}
                  className={cn(
                    "h-auto w-[86%] shrink-0 snap-start md:h-full md:w-auto",
                    layout[index]
                  )}
                >
                  {featured ? (
                    <article className="group relative flex h-full min-h-[440px] flex-col justify-end overflow-hidden rounded-[1.75rem] bg-ink p-7 text-white sm:p-9">
                      <Image
                        src={service.image}
                        alt={`${service.title} by CoreSolutionLabz`}
                        fill
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        className="object-cover opacity-70 transition-transform duration-[1.2s] ease-out group-hover:scale-105"
                      />

                      <div
                        className="absolute inset-0 bg-gradient-to-t from-ink via-ink/70 to-ink/10"
                        aria-hidden="true"
                      />

                      <div className="relative flex flex-col gap-4">
                        <div className="flex items-center gap-3">
                          <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-secondary text-white">
                            <Icon size={22} strokeWidth={2} />
                          </span>

                          <span className="rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[11.5px] font-semibold uppercase tracking-wider text-white/80 backdrop-blur">
                            Most requested
                          </span>
                        </div>

                        <h3 className="text-[1.75rem] font-bold leading-tight text-white sm:text-[2.1rem]">
                          <Link href={`/services/${service.slug}`} className="after:absolute after:inset-0 hover:underline">
                            {service.title}
                          </Link>
                        </h3>

                        <p className="max-w-md text-[15px] leading-relaxed text-white/70">
                          {service.description}
                        </p>

                        <ul className="flex flex-wrap gap-2 pt-1">
                          {service.points.map((point) => (
                            <li
                              key={point}
                              className="rounded-full border border-white/15 bg-white/[0.07] px-3 py-1.5 text-[12.5px] font-medium text-white/85 backdrop-blur"
                            >
                              {point}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </article>
                  ) : (
                    <article
                      className={cn(
                        "group relative flex h-full flex-col gap-5 overflow-hidden rounded-[1.75rem] border border-border bg-surface p-7 transition-all duration-500 ease-out hover:-translate-y-1 hover:border-secondary/25 hover:bg-white hover:shadow-[0_30px_60px_-30px_rgba(11,21,48,0.25)]",
                        wide &&
                          "lg:flex-row lg:items-stretch lg:gap-7 lg:p-6"
                      )}
                    >
                      {wide ? (
                        <div className="relative hidden aspect-square w-[42%] shrink-0 overflow-hidden rounded-2xl lg:block">
                          <Image
                            src={service.image}
                            alt={`${service.title} project work`}
                            fill
                            sizes="20vw"
                            className="object-cover transition-transform duration-700 group-hover:scale-105"
                          />
                        </div>
                      ) : null}

                      <div className="flex flex-1 flex-col gap-4">
                        <div className="flex items-start justify-between">
                          <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-secondary shadow-soft transition-colors duration-300 group-hover:bg-secondary group-hover:text-white">
                            <Icon size={21} strokeWidth={2} />
                          </span>

                          <span className="font-heading text-[13px] font-bold text-primary/25">
                            {String(index + 1).padStart(2, "0")}
                          </span>
                        </div>

                        <h3 className="text-[1.2rem] font-bold leading-snug text-primary">
                          <Link href={`/services/${service.slug}`} className="after:absolute after:inset-0 hover:text-secondary">
                            {service.title}
                          </Link>
                        </h3>

                        <p className="flex-1 text-[14.5px] leading-relaxed text-muted">
                          {service.description}
                        </p>

                        <ul className="flex flex-col gap-2 border-t border-border pt-4">
                          {service.points.map((point) => (
                            <li
                              key={point}
                              className="flex items-start gap-2 text-[13.5px] font-medium text-primary/80"
                            >
                              <Check
                                size={15}
                                className="mt-0.5 shrink-0 text-accent"
                                strokeWidth={2.75}
                                aria-hidden="true"
                              />
                              {point}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </article>
                  )}
                </div>
              );
            })}
          </MobileSlider>
        </Reveal>

        <Reveal className="flex flex-col items-start justify-between gap-5 rounded-[1.75rem] border border-dashed border-primary/15 p-6 sm:flex-row sm:items-center sm:p-8">
          <div>
            <p className="font-heading text-lg font-bold text-primary sm:text-xl">
              Not sure which service fits?
            </p>

            <p className="text-[14.5px] text-muted">
              Tell us the problem — we&apos;ll recommend the right approach, free.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-5">
          <Link href="/services" className="text-[15px] font-semibold text-primary underline-offset-4 hover:underline">
            See all 10 services
          </Link>
          <a
            href="#contact"
            className="group inline-flex items-center gap-2 text-[15px] font-semibold text-secondary"
          >
            Talk to an engineer

            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-secondary text-white transition-transform duration-300 group-hover:rotate-45">
              <ArrowUpRight size={17} aria-hidden="true" />
            </span>
          </a>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
