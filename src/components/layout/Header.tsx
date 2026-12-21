"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu } from "lucide-react";
import { navLinks } from "@/lib/data";
import { Button } from "@/components/ui/Button";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { cn } from "@/lib/utils";

export function Header() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("#home");
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 24);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!isHome) return;
    const sections = navLinks
      .map((l) => document.querySelector<HTMLElement>(l.href))
      .filter((el): el is HTMLElement => Boolean(el));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, [isHome]);

  const solid = scrolled || !isHome;
  const linkHref = (href: string) => (isHome ? href : `/${href}`);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-4 sm:pt-4">
        <div
          id="site-header-bar"
          className={cn(
            "mx-auto flex h-16 max-w-[1240px] items-center justify-between rounded-full pl-4 pr-2 transition-all duration-500 ease-out sm:pl-5 md:h-[68px]",
            solid
              ? "border border-border/80 bg-white/85 shadow-[0_10px_40px_-18px_rgba(11,21,48,0.25)] backdrop-blur-xl"
              : "border border-white/10 bg-white/[0.04] backdrop-blur-md"
          )}
        >
          <Link href={linkHref("#home")} className="flex items-center gap-2.5" aria-label="CoreSolutionLabz home">
            <Image
              src="/assets/logo/icon-full-color.png"
              alt="CoreSolutionLabz logo"
              width={40}
              height={40}
              className="h-8 w-8 md:h-9 md:w-9"
              priority
            />
            <span
              className={cn(
                "font-heading text-[17px] font-extrabold leading-none tracking-tight transition-colors duration-300 md:text-[19px]",
                solid ? "text-primary" : "text-white"
              )}
            >
              Core<span className={solid ? "text-secondary" : "text-secondary-400"}>Solution</span>Labz
            </span>
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
            {navLinks.map((link) => {
              const isActive = isHome && active === link.href;
              return (
                <a
                  key={link.href}
                  href={linkHref(link.href)}
                  aria-current={isActive ? "true" : undefined}
                  className={cn(
                    "relative rounded-full px-4 py-2 text-[14.5px] font-medium transition-colors duration-200",
                    solid
                      ? isActive
                        ? "bg-primary/[0.06] text-primary"
                        : "text-primary/70 hover:text-primary"
                      : isActive
                        ? "bg-white/10 text-white"
                        : "text-white/70 hover:text-white"
                  )}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          <div className="hidden lg:block">
            <Button href={linkHref("#contact")} size="sm" className="h-11 px-5">
              Start a project
              <ArrowUpRight size={16} strokeWidth={2.25} className="transition-transform duration-300 group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5" />
            </Button>
          </div>

          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
            aria-expanded={menuOpen}
            className={cn(
              "flex h-12 w-12 items-center justify-center rounded-full transition-colors duration-200 lg:hidden",
              solid ? "bg-primary text-white" : "bg-white text-primary"
            )}
          >
            <Menu size={20} strokeWidth={2} />
          </button>
        </div>
      </header>

      <MobileMenu
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        triggerRef={menuButtonRef}
        linkHref={linkHref}
      />
    </>
  );
}
