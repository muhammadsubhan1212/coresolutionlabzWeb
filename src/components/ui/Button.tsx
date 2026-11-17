import Link from "next/link";
import { cn } from "@/lib/utils";

type ButtonBaseProps = {
  variant?: "primary" | "secondary" | "ghost" | "light" | "outline-light";
  size?: "sm" | "md" | "lg";
  className?: string;
  children: React.ReactNode;
};

type ButtonAsLink = ButtonBaseProps & {
  href: string;
  onClick?: () => void;
  type?: never;
  target?: string;
  rel?: string;
};

type ButtonAsButton = ButtonBaseProps &
  React.ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: never;
  };

const baseStyles =
  "group/btn relative inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-semibold tracking-tight transition-all duration-300 ease-out active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-60 disabled:active:scale-100";

const variantStyles: Record<NonNullable<ButtonBaseProps["variant"]>, string> = {
  primary:
    "bg-secondary text-white shadow-[0_10px_30px_-10px_rgba(37,99,235,0.65)] hover:bg-[#1d4ed8] hover:shadow-[0_16px_36px_-12px_rgba(37,99,235,0.75)] hover:-translate-y-0.5",
  secondary:
    "bg-white text-primary border border-border hover:border-primary/25 hover:shadow-soft hover:-translate-y-0.5",
  ghost: "text-primary hover:text-secondary",
  light: "bg-white text-primary hover:bg-secondary-50 hover:-translate-y-0.5 shadow-[0_10px_30px_-12px_rgba(0,0,0,0.5)]",
  "outline-light":
    "border border-white/20 bg-white/5 text-white backdrop-blur-sm hover:border-white/40 hover:bg-white/10 hover:-translate-y-0.5",
};

const sizeStyles: Record<NonNullable<ButtonBaseProps["size"]>, string> = {
  sm: "h-10 px-5 text-[14px]",
  md: "h-12 px-6 text-[15px]",
  lg: "h-14 px-8 text-[15.5px]",
};

export function Button(props: ButtonAsLink | ButtonAsButton) {
  const { variant = "primary", size = "md", className, children, href, onClick, ...rest } = props;
  const classes = cn(baseStyles, variantStyles[variant], sizeStyles[size], className);

  if (href) {
    const { target, rel } = rest as { target?: string; rel?: string };
    const isPlain = href.startsWith("#") || href.startsWith("http") || href.startsWith("mailto:") || href.startsWith("tel:");
    if (isPlain) {
      return (
        <a href={href} className={classes} onClick={onClick} target={target} rel={rel}>
          {children}
        </a>
      );
    }
    return (
      <Link href={href} className={classes} onClick={onClick}>
        {children}
      </Link>
    );
  }

  return (
    <button
      className={classes}
      onClick={onClick as React.MouseEventHandler<HTMLButtonElement> | undefined}
      {...(rest as React.ButtonHTMLAttributes<HTMLButtonElement>)}
    >
      {children}
    </button>
  );
}
