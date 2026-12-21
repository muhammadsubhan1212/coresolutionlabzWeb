"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Sparkles, Zap } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { photos, services, siteConfig, stats } from "@/lib/data";

const ease = [0.16, 1, 0.3, 1] as const;

function fadeUp(delay: number) {
  return {
    initial: { opacity: 0, y: 22 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.75, delay, ease },
  };
}

export function Hero() {
  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative isolate overflow-hidden bg-ink text-white"
    >
      {/* Backdrop */}
      <div
        className="pointer-events-none absolute inset-0 -z-10"
        aria-hidden="true"
      >
        <div className="bg-grid mask-fade absolute inset-0" />
        <div className="absolute -right-40 -top-40 h-[620px] w-[620px] rounded-full bg-secondary/35 blur-[140px]" />
        <div className="absolute -bottom-48 -left-32 h-[520px] w-[520px] rounded-full bg-accent/25 blur-[140px]" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ink to-transparent" />
      </div>

      <div className="container-app grid min-h-[100svh] items-center gap-14 pb-16 pt-32 sm:pt-36 lg:grid-cols-[1.05fr_1fr] lg:gap-12 lg:pb-24 lg:pt-36 xl:gap-20">
        {/* Copy */}
        <div className="flex flex-col items-start gap-6 sm:gap-7">
          <motion.div
            {...fadeUp(0)}
            className="inline-flex items-center gap-2.5 rounded-full border border-white/12 bg-white/[0.06] py-1.5 pl-1.5 pr-4 text-[12.5px] font-medium text-white/80 backdrop-blur"
          >
            <span className="flex items-center gap-1.5 rounded-full bg-accent/20 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-accent-300">
              <span className="h-1.5 w-1.5 animate-pulse-ring rounded-full bg-accent-300" />
              Available
            </span>
            Now booking new projects
          </motion.div>

          <div className="flex flex-col gap-4">
            <motion.p
              {...fadeUp(0.04)}
              className="font-heading text-sm font-bold uppercase tracking-[0.18em] text-accent-300"
            >
              CoreSolutionLabz
            </motion.p>

            <motion.h1
              id="hero-heading"
              {...fadeUp(0.06)}
              className="font-heading text-[clamp(2.15rem,10.5vw,2.6rem)] font-extrabold leading-[1] tracking-[-0.035em] text-white sm:text-6xl lg:text-[4.25rem] xl:text-[4.75rem]"
            >
              Custom Software,{" "}
              <span className="text-gradient">Web & Mobile</span>{" "}
              Development
            </motion.h1>

            <motion.p
              {...fadeUp(0.12)}
              className="max-w-xl text-balance font-heading text-[1.35rem] font-semibold leading-[1.25] tracking-tight text-white/90 sm:text-[1.7rem] lg:text-[1.9rem]"
            >
              Engineering software that businesses build their future on.
            </motion.p>
          </div>

          {/* LCP text: render immediately without entrance animation */}
          <p className="max-w-lg text-balance text-[15.5px] leading-relaxed text-white/60 sm:text-[17px]">
            CoreSolutionLabz helps businesses design, develop, and scale
            digital solutions. From professional website development and
            custom software to mobile applications, business automation,
            and cloud infrastructure, we deliver reliable technology
            built around your business goals.
          </p>

          <p className="-mt-2 max-w-lg text-[14.5px] font-medium text-accent-300 sm:text-[15.5px]">
            {siteConfig.marketsSentence}
          </p>

          <motion.div
            {...fadeUp(0.24)}
            className="flex w-full flex-col gap-3 pt-1 sm:w-auto sm:flex-row"
          >
            <Button href="#contact" size="lg" className="w-full sm:w-auto">
              Get a free consultation
              <ArrowRight
                size={18}
                strokeWidth={2.25}
                className="transition-transform duration-300 group-hover/btn:translate-x-1"
              />
            </Button>

            <Button
              href="#portfolio"
              variant="outline-light"
              size="lg"
              className="w-full sm:w-auto"
            >
              View our work
            </Button>
          </motion.div>

          <motion.ul
            {...fadeUp(0.3)}
            className="grid w-full grid-cols-2 gap-x-6 gap-y-5 border-t border-white/10 pt-7 sm:flex sm:flex-wrap sm:gap-x-10"
            aria-label="Company statistics"
          >
            {stats.map((s) => (
              <li key={s.label} className="flex flex-col gap-1">
                <span className="font-heading text-[1.75rem] font-bold leading-none tracking-tight text-white sm:text-3xl">
                  {s.value}
                </span>
                <span className="max-w-[9.5rem] text-[12.5px] leading-snug text-white/50">
                  {s.label}
                </span>
              </li>
            ))}
          </motion.ul>
        </div>

        {/* Visual */}
        <div className="relative mx-auto w-full max-w-[580px] lg:max-w-none">
          <div
            className="absolute -inset-4 -z-10 rounded-[2.5rem] bg-gradient-to-br from-secondary/40 via-transparent to-accent/30 blur-2xl"
            aria-hidden="true"
          />

          <div className="relative overflow-hidden rounded-[1.75rem] border border-white/10 bg-white/5 p-2 sm:rounded-[2rem]">
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[1.35rem] sm:aspect-[5/5] sm:rounded-[1.6rem] lg:aspect-[4/4.6]">
              <Image
                src={photos.hero}
                alt="CoreSolutionLabz professionals collaborating on software development and digital solutions in a modern office"
                fill
                priority
                sizes="(max-width: 1024px) 92vw, 46vw"
                className="object-cover object-center"
              />

              <div
                className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/10 to-transparent"
                aria-hidden="true"
              />

              <div className="absolute inset-x-3 bottom-3 sm:inset-x-5 sm:bottom-5">
                <div className="glass-dark flex items-center gap-3 rounded-2xl p-3 sm:p-4">
                  <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-xl sm:h-14 sm:w-14">
                    <Image
                      src={photos.heroAccentB}
                      alt="Responsive website shown on laptop, tablet and phone"
                      fill
                      sizes="56px"
                      className="object-cover"
                    />
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[13.5px] font-semibold text-white sm:text-[14.5px]">
                      From idea to production
                    </p>

                    <p className="truncate text-[12px] text-white/60 sm:text-[12.5px]">
                      Discovery · Design · Build · Launch · Support
                    </p>
                  </div>

                  <span
                    className="hidden h-9 w-9 shrink-0 items-center justify-center rounded-full bg-accent text-ink sm:flex"
                    aria-hidden="true"
                  >
                    <ArrowRight size={16} strokeWidth={2.5} />
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Floating chips */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.55, ease }}
            className="absolute -left-3 top-10 hidden sm:block lg:-left-10"
          >
            <div className="animate-float flex items-center gap-3 rounded-2xl bg-white p-3 pr-5 text-primary shadow-lift">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-secondary-50 text-secondary">
                <Zap size={18} strokeWidth={2.25} />
              </span>

              <span className="flex flex-col">
                <span className="text-[13.5px] font-bold leading-tight">
                  Senior-led delivery
                </span>
                <span className="text-[12px] text-muted">
                  On every engagement
                </span>
              </span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.7, ease }}
            className="absolute -right-3 top-[42%] hidden sm:block lg:-right-8"
          >
            <div className="animate-float flex flex-col gap-2 rounded-2xl bg-white p-4 text-primary shadow-lift [animation-delay:1.5s]">
              <span className="flex items-center gap-2 text-[12px] font-semibold text-muted">
                <Sparkles size={14} className="text-accent" />
                Delivery checklist
              </span>

              {[
                "Architecture review",
                "Security hardening",
                "Documented handover",
              ].map((t) => (
                <span
                  key={t}
                  className="flex items-center gap-2 text-[13px] font-medium"
                >
                  <CheckCircle2
                    size={15}
                    className="text-accent"
                    strokeWidth={2.25}
                  />
                  {t}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Services marquee */}
      <div className="relative border-t border-white/10 py-6">
        <div className="mask-fade-x flex overflow-hidden">
          <div
            className="flex w-max shrink-0 animate-marquee items-center gap-10 pr-10 hover:[animation-play-state:paused]"
            aria-hidden="true"
          >
            {[...services, ...services].map((s, i) => (
              <span
                key={`${s.slug}-${i}`}
                className="flex items-center gap-10 font-heading text-[15px] font-semibold tracking-tight text-white/45 sm:text-lg"
              >
                {s.title}
                <span className="h-1.5 w-1.5 rounded-full bg-accent/70" />
              </span>
            ))}
          </div>
        </div>

        <p className="sr-only">{siteConfig.tagline}</p>
      </div>
    </section>
  );
}
