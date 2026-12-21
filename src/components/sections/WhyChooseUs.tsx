import Image from "next/image";
import {
  Users,
  TrendingUp,
  ShieldCheck,
  MessagesSquare,
  type LucideIcon,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { photos, whyChooseUs } from "@/lib/data";

const icons: LucideIcon[] = [
  Users,
  TrendingUp,
  ShieldCheck,
  MessagesSquare,
];

export function WhyChooseUs() {
  return (
    <section
      aria-label="Why choose CoreSolutionLabz for software development"
      className="section-padding relative isolate overflow-hidden bg-ink text-white"
    >
      <div
        className="pointer-events-none absolute inset-0 -z-10"
        aria-hidden="true"
      >
        <div className="bg-grid mask-fade absolute inset-0 opacity-70" />
        <div className="absolute -left-40 top-0 h-[480px] w-[480px] rounded-full bg-secondary/25 blur-[130px]" />
        <div className="absolute -right-32 bottom-0 h-[420px] w-[420px] rounded-full bg-accent/20 blur-[130px]" />
      </div>

      <Container className="flex flex-col gap-12 lg:gap-16">
        <SectionHeading
          split
          tone="dark"
          eyebrow="Why Choose CoreSolutionLabz"
          title="A reliable technology partner"
          highlight="that works with you."
          description="Choosing the right software development partner matters. We combine experienced engineering, transparent communication, practical problem-solving, and a commitment to building reliable digital solutions around your business goals."
        />

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1fr_1.15fr] lg:gap-5">
          <Reveal
            direction="right"
            className="relative min-h-[340px] overflow-hidden rounded-[1.75rem] lg:min-h-0"
          >
            <Image
              src={photos.whyChooseUs}
              alt="CoreSolutionLabz team collaborating on software development projects"
              fill
              sizes="(max-width: 1024px) 100vw, 45vw"
              className="object-cover object-[center_15%]"
            />

            <div
              className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent"
              aria-hidden="true"
            />

            <div className="absolute inset-x-0 bottom-0 flex flex-col gap-3 p-6 sm:p-8">
              <span className="w-fit rounded-full bg-accent px-3 py-1 text-[11.5px] font-bold uppercase tracking-wider text-ink">
                Direct collaboration
              </span>

              <p className="max-w-sm font-heading text-[1.35rem] font-bold leading-snug text-white sm:text-[1.6rem]">
                Work directly with the engineers building your digital products.
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:gap-5">
            {whyChooseUs.map((item, index) => {
              const Icon = icons[index] ?? Users;

              return (
                <Reveal
                  key={item.title}
                  delay={index * 0.07}
                  className="group flex flex-col gap-4 rounded-[1.5rem] border border-white/10 bg-white/[0.04] p-6 transition-colors duration-500 hover:border-white/20 hover:bg-white/[0.07] sm:p-7"
                >
                  <div className="flex items-center justify-between">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-secondary to-accent text-white shadow-[0_10px_30px_-10px_rgba(37,99,235,0.8)]">
                      <Icon size={21} strokeWidth={2} aria-hidden="true" />
                    </span>

                    <span className="font-heading text-[13px] font-bold text-white/25">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <h3 className="text-[1.1rem] font-bold leading-snug text-white">
                    {item.title}
                  </h3>

                  <p className="text-[14.5px] leading-relaxed text-white/60">
                    {item.description}
                  </p>
                </Reveal>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
