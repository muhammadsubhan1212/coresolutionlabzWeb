"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { cn } from "@/lib/utils";

type FAQItem = { question: string; answer: string };

export function FAQAccordion({ items }: { items: FAQItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="flex flex-col gap-3">
      {items.map((item, index) => {
        const isOpen = openIndex === index;
        return (
          <div
            key={item.question}
            className={cn(
              "overflow-hidden rounded-[1.25rem] border transition-all duration-300",
              isOpen ? "border-secondary/20 bg-surface shadow-soft" : "border-border bg-white hover:border-primary/15"
            )}
          >
            <button
              type="button"
              id={`faq-trigger-${index}`}
              onClick={() => setOpenIndex(isOpen ? null : index)}
              aria-expanded={isOpen}
              aria-controls={`faq-panel-${index}`}
              className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left sm:px-6"
            >
              <span className="flex items-baseline gap-3">
                <span className="font-heading text-[12px] font-bold text-secondary/60">{String(index + 1).padStart(2, "0")}</span>
                <span className="font-heading text-[15.5px] font-bold text-primary sm:text-[16.5px]">{item.question}</span>
              </span>
              <span
                className={cn(
                  "flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-all duration-300",
                  isOpen ? "rotate-45 bg-secondary text-white" : "bg-surface text-primary"
                )}
              >
                <Plus size={17} />
              </span>
            </button>
            <div
              id={`faq-panel-${index}`}
              role="region"
              aria-labelledby={`faq-trigger-${index}`}
              className={cn(
                "grid transition-all duration-300 ease-out",
                isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
              )}
            >
              <p className="min-h-0 overflow-hidden px-5 pb-6 pl-[3.1rem] text-[15px] leading-relaxed text-muted sm:px-6 sm:pl-[3.4rem]">
                {item.answer}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
