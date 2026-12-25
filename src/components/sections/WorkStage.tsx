"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/lib/data";
import { cn } from "@/lib/utils";

export function WorkStage({ items }: { items: Project[] }) {
  const [active, setActive] = useState<string | null>(null);

  return (
    <ul
      aria-label="Recent work"
      onMouseLeave={() => {
        setActive(null);
        if (document.activeElement instanceof HTMLElement && document.activeElement.closest("[data-work-stage]")) {
          document.activeElement.blur();
        }
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setActive(null);
      }}
      data-work-stage
      className="no-scrollbar flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 md:overflow-visible md:px-0"
    >
      {items.map((item) => {
        const isActive = item.slug === active;
        return (
          <li
            key={item.slug}
            onMouseEnter={() => setActive(item.slug)}
            className={cn(
              "w-[84vw] shrink-0 snap-center md:w-auto md:min-w-0 md:shrink md:basis-0 md:transition-[flex-grow] md:duration-700 md:ease-[cubic-bezier(0.16,1,0.3,1)]",
              isActive ? "md:grow-[6]" : "md:grow"
            )}
          >
            <div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-primary-100 md:aspect-auto md:h-[clamp(320px,34vw,470px)]">
              <div className="absolute inset-y-0 left-1/2 aspect-[16/10] h-full min-w-full -translate-x-1/2">
                <Image
                  src={`/assets/work/${item.slug}.webp`}
                  alt={`${item.name}, built by CoreSolutionLabz`}
                  fill
                  sizes="(max-width: 768px) 84vw, 760px"
                  className="object-cover object-left-top"
                />
              </div>
              <div
                aria-hidden="true"
                className={cn(
                  "absolute inset-0 hidden bg-gradient-to-t from-ink via-ink/40 to-transparent transition-opacity duration-300 md:block",
                  isActive && "md:opacity-0"
                )}
              >
                <span className="absolute bottom-5 left-4 rotate-180 whitespace-nowrap text-[17px] font-semibold text-white [writing-mode:vertical-rl]">
                  {item.name}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setActive(item.slug)}
                onFocus={() => setActive(item.slug)}
                aria-expanded={isActive}
                aria-label={`Show ${item.name}`}
                className="absolute inset-0 hidden rounded-xl focus-visible:-outline-offset-4 md:block"
              />
              <div
                className={cn(
                  "absolute inset-x-0 bottom-0 hidden bg-primary text-white md:block",
                  isActive ? "opacity-100 transition-opacity delay-300 duration-300" : "invisible opacity-0"
                )}
              >
                <Caption item={item} tone="dark" />
              </div>
            </div>
            <div className="pt-4 md:hidden">
              <Caption item={item} tone="light" />
            </div>
          </li>
        );
      })}
    </ul>
  );
}

function Caption({ item, tone }: { item: Project; tone: "dark" | "light" }) {
  const dark = tone === "dark";
  const link = cn(
    "relative inline-flex shrink-0 items-center gap-1 py-0.5 text-[15px] font-semibold underline-offset-4 hover:underline",
    dark ? "text-white" : "text-secondary"
  );
  return (
    <div className={cn("flex items-center justify-between gap-6", dark && "min-w-[420px] px-5 py-4")}>
      <p className={cn("text-[15px] leading-snug", dark ? "text-secondary-100" : "text-muted")}>
        <strong className={cn("block font-semibold", dark ? "text-white" : "text-primary")}>{item.name}</strong>
        {item.type}, {item.stack}
      </p>
      {item.url ? (
        <a href={item.url} target="_blank" rel="noopener noreferrer" className={link}>
          Visit site
          <span className="sr-only">: {item.name}</span>
          <ArrowUpRight size={17} aria-hidden="true" />
        </a>
      ) : (
        <a href={`#work-${item.slug}`} className={link}>
          See the screens
          <span className="sr-only">: {item.name}</span>
        </a>
      )}
    </div>
  );
}
