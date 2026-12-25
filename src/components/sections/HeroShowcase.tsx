"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Pause, Play } from "lucide-react";
import { Phone } from "@/components/ui/Phone";
import { cn } from "@/lib/utils";

export type Slide = { name: string; type: string; screen: string; phone: string };

const INTERVAL_MS = 4500;

export function HeroShowcase({ slides }: { slides: Slide[] }) {
  const [current, setCurrent] = useState(0);
  // null = untouched: plays by itself unless the visitor prefers reduced motion.
  const [choice, setChoice] = useState<boolean | null>(null);
  const playing = choice ?? true;
  const [held, setHeld] = useState(false);
  const count = slides.length;

  useEffect(() => {
    if (!playing || held) return;
    if (choice === null && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setTimeout(() => setCurrent((c) => (c + 1) % count), INTERVAL_MS);
    return () => window.clearTimeout(timer);
  }, [playing, choice, held, current, count]);

  return (
    <div
      role="group"
      aria-roledescription="carousel"
      aria-label="Projects we have built"
      onMouseEnter={() => setHeld(true)}
      onMouseLeave={() => setHeld(false)}
      onFocus={() => setHeld(true)}
      onBlur={() => setHeld(false)}
      className="relative"
    >
      <div className="relative aspect-[1.42]">
        {slides.map((slide, index) => {
          const isCurrent = index === current;
          const isPrevious = index === (current - 1 + count) % count;
          return (
            <div
              key={slide.name}
              role="group"
              aria-roledescription="slide"
              aria-label={`${index + 1} of ${count}: ${slide.name}`}
              aria-hidden={!isCurrent}
              className={cn(
                "absolute inset-0 transition-[transform,opacity,visibility] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]",
                isCurrent
                  ? "visible translate-x-0 opacity-100"
                  : isPrevious
                    ? "invisible -translate-x-16 opacity-0"
                    : "invisible translate-x-16 opacity-0"
              )}
            >
              <div className="absolute left-0 top-0 w-[91%] rounded-xl bg-[#020817] p-1.5 shadow-[0_30px_60px_-20px_rgba(2,8,23,0.75)] ring-1 ring-white/20">
                <div className="relative aspect-[16/10] overflow-hidden rounded-lg bg-white">
                  <Image
                    src={`/assets/work/${slide.screen}.webp`}
                    alt={`${slide.name} on desktop`}
                    fill
                    priority={index === 0}
                    sizes="(max-width: 768px) 84vw, 560px"
                    className="object-cover object-left-top"
                  />
                </div>
              </div>
              <Phone
                src={slide.phone}
                alt={`${slide.name} on a phone`}
                priority={index === 0}
                sizes="170px"
                className="absolute bottom-0 right-0 w-[27%] rounded-[1.25rem] p-1 lg:rounded-[1.5rem] lg:p-[5px] [&>div]:rounded-[1rem] lg:[&>div]:rounded-[1.2rem]"
              />
            </div>
          );
        })}
      </div>

      <div className="mt-6 flex items-center justify-between gap-4 lg:justify-start">
        <p className="text-[15px] leading-snug text-secondary-100 lg:w-[228px]">
          <strong className="block text-[17px] font-semibold text-white">{slides[current].name}</strong>
          {slides[current].type}
        </p>
        <div className="flex shrink-0 items-center">
          {slides.map((slide, index) => (
            <button
              key={slide.name}
              type="button"
              onClick={() => setCurrent(index)}
              aria-label={`Show ${slide.name} slide`}
              aria-current={index === current ? "true" : undefined}
              className="group flex h-8 items-center px-1"
            >
              <span
                className={cn(
                  "h-1.5 rounded-full transition-[width,background-color] duration-500",
                  index === current ? "w-7 bg-white" : "w-3 bg-white/40 group-hover:bg-white/70"
                )}
              />
            </button>
          ))}
          <button
            type="button"
            onClick={() => setChoice(!playing)}
            aria-label={playing ? "Pause slides" : "Play slides"}
            className="ml-2 flex h-9 w-9 items-center justify-center rounded-lg text-white hover:bg-white/10"
          >
            {playing ? <Pause size={17} aria-hidden="true" /> : <Play size={17} aria-hidden="true" />}
          </button>
        </div>
      </div>
    </div>
  );
}
