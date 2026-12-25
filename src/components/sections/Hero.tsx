import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Phone } from "@/components/ui/Phone";
import { WorkStage } from "@/components/sections/WorkStage";
import { khayati, projects, siteConfig, workplexa } from "@/lib/data";

const stage = [
  khayati,
  ...projects.filter((p) => p.slug === "munchies"),
  workplexa,
  ...projects.filter((p) => ["vwrap", "farminity", "direct-financial-markets"].includes(p.slug)),
];

function BrandRibbons() {
  return (
    <svg
      viewBox="0 0 600 640"
      fill="none"
      strokeWidth="78"
      aria-hidden="true"
      className="absolute left-1/2 top-4 h-[82%] max-w-none -translate-x-1/2 lg:-top-20 lg:h-[125%]"
    >
      <path d="M282 62 75 181v262l92 53" stroke="#17306f" />
      <path d="m322 62 203 117v96" stroke="var(--color-secondary)" />
      <path d="m176 238 150 87v262l199-115V356" stroke="var(--color-accent)" />
    </svg>
  );
}

export function Hero() {
  return (
    <section id="home" aria-labelledby="hero-heading" className="bg-white pb-12 pt-[72px] lg:pb-16">
      <div className="overflow-hidden bg-primary text-white">
        <Container className="grid gap-x-10 md:grid-cols-[1.35fr_1fr] lg:grid-cols-[1.2fr_1fr] lg:gap-x-16">
          <div className="relative z-10 flex flex-col items-start gap-6 pb-12 pt-12 lg:pb-14 lg:pt-14">
            <h1
              id="hero-heading"
              className="text-balance text-[clamp(2.45rem,1.5rem+2.9vw,4.4rem)] font-semibold leading-[1] tracking-[-0.036em] text-white"
            >
              Custom software, websites and apps your business runs on
            </h1>
            <p className="max-w-[54ch] text-[17px] leading-relaxed text-secondary-100 lg:text-[18px]">
              We design, build and support them from first sketch to launch and beyond. {siteConfig.marketsSentence}
            </p>
            <div className="flex flex-wrap gap-3">
              <Button href="#contact" size="md">
                Get a free consultation
              </Button>
              <Button href="#portfolio" variant="outline-light" size="md">
                View our work
              </Button>
            </div>
          </div>

          <div className="relative hidden md:block">
            <BrandRibbons />
            <div className="absolute inset-x-0 top-10 flex justify-center">
              <Phone
                src="khayati-app-splash"
                alt="KHAYATI app opening screen"
                sizes="220px"
                className="-mr-14 mt-24 hidden w-[220px] shrink-0 animate-rise [animation-delay:160ms] xl:block"
              />
              <Phone
                src="khayati-app-products"
                alt="KHAYATI app product catalogue with prices in AED"
                sizes="290px"
                priority
                className="relative z-10 w-[262px] shrink-0 animate-rise lg:w-[292px]"
              />
              <Phone
                src="khayati-app-onboarding"
                alt="KHAYATI app introduction screen"
                sizes="220px"
                className="-ml-14 mt-24 hidden w-[220px] shrink-0 animate-rise [animation-delay:260ms] xl:block"
              />
            </div>
          </div>
        </Container>
      </div>

      <div className="relative">
        <div aria-hidden="true" className="absolute inset-x-0 -top-px h-24 bg-primary md:h-40" />
        <div className="relative mx-auto max-w-[var(--container-max)] md:px-10">
          <WorkStage items={stage} />
        </div>
      </div>
    </section>
  );
}
