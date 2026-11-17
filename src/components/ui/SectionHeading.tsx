import { cn } from "@/lib/utils";
import { Reveal } from "@/components/ui/Reveal";

export function Eyebrow({
  children,
  tone = "light",
  className,
}: {
  children: React.ReactNode;
  tone?: "light" | "dark";
  className?: string;
}) {
  const isDark = tone === "dark";
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2.5 text-[12px] font-semibold uppercase tracking-[0.18em]",
        isDark ? "text-accent-300" : "text-secondary",
        className
      )}
    >
      <span
        className={cn("h-px w-6", isDark ? "bg-accent-300/70" : "bg-secondary/60")}
        aria-hidden="true"
      />
      {children}
    </span>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  highlight,
  description,
  align = "center",
  tone = "light",
  split = false,
  className,
}: {
  eyebrow?: string;
  title: string;
  /** Optional trailing part of the title rendered with the brand gradient. */
  highlight?: string;
  description?: string;
  align?: "center" | "left";
  tone?: "light" | "dark";
  /** Title on the left, description on the right (desktop). */
  split?: boolean;
  className?: string;
}) {
  const isDark = tone === "dark";

  const titleEl = (
    <h2
      className={cn(
        "text-balance text-[2rem] font-bold leading-[1.1] sm:text-[2.6rem] lg:text-[3.1rem] lg:leading-[1.06]",
        isDark ? "text-white" : "text-primary"
      )}
    >
      {title}
      {highlight ? (
        <>
          {" "}
          <span className={isDark ? "text-gradient" : "text-gradient-dark"}>{highlight}</span>
        </>
      ) : null}
    </h2>
  );

  const descEl = description ? (
    <p
      className={cn(
        "text-balance text-[15.5px] leading-relaxed sm:text-[17px]",
        isDark ? "text-white/65" : "text-muted"
      )}
    >
      {description}
    </p>
  ) : null;

  if (split) {
    return (
      <div
        className={cn(
          "grid grid-cols-1 gap-5 lg:grid-cols-[1.25fr_1fr] lg:items-end lg:gap-16",
          className
        )}
      >
        <div className="flex flex-col gap-5">
          {eyebrow ? (
            <Reveal>
              <Eyebrow tone={tone}>{eyebrow}</Eyebrow>
            </Reveal>
          ) : null}
          <Reveal delay={0.05}>{titleEl}</Reveal>
        </div>
        {descEl ? (
          <Reveal delay={0.1} className="lg:pb-2">
            {descEl}
          </Reveal>
        ) : null}
      </div>
    );
  }

  return (
    <div
      className={cn(
        "flex flex-col gap-5",
        align === "center" ? "items-center text-center" : "items-start text-left",
        className
      )}
    >
      {eyebrow ? (
        <Reveal>
          <Eyebrow tone={tone}>{eyebrow}</Eyebrow>
        </Reveal>
      ) : null}
      <Reveal delay={0.05} className={align === "center" ? "max-w-3xl" : "max-w-2xl"}>
        {titleEl}
      </Reveal>
      {descEl ? (
        <Reveal delay={0.1} className={align === "center" ? "max-w-2xl" : "max-w-xl"}>
          {descEl}
        </Reveal>
      ) : null}
    </div>
  );
}
