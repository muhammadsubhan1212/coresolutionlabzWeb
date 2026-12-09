import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { MobileSlider } from "@/components/ui/MobileSlider";
import { projects } from "@/lib/data";

export function Projects() {
  const [featured, ...rest] = projects;

  return (
    <section
      id="portfolio"
      aria-label="Software development portfolio and project case studies"
      className="section-padding bg-surface"
    >
      <Container className="flex flex-col gap-12 lg:gap-16">
        <SectionHeading
          split
          eyebrow="Our Portfolio"
          title="Software development projects"
          highlight="and selected work."
          description="Explore selected projects and technology solutions across different industries. Discover how we approach software engineering challenges, develop digital products, and build solutions around real business requirements."
        />

        {/* Featured project */}
        {featured && (
          <Reveal>
            <article
              className="group grid grid-cols-1 overflow-hidden rounded-[1.75rem] bg-ink text-white"
              aria-label={`Featured project: ${featured.title}`}
            >
              <div className="relative aspect-[16/11] overflow-hidden lg:aspect-auto lg:min-h-[440px] lg:grid lg:grid-cols-[1.2fr_1fr]">
                <div className="relative min-h-[280px] overflow-hidden lg:min-h-[440px]">
                  <Image
                    src={featured.image}
                    alt={`${featured.title} ${featured.category} project showcase`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 55vw"
                    className="object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-105"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-r from-transparent to-ink/40"
                    aria-hidden="true"
                  />
                </div>

                <div className="relative flex flex-col justify-center gap-5 p-7 sm:p-10 lg:p-12">
                  <div
                    className="absolute right-0 top-0 h-56 w-56 rounded-full bg-secondary/30 blur-[90px]"
                    aria-hidden="true"
                  />

                  <span className="relative w-fit rounded-full bg-white/10 px-3 py-1 text-[12px] font-semibold text-accent-300">
                    {featured.category}
                  </span>

                  <h3 className="relative text-[1.75rem] font-bold leading-tight text-white sm:text-[2.2rem]">
                    {featured.title}
                  </h3>

                  <p className="relative text-[15.5px] leading-relaxed text-white/65">
                    {featured.description}
                  </p>

                  <ul className="relative flex flex-wrap gap-2" aria-label="Project technologies and features">
                    {featured.tags.map((tag) => (
                      <li
                        key={tag}
                        className="rounded-full border border-white/15 px-3 py-1 text-[12.5px] font-medium text-white/80"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>

                  <a
                    href="#contact"
                    className="relative mt-2 inline-flex w-fit items-center gap-2 text-[15px] font-semibold text-white"
                    aria-label={`Discuss a project similar to ${featured.title}`}
                  >
                    Build something similar

                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-secondary transition-transform duration-300 group-hover:rotate-45">
                      <ArrowUpRight size={17} aria-hidden="true" />
                    </span>
                  </a>
                </div>
              </div>
            </article>
          </Reveal>
        )}

        {/* Additional projects */}
        {rest.length > 0 && (
          <Reveal>
            <MobileSlider
              label="Additional software development projects"
              className="-mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 no-scrollbar md:mx-0 md:grid md:grid-cols-2 md:overflow-visible md:px-0 md:pb-0 lg:grid-cols-6 lg:gap-5"
            >
              {rest.map((project, index) => (
                <div
                  key={project.title}
                  className={`w-[85%] shrink-0 snap-start md:w-auto ${
                    index < 2 ? "lg:col-span-3" : "lg:col-span-2"
                  } ${index === 4 ? "md:col-span-2 lg:col-span-2" : ""}`}
                >
                  <article className="group relative flex h-full min-h-[420px] flex-col justify-end overflow-hidden rounded-[1.75rem] bg-ink">
                    <Image
                      src={project.image}
                      alt={`${project.title} ${project.category} project showcase`}
                      fill
                      sizes="(max-width: 768px) 85vw, (max-width: 1024px) 50vw, 33vw"
                      className={`object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-110 ${
                        project.title.includes("Banking")
                          ? "object-[center_65%]"
                          : "object-center"
                      }`}
                    />

                    <div
                      className="absolute inset-0 bg-gradient-to-t from-ink via-ink/55 to-ink/0 transition-opacity duration-500"
                      aria-hidden="true"
                    />

                    <span
                      className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur transition-all duration-300 group-hover:rotate-45 group-hover:bg-white group-hover:text-primary"
                      aria-hidden="true"
                    >
                      <ArrowUpRight size={18} />
                    </span>

                    <div className="relative flex flex-col gap-3 p-6">
                      <span className="w-fit rounded-full bg-white/12 px-3 py-1 text-[11.5px] font-semibold text-accent-300 backdrop-blur">
                        {project.category}
                      </span>

                      <h3 className="text-[1.3rem] font-bold leading-snug text-white">
                        {project.title}
                      </h3>

                      <p className="text-[14px] leading-relaxed text-white/65">
                        {project.description}
                      </p>

                      <ul
                        className="flex flex-wrap gap-1.5 pt-1"
                        aria-label={`${project.title} technologies and features`}
                      >
                        {project.tags.map((tag) => (
                          <li
                            key={tag}
                            className="rounded-full border border-white/15 px-2.5 py-0.5 text-[11.5px] text-white/75"
                          >
                            {tag}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </article>
                </div>
              ))}
            </MobileSlider>
          </Reveal>
        )}
      </Container>
    </section>
  );
}
