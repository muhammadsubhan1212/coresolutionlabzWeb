import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { projects, type Project } from "@/lib/data";

function Shot({ project, sizes }: { project: Project; sizes: string }) {
  return (
    <a href={project.url} target="_blank" rel="noopener noreferrer" className="group block">
      <div className="relative aspect-[16/10] overflow-hidden rounded-xl border border-border bg-surface">
        <Image
          src={`/assets/work/${project.slug}.webp`}
          alt={`${project.name} website, built by CoreSolutionLabz`}
          fill
          sizes={sizes}
          className="object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.025]"
        />
      </div>
      <h3 className="flex items-center gap-1.5 pt-5 text-[1.45rem] font-semibold leading-tight transition-colors duration-200 group-hover:text-secondary">
        {project.name}
        <ArrowUpRight size={22} strokeWidth={1.75} aria-hidden="true" />
      </h3>
      <p className="max-w-[60ch] pt-2 text-[15.5px] leading-relaxed text-muted">{project.description}</p>
      <p className="pt-2 text-[15px] font-medium text-primary">
        {project.type}, {project.stack}
      </p>
    </a>
  );
}

export function Projects() {
  const [lead, ...rest] = projects.slice(5);

  return (
    <section id="portfolio" aria-labelledby="portfolio-heading" className="section-padding bg-white">
      <Container>
        <h2 id="portfolio-heading" className="display max-w-[18ch] pb-12 lg:pb-16">
          Real projects, live on the web today
        </h2>

        <div className="grid gap-x-10 gap-y-14 md:grid-cols-3">
          <div className="md:col-span-3 lg:col-span-2">
            <Shot project={lead} sizes="(max-width: 1024px) 100vw, 900px" />
          </div>

          <div className="md:col-span-3 lg:col-span-1">
            <h3 className="pb-4 text-[1.15rem] font-semibold">More of our work</h3>
            <ul className="border-t border-border">
              {projects.slice(0, 5).map((project) => (
                <li key={project.slug} className="border-b border-border">
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-start justify-between gap-4 py-4"
                  >
                    <span>
                      <span className="block text-[16.5px] font-semibold text-primary transition-colors duration-200 group-hover:text-secondary">
                        {project.name}
                      </span>
                      <span className="block pt-1 text-[14.5px] leading-snug text-muted">{project.description}</span>
                    </span>
                    <ArrowUpRight size={19} aria-hidden="true" className="mt-0.5 shrink-0 text-primary group-hover:text-secondary" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {rest.map((project) => (
            <Shot key={project.slug} project={project} sizes="(max-width: 768px) 100vw, 440px" />
          ))}
        </div>
      </Container>
    </section>
  );
}
