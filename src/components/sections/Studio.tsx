
import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { photos } from "@/lib/data";

export function Studio() {
  return (
    <section
      aria-label="Inside CoreSolutionLabz"
      className="section-padding relative overflow-hidden bg-white"
    >
      <Container className="relative flex flex-col gap-12 lg:gap-16">
        <SectionHeading
          eyebrow="Inside CoreSolutionLabz"
          title="The people and craft"
          highlight="behind every project."
          description="Take a look inside our creative and engineering process. From project discovery and collaborative planning to software development, our team works to turn business ideas into reliable digital solutions."
        />

        <div
          className="grid auto-rows-[200px] grid-cols-2 gap-3 sm:auto-rows-[220px] md:auto-rows-[240px] md:grid-cols-4 md:gap-4"
          aria-label="CoreSolutionLabz team and workplace photo gallery"
        >
          {photos.studio.map((shot, index) => (
            <Reveal
              key={shot.src}
              delay={(index % 4) * 0.06}
              className={`group relative h-full overflow-hidden rounded-[1.25rem] md:rounded-[1.5rem] ${
                index === 0
                  ? "col-span-2 row-span-2"
                  : index === 3
                    ? "col-span-2"
                    : index >= 4
                      ? "md:col-span-2"
                      : ""
              } ${shot.className}`}
            >
              <Image
                src={shot.src}
                alt={shot.alt}
                fill
                sizes="(max-width: 768px) 50vw, 25vw"
                className="object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-105"
              />

              <div
                className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                aria-hidden="true"
              />

              <p className="absolute inset-x-4 bottom-4 translate-y-2 text-[13px] font-medium text-white opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                {shot.alt}
              </p>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
