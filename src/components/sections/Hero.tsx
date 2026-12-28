import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { HeroShowcase, type Slide } from "@/components/sections/HeroShowcase";
import { siteConfig } from "@/lib/data";

const slides: Slide[] = [
  { name: "Workplexa", type: "Timesheet and budget software", screen: "workplexa-site", phone: "workplexa-phone" },
  { name: "Munchies Bubble Tea", type: "Cafe website", screen: "munchies", phone: "munchies-phone" },
  { name: "KHAYATI", type: "Tailoring marketplace app", screen: "khayati", phone: "khayati-app-products" },
  { name: "Vwrap", type: "Advertising agency website", screen: "vwrap", phone: "vwrap-phone" },
  { name: "Farminity", type: "Farm-stay booking website", screen: "farminity", phone: "farminity-phone" },
  {
    name: "Direct Financial Markets",
    type: "Fintech website",
    screen: "direct-financial-markets",
    phone: "direct-financial-markets-phone",
  },
];

function BrandRibbons() {
  return (
    <svg
      viewBox="0 0 600 640"
      fill="none"
      strokeWidth="78"
      aria-hidden="true"
      className="pointer-events-none absolute left-1/2 top-1/2 h-[126%] max-w-none -translate-x-1/2 -translate-y-[54%] lg:h-[150%]"
    >
      <path d="M282 62 75 181v262l92 53" stroke="#17306f" />
      <path d="m322 62 203 117v96" stroke="var(--color-secondary)" />
      <path d="m176 238 150 87v262l199-115V356" stroke="var(--color-accent)" />
    </svg>
  );
}

export function Hero() {
  return (
    <section id="home" aria-labelledby="hero-heading" className="overflow-hidden bg-primary pt-[72px] text-white">
      <Container className="grid items-center gap-x-14 gap-y-14 pb-16 pt-12 lg:grid-cols-[1.12fr_1fr] lg:pb-24 lg:pt-14 xl:gap-x-20">
        <div className="relative z-10 flex flex-col items-start gap-6">
          <h1
            id="hero-heading"
            className="text-balance text-[clamp(2.45rem,1.3rem+2.65vw,4.2rem)] font-semibold leading-[1.01] tracking-[-0.036em] text-white"
          >
            Custom software, websites and apps your business runs on
          </h1>
          <p className="max-w-[52ch] text-[17px] leading-relaxed text-secondary-100 lg:text-[18px]">
            We design, build and support them from first sketch to launch and beyond. {siteConfig.marketsSentence}
          </p>
          <div className="flex flex-wrap gap-3">
            <Button href="#contact" size="md">
              Get a free consultation
            </Button>
            <Button href="#recent-work" variant="outline-light" size="md">
              View our work
            </Button>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[640px]">
          <BrandRibbons />
          <HeroShowcase slides={slides} />
        </div>
      </Container>
    </section>
  );
}
