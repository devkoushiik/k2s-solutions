"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";
import { SITE } from "@/data/site";
import { AsteriskMark } from "@/components/shared/k2a-shapes";
import { K2A_EASE } from "@/lib/animations";

interface MobileNavigationProps {
  open: boolean;
  onClose: () => void;
}

export function MobileNavigation({ open, onClose }: MobileNavigationProps) {
  const pathname = usePathname();

  React.useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -16 }}
          transition={{ duration: 0.28, ease: K2A_EASE }}
          className="fixed inset-0 z-50 flex flex-col justify-between bg-[#5546ff] px-5 pt-4 pb-8 text-white md:hidden"
        >
          <div className="flex items-center justify-between">
            <Link
              href="/"
              onClick={onClose}
              className="inline-flex items-center gap-2"
            >
              <AsteriskMark className="size-6" color="#bfff0a" />
              <span className="font-display text-[26px] leading-none tracking-[0.01em] text-white">
                {SITE.name}
              </span>
            </Link>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close navigation menu"
              className="inline-flex size-10 items-center justify-center rounded-full bg-white text-[#17143a] transition-transform duration-150 active:scale-95"
            >
              <X className="size-5" strokeWidth={2.2} />
            </button>
          </div>

          <nav aria-label="Mobile links" className="my-auto flex flex-col gap-3">
            {[...SITE.navLinks, { label: "Let’s talk", href: "/contact" }].map(
              (item, index) => {
                const isActive =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(item.href);

                return (
                  <motion.div
                    key={item.href}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      delay: 0.05 + index * 0.04,
                      duration: 0.3,
                      ease: K2A_EASE,
                    }}
                  >
                    <Link
                      href={item.href}
                      onClick={onClose}
                      className={
                        isActive
                          ? "font-display block text-5xl uppercase leading-none text-[#bfff0a]"
                          : "font-display block text-5xl uppercase leading-none text-white transition-colors hover:text-[#bfff0a]"
                      }
                    >
                      {item.label}
                    </Link>
                  </motion.div>
                );
              }
            )}
          </nav>

          <div className="flex flex-col gap-4 border-t border-white/20 pt-5">
            <a
              href={`mailto:${SITE.email}`}
              className="text-base font-bold text-white underline underline-offset-4"
            >
              {SITE.email}
            </a>
            <div className="flex flex-wrap gap-4 text-sm font-medium text-white/85">
              {SITE.socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[#bfff0a]"
                >
                  <span>{s.label}</span>
                  <ArrowUpRight className="size-3.5" />
                </a>
              ))}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
