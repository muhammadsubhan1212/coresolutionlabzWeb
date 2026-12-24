import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { siteConfig, stats } from "@/lib/data";

export function About() {
  return (
    <section id="about" aria-labelledby="about-heading" className="section-padding bg-white">
      <Container className="grid gap-12 lg:grid-cols-[1.5fr_1fr] lg:gap-16">
        <div className="flex flex-col gap-8">
          <h2 id="about-heading" className="display">
            Clear architecture, honest timelines, and code that holds up long after launch
          </h2>
          <div className="flex max-w-[65ch] flex-col gap-5 text-[17px] leading-relaxed text-muted">
            <p>
              CoreSolutionLabz is a software engineering company in Karachi, founded by {siteConfig.founders.join(" and ")}.
              We believe businesses deserve technology partners who think like owners, not vendors.
            </p>
            <p>
              Every engagement is led by senior engineers who stay accountable from discovery and planning through
              development, deployment and long-term support, so what we deliver works reliably today and can grow with
              your business.
            </p>
          </div>
          <Link href="/about" className="w-fit text-[16px] font-semibold text-secondary underline-offset-4 hover:underline">
            More about the company
          </Link>
        </div>

        <dl className="self-end border-t border-border">
          {stats.map((s) => (
            <div key={s.label} className="flex items-baseline justify-between gap-6 border-b border-border py-4">
              <dt className="text-[16px] text-muted">{s.label}</dt>
              <dd className="font-heading text-[1.45rem] font-semibold text-primary">{s.value}</dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
