"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";
import { SITE } from "@/data/site";
import { cn } from "@/lib/utils";
import { AsteriskMark } from "@/components/shared/k2a-shapes";
import { MobileNavigation } from "@/components/layout/mobile-navigation";

export function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = React.useState(false);

  return (
    <>
      {/* Desktop centered floating violet pill navigation */}
      <header className="pointer-events-none fixed inset-x-0 top-0 z-40">
        <div className="hidden justify-center pt-5 md:flex">
          <nav
            aria-label="Primary navigation"
            className="pointer-events-auto inline-flex h-[60px] items-center gap-7 rounded-full border border-white/15 bg-[#4335e0]/95 pr-2 pl-5 shadow-[0_14px_34px_rgba(23,20,58,0.22)] backdrop-blur-md"
          >
            <Link
              href="/"
              className="group inline-flex items-center gap-2 pr-1 focus-visible:rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#bfff0a]"
            >
              <AsteriskMark
                className="animate-k2a-spin size-6 shrink-0"
                color="#bfff0a"
              />
              <span className="font-display text-[26px] leading-none tracking-[0.01em] text-[#f4f2ff]">
                {SITE.name}
              </span>
            </Link>

            <div className="flex items-center gap-6">
              {SITE.navLinks.map((item) => {
                const isActive = pathname.startsWith(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={isActive ? "page" : undefined}
                    className={cn(
                      "text-[16px] font-bold leading-none tracking-[-0.01em] transition-colors duration-150 focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#bfff0a]",
                      isActive
                        ? "text-[#bfff0a]"
                        : "text-[#f4f2ff] hover:text-[#bfff0a]"
                    )}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </div>

            <Link
              href="/contact"
              className={cn(
                "ml-1 inline-flex h-[44px] items-center justify-center rounded-full px-5 text-[16px] font-bold leading-none tracking-[-0.01em] transition-[background-color,color,transform] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.97]",
                pathname === "/contact"
                  ? "bg-[#bfff0a] text-[#17143a]"
                  : "bg-white text-[#17143a] hover:bg-[#bfff0a]"
              )}
            >
              Let’s talk
            </Link>
          </nav>
        </div>

        {/* Mobile top bar */}
        <div className="pointer-events-auto flex h-[68px] items-center justify-between border-b border-white/15 bg-[#4335e0]/95 px-5 backdrop-blur-md md:hidden">
          <Link href="/" className="inline-flex items-center gap-2">
            <AsteriskMark className="animate-k2a-spin size-6 shrink-0" color="#bfff0a" />
            <span className="font-display text-[26px] leading-none tracking-[0.01em] text-white">
              {SITE.name}
            </span>
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={mobileOpen}
            className="inline-flex size-10 items-center justify-center rounded-full bg-white text-[#17143a] transition-transform duration-150 active:scale-95"
          >
            <Menu className="size-5" strokeWidth={2.2} />
          </button>
        </div>
      </header>

      <MobileNavigation open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
}
