import { Container } from "@/components/ui/Container";
import { WorkStage } from "@/components/sections/WorkStage";
import { khayati, projects, workplexa } from "@/lib/data";

const pick = (slug: string) => projects.filter((p) => p.slug === slug);

const items = [
  ...pick("munchies"),
  khayati,
  ...pick("vwrap"),
  workplexa,
  ...pick("farminity"),
  ...pick("direct-financial-markets"),
];

export function RecentWork() {
  return (
    <section id="recent-work" aria-labelledby="recent-work-heading" className="section-padding overflow-hidden bg-white">
      <Container className="grid gap-6 pb-10 lg:grid-cols-[1.5fr_1fr] lg:items-end lg:gap-16 lg:pb-14">
        <h2 id="recent-work-heading" className="display">
          A look at what we&apos;ve built
        </h2>
        <p className="max-w-[52ch] text-[17px] leading-relaxed text-muted">
          Business software, mobile apps and websites for clients in fintech, food, fashion, hospitality and
          advertising.{" "}
          <a href="#portfolio" className="font-semibold text-secondary underline-offset-4 hover:underline">
            See the full portfolio
          </a>
        </p>
      </Container>
      <div className="mx-auto max-w-[var(--container-max)] md:px-10">
        <WorkStage items={items} />
      </div>
    </section>
  );
}
