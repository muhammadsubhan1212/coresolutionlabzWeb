import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Phone } from "@/components/ui/Phone";
import { concepts, khayati, projects, workplexa } from "@/lib/data";

const pictured = ["united-markets", "seo-wire", "qfinishes", "alpha-vision", "john-lubinski"];

function Screen({ src, alt, sizes, ratio = "aspect-[16/10]" }: { src: string; alt: string; sizes: string; ratio?: string }) {
  return (
    <div className={`relative overflow-hidden rounded-xl bg-white ${ratio}`}>
      <Image src={`/assets/work/${src}.webp`} alt={alt} fill sizes={sizes} className="object-cover object-left-top" />
    </div>
  );
}

function Facts({ rows, line, label }: { rows: [string, string][]; line: string; label: string }) {
  return (
    <dl>
      {rows.map(([term, detail]) => (
        <div key={term} className={`border-t py-3.5 ${line}`}>
          <dt className="text-[16px] font-semibold">{term}</dt>
          <dd className={`pt-0.5 text-[15px] leading-relaxed ${label}`}>{detail}</dd>
        </div>
      ))}
    </dl>
  );
}

export function Projects() {
  const grid = projects.filter((p) => pictured.includes(p.slug));
  const alsoLive = projects.filter((p) => !pictured.includes(p.slug));

  return (
    <section id="portfolio" aria-labelledby="portfolio-heading" className="section-padding bg-white">
      <Container>
        <h2 id="portfolio-heading" className="display max-w-[20ch] pb-12 lg:pb-16">
          Apps, business software and websites we&apos;ve built
        </h2>

        <article id="work-khayati" className="scroll-mt-24 overflow-hidden rounded-2xl bg-[#00453f] text-white">
          <div className="grid gap-x-14 lg:grid-cols-[1fr_1.25fr]">
            <div className="flex flex-col gap-6 p-6 pt-10 sm:p-10 lg:py-16 lg:pl-14 lg:pr-0">
              <h3 className="text-[clamp(2rem,1.4rem+1.9vw,3.1rem)] font-semibold leading-none text-white">{khayati.name}</h3>
              <p className="max-w-[52ch] text-[17px] leading-relaxed text-[#d5ebe7]">{khayati.description}</p>
              <Facts
                line="border-white/25"
                label="text-[#d5ebe7]"
                rows={[
                  ["Mobile app", "Customers, tailors and shops, built in Flutter"],
                  ["Website and admin panel", "Arabic and English, with full right-to-left layouts"],
                  ["Tailor POS design", "Orders, measurements, workshop and billing for tailoring shops"],
                ]}
              />
            </div>
            <div className="flex items-start justify-center gap-3 overflow-hidden px-5 pt-2 sm:gap-5 lg:max-h-[600px] lg:pr-12 lg:pt-16">
              <Phone src="khayati-app-onboarding" alt="KHAYATI app introduction screen" sizes="240px" className="mt-10 w-1/3 max-w-[232px] max-sm:rounded-[1.1rem] max-sm:p-1 max-sm:[&>div]:rounded-[0.9rem]" />
              <Phone src="khayati-app-products" alt="KHAYATI app product catalogue with prices in AED" sizes="240px" className="w-1/3 max-w-[232px] max-sm:rounded-[1.1rem] max-sm:p-1 max-sm:[&>div]:rounded-[0.9rem]" />
              <Phone src="khayati-app-splash" alt="KHAYATI app opening screen" sizes="240px" className="mt-10 w-1/3 max-w-[232px] max-sm:rounded-[1.1rem] max-sm:p-1 max-sm:[&>div]:rounded-[0.9rem]" />
            </div>
          </div>
          <div className="relative grid gap-3 bg-[#00453f] p-5 sm:grid-cols-3 sm:gap-5 sm:p-10 lg:px-14 lg:pb-14">
            <Screen src="khayati" alt="KHAYATI website in English" sizes="(max-width: 640px) 90vw, 410px" />
            <Screen src="khayati-ar" alt="KHAYATI website in Arabic with a right-to-left layout" sizes="(max-width: 640px) 90vw, 410px" />
            <Screen src="khayati-pos" alt="KHAYATI tailor POS dashboard design" sizes="(max-width: 640px) 90vw, 410px" />
          </div>
        </article>

        <article id="work-workplexa" className="mt-6 scroll-mt-24 overflow-hidden rounded-2xl bg-surface lg:mt-8">
          <div className="grid items-center gap-x-14 lg:grid-cols-[1.45fr_1fr]">
            <div className="relative order-2 px-5 pb-8 sm:px-10 lg:order-1 lg:py-14 lg:pl-14 lg:pr-6">
              <div className="overflow-hidden rounded-xl border border-border shadow-soft">
                <Screen src="workplexa" alt="Workplexa dashboard with project hours and budgets" sizes="(max-width: 1024px) 90vw, 740px" ratio="aspect-[16/9]" />
              </div>
              <Phone
                src="workplexa-phone"
                alt="Workplexa Android app home screen"
                sizes="180px"
                className="absolute -bottom-10 right-8 hidden w-[172px] sm:block lg:-right-6 lg:bottom-4"
              />
            </div>
            <div className="order-1 flex flex-col gap-6 p-6 pt-10 text-primary sm:p-10 lg:order-2 lg:py-14 lg:pl-6 lg:pr-14">
              <h3 className="text-[clamp(2rem,1.4rem+1.9vw,3.1rem)] font-semibold leading-none">{workplexa.name}</h3>
              <p className="max-w-[52ch] text-[17px] leading-relaxed text-muted">{workplexa.description}</p>
              <Facts
                line="border-primary/20"
                label="text-muted"
                rows={[
                  ["Web and Android", "The same work, budgets and approvals on both"],
                  ["Budget control", "Rate cards, reserves and hours left on every project"],
                  ["Dashboards and reports", "By office, department and project"],
                ]}
              />
            </div>
          </div>
        </article>

        <h3 className="pb-8 pt-20 text-[clamp(1.6rem,1.2rem+1.2vw,2.3rem)] font-semibold leading-tight lg:pt-28">
          Websites, live today
        </h3>
        <div className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {grid.map((project) => (
            <a key={project.slug} href={project.url} target="_blank" rel="noopener noreferrer" className="group block">
              <div className="relative aspect-[16/10] overflow-hidden rounded-xl border border-border bg-surface">
                <Image
                  src={`/assets/work/${project.slug}.webp`}
                  alt={`${project.name} website, built by CoreSolutionLabz`}
                  fill
                  sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 420px"
                  className="object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.025]"
                />
              </div>
              <h4 className="flex items-center gap-1.5 pt-4 text-[1.25rem] font-semibold leading-tight transition-colors duration-200 group-hover:text-secondary">
                {project.name}
                <ArrowUpRight size={20} strokeWidth={1.75} aria-hidden="true" />
              </h4>
              <p className="pt-1.5 text-[15.5px] leading-relaxed text-muted">{project.description}</p>
            </a>
          ))}
          <div>
            <h4 className="pb-3 text-[1.25rem] font-semibold leading-tight">Also live</h4>
            <ul className="border-t border-border">
              {alsoLive.map((project) => (
                <li key={project.slug} className="border-b border-border">
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-4 py-3.5 text-primary transition-colors duration-200 hover:text-secondary"
                  >
                    <span className="text-[16px] font-semibold">
                      {project.name}
                      <span className="block text-[14.5px] font-normal text-muted">
                        {project.type}, {project.stack}
                      </span>
                    </span>
                    <ArrowUpRight size={19} aria-hidden="true" className="shrink-0" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <h3 className="pb-8 pt-20 text-[clamp(1.6rem,1.2rem+1.2vw,2.3rem)] font-semibold leading-tight lg:pt-28">
          Design concepts
        </h3>
        <div className="grid gap-x-8 gap-y-10 sm:grid-cols-3">
          {concepts.map((c) => (
            <figure key={c.slug}>
              <div className="relative aspect-[16/10] overflow-hidden rounded-xl border border-border bg-surface">
                <Image
                  src={`/assets/work/${c.slug}.webp`}
                  alt={`${c.name} homepage design concept`}
                  fill
                  sizes="(max-width: 640px) 90vw, 420px"
                  className="object-cover object-top"
                />
              </div>
              <figcaption className="pt-4 text-[15.5px] leading-relaxed text-muted">
                <span className="block text-[1.1rem] font-semibold text-primary">{c.name}</span>
                {c.description}
              </figcaption>
            </figure>
          ))}
        </div>
      </Container>
    </section>
  );
}
