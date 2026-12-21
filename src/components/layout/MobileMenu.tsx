"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Mail, Phone, X } from "lucide-react";
import { navLinks, siteConfig } from "@/lib/data";
import { Button } from "@/components/ui/Button";

export function MobileMenu({
  open,
  onClose,
  triggerRef,
  linkHref = (h) => h,
}: {
  open: boolean;
  onClose: () => void;
  triggerRef?: React.RefObject<HTMLButtonElement | null>;
  linkHref?: (href: string) => string;
}) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const main = document.getElementById("main-content");
    const headerBar = document.getElementById("site-header-bar");

    if (!open) return;

    const original = document.body.style.overflow;
    const trigger = triggerRef?.current;
    document.body.style.overflow = "hidden";
    main?.setAttribute("inert", "");
    headerBar?.setAttribute("inert", "");
    closeButtonRef.current?.focus();

    return () => {
      document.body.style.overflow = original;
      main?.removeAttribute("inert");
      headerBar?.removeAttribute("inert");
      trigger?.focus();
    };
  }, [open, triggerRef]);

  useEffect(() => {
    if (!open) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className="fixed inset-0 z-[70] flex flex-col overflow-y-auto bg-ink text-white lg:hidden"
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_100%_0%,rgba(37,99,235,0.35),transparent_60%),radial-gradient(ellipse_60%_40%_at_0%_100%,rgba(14,165,165,0.25),transparent_60%)]" />

          <div className="relative flex items-center justify-between px-5 pt-5">
            <div className="flex items-center gap-2.5">
              <Image
                src="/assets/logo/icon-full-color.png"
                alt="CoreSolutionLabz logo"
                width={36}
                height={36}
                className="h-8 w-8"
              />
              <span className="font-heading text-[17px] font-extrabold tracking-tight">
                Core<span className="text-secondary-400">Solution</span>Labz
              </span>
            </div>
            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label="Close menu"
              className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-primary"
            >
              <X size={20} />
            </button>
          </div>

          <nav aria-label="Mobile primary" className="relative flex flex-1 flex-col px-5 pt-10">
            {navLinks.map((link, index) => (
              <motion.a
                key={link.href}
                href={linkHref(link.href)}
                onClick={onClose}
                className="group flex items-center justify-between border-b border-white/10 py-4"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.06 + index * 0.05, ease: [0.16, 1, 0.3, 1] }}
              >
                <span className="flex items-baseline gap-4">
                  <span className="font-heading text-xs font-semibold text-white/35">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="font-heading text-[28px] font-bold tracking-tight">{link.label}</span>
                </span>
                <ArrowUpRight size={22} className="text-white/40 transition-colors group-hover:text-accent-300" />
              </motion.a>
            ))}
          </nav>

          <motion.div
            className="relative flex flex-col gap-4 px-5 pb-8 pt-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.35 }}
          >
            <div className="flex flex-col gap-2 text-[14.5px] text-white/70">
              <a href={`mailto:${siteConfig.email}`} className="flex items-center gap-2.5">
                <Mail size={16} className="text-accent-300" /> {siteConfig.email}
              </a>
              <a href={`tel:${siteConfig.phone.replace(/\s+/g, "")}`} className="flex items-center gap-2.5">
                <Phone size={16} className="text-accent-300" /> {siteConfig.phone}
              </a>
            </div>
            <Button href={linkHref("#contact")} onClick={onClose} className="w-full" size="lg">
              Start a project
              <ArrowUpRight size={18} />
            </Button>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
