"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/lib/data";
import { cn } from "@/lib/utils";

export function WorkStage({ items }: { items: Project[] }) {
  const [active, setActive] = useState(0);

  return (
    <ul
      aria-label="Selected work"
      className="no-scrollbar flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 md:gap-2.5 md:overflow-visible md:px-0"
    >
      {items.map((item, index) => {
        const isActive = index === active;
        return (
          <li
            key={item.slug}
            onMouseEnter={() => setActive(index)}
            className={cn(
              "w-[84vw] shrink-0 snap-center md:w-auto md:min-w-0 md:shrink md:basis-0 md:transition-[flex-grow] md:duration-700 md:ease-[cubic-bezier(0.16,1,0.3,1)]",
              isActive ? "md:grow-[9]" : "md:grow"
            )}
          >
            <div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-primary-100 md:aspect-auto md:h-[clamp(290px,min(54svh,38vw),550px)]">
              <div className="absolute inset-y-0 left-1/2 aspect-[16/10] h-full min-w-full -translate-x-1/2">
                <Image
                  src={`/assets/work/${item.slug}.webp`}
                  alt={`${item.name}, built by CoreSolutionLabz`}
                  fill
                  priority={index === 0}
                  sizes="(max-width: 768px) 84vw, 880px"
                  className="object-cover object-left-top"
                />
              </div>
              <div
                aria-hidden="true"
                className={cn(
                  "absolute inset-0 hidden bg-gradient-to-t from-ink via-ink/55 to-ink/20 transition-opacity duration-500 md:block",
                  isActive && "md:opacity-0"
                )}
              >
                <span className="absolute bottom-5 left-1/2 -translate-x-1/2 rotate-180 whitespace-nowrap text-[17px] font-semibold text-white [writing-mode:vertical-rl]">
                  {item.name}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setActive(index)}
                onFocus={() => setActive(index)}
                aria-pressed={isActive}
                aria-label={`Show ${item.name}`}
                className="absolute inset-0 hidden rounded-xl focus-visible:-outline-offset-4 md:block"
              />
            </div>

            <div className="relative overflow-hidden pt-4 md:h-[76px]">
              <div
                className={cn(
                  "flex items-start justify-between gap-6 md:w-[calc((min(100vw,1400px)-150px)*0.642)] md:transition-opacity md:duration-300",
                  isActive ? "md:opacity-100 md:delay-200" : "md:invisible md:opacity-0"
                )}
              >
                <p className="text-[15px] leading-snug text-muted">
                  <strong className="font-semibold text-primary">{item.name}</strong>
                  <br />
                  {item.type}, built with {item.stack}
                </p>
                {item.url ? (
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex shrink-0 items-center gap-1 py-0.5 text-[15px] font-semibold text-secondary underline-offset-4 hover:underline"
                  >
                    Visit site
                    <span className="sr-only">: {item.name}</span>
                    <ArrowUpRight size={17} aria-hidden="true" />
                  </a>
                ) : (
                  <a
                    href={`#work-${item.slug}`}
                    className="shrink-0 py-0.5 text-[15px] font-semibold text-secondary underline-offset-4 hover:underline"
                  >
                    See the screens
                    <span className="sr-only">: {item.name}</span>
                  </a>
                )}
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
