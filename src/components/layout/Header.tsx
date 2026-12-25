"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";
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
      setScrolled(window.scrollY > 8);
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

  const onDark = isHome && !scrolled;
  const linkHref = (href: string) => (isHome ? href : `/${href}`);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 border-b transition-colors duration-150",
          onDark ? "border-transparent bg-primary" : scrolled ? "border-border bg-white" : "border-transparent bg-white"
        )}
      >
        <div id="site-header-bar" className="container-app flex h-[72px] items-center justify-between gap-6">
          <Link href={linkHref("#home")} className="flex items-center gap-2.5" aria-label="CoreSolutionLabz home">
            <Image
              src={onDark ? "/assets/logo/icon-white.png" : "/assets/logo/icon-full-color.png"}
              alt="CoreSolutionLabz logo"
              width={40}
              height={40}
              className="h-9 w-9"
              priority
            />
            <span className={cn("font-heading text-[19px] font-semibold leading-none tracking-tight transition-colors duration-150", onDark ? "text-white" : "text-primary")}>
              CoreSolution<span className={onDark ? "text-secondary-400" : "text-secondary"}>Labz</span>
            </span>
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-8 lg:flex">
            {navLinks.map((link) => {
              const isActive = isHome && active === link.href;
              return (
                <a
                  key={link.href}
                  href={linkHref(link.href)}
                  aria-current={isActive ? "true" : undefined}
                  className={cn(
                    "py-2 text-[15px] font-medium transition-colors duration-150",
                    onDark
                      ? isActive ? "text-secondary-400" : "text-white hover:text-secondary-400"
                      : isActive ? "text-secondary" : "text-primary hover:text-secondary"
                  )}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          <div className="hidden lg:block">
            <Button href={linkHref("#contact")} size="sm">
              Start a project
            </Button>
          </div>

          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
            aria-expanded={menuOpen}
            className={cn("-mr-3 flex h-12 w-12 items-center justify-center lg:hidden", onDark ? "text-white" : "text-primary")}
          >
            <Menu size={24} strokeWidth={2} />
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
