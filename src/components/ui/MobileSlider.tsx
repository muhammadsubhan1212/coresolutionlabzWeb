"use client";

import { Children, useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

type MobileSliderProps = {
  children: React.ReactNode;
  /** Classes for the track. On md+ it should switch to a grid. */
  className?: string;
  label: string;
};

/**
 * Horizontal swipe slider on phones (below md), plain layout from md up.
 * Adds dots, prev/next buttons and a swipe hint so it is obvious there is more to see.
 */
export function MobileSlider({ children, className, label }: MobileSliderProps) {
  const track = useRef<HTMLDivElement>(null);
  const count = Children.count(children);
  const [active, setActive] = useState(0);
  const [touched, setTouched] = useState(false);

  const step = useCallback(() => {
    const el = track.current;
    const first = el?.firstElementChild as HTMLElement | null;
    if (!el || !first) return 1;
    const gap = parseFloat(getComputedStyle(el).columnGap || "0") || 0;
    return first.offsetWidth + gap;
  }, []);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const onScroll = () => {
      const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 4;
      setActive(atEnd ? count - 1 : Math.round(el.scrollLeft / step()));
      if (el.scrollLeft > 8) setTouched(true);
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, [count, step]);

  const goTo = (i: number) => {
    const el = track.current;
    if (!el) return;
    const target = Math.max(0, Math.min(count - 1, i));
    el.scrollTo({ left: target * step(), behavior: "smooth" });
  };

  return (
    <div className="relative">
      <div
        ref={track}
        role="region"
        aria-roledescription="carousel"
        aria-label={label}
        className={cn("scroll-px-5", className)}
      >
        {children}
      </div>

      <div className="mt-5 flex items-center justify-between gap-3 md:hidden">
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => goTo(active - 1)}
            disabled={active === 0}
            aria-label="Previous slide"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-white text-primary shadow-soft transition disabled:opacity-35"
          >
            <ChevronLeft size={18} />
          </button>
          <button
            type="button"
            onClick={() => goTo(active + 1)}
            disabled={active === count - 1}
            aria-label="Next slide"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-secondary text-white shadow-soft transition disabled:opacity-35"
          >
            <ChevronRight size={18} />
          </button>
          <span className="ml-1 text-[12px] font-semibold tabular-nums text-primary/60" aria-live="polite">
            {active + 1} / {count}
          </span>
          <span
            className={cn(
              "text-[12px] font-semibold text-secondary transition-opacity duration-300",
              touched ? "opacity-0" : "animate-pulse opacity-100"
            )}
            aria-hidden
          >
            Swipe →
          </span>
        </div>

        <div className="flex items-center gap-1.5" role="tablist" aria-label={`${label} slides`}>
          {Array.from({ length: count }).map((_, i) => (
            <button
              key={i}
              type="button"
              role="tab"
              aria-selected={i === active}
              aria-label={`Go to slide ${i + 1} of ${count}`}
              onClick={() => goTo(i)}
              className={cn(
                "h-2 rounded-full transition-all duration-300",
                i === active ? "w-5 bg-secondary" : "w-2 bg-primary/20"
              )}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
