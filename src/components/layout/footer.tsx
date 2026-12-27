"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { SITE } from "@/data/site";
import { cn } from "@/lib/utils";
import {
  MultiPetalFlower,
  StarburstBadge,
} from "@/components/shared/k2a-shapes";

function MarqueeChunk() {
  return (
    <div className="flex shrink-0 items-center gap-10 pr-10 sm:gap-14 sm:pr-14 lg:gap-16 lg:pr-16">
      <span className="font-display text-[88px] leading-none uppercase text-[#5546ff] sm:text-[132px] lg:text-[170px]">
        K2A SOLUTIONS
      </span>
      <MultiPetalFlower
        className="animate-k2a-spin-slow size-16 shrink-0 sm:size-24 lg:size-[120px]"
        color="#5546ff"
        centerColor="#c9c4ff"
      />
      <span className="font-display text-[88px] leading-none uppercase text-[#5546ff] sm:text-[132px] lg:text-[170px]">
        K2A SOLUTIONS
      </span>
      <StarburstBadge
        className="animate-k2a-spin-slow size-16 shrink-0 sm:size-24 lg:size-[120px]"
        color="#5546ff"
        points={12}
      />
      <span className="font-display text-[88px] leading-none uppercase text-[#5546ff] sm:text-[132px] lg:text-[170px]">
        K2A SOLUTIONS
      </span>
      <MultiPetalFlower
        className="animate-k2a-spin-slow size-16 shrink-0 sm:size-24 lg:size-[120px]"
        color="#5546ff"
        centerColor="#c9c4ff"
      />
    </div>
  );
}

export function Footer() {
  const pathname = usePathname();

  return (
    <footer className="w-full bg-[#f4f2ff] text-[#17143a]">
      {/* Giant lilac K2A Solutions marquee */}
      <div
        aria-hidden="true"
        className="w-full overflow-hidden bg-[#c9c4ff] py-5 sm:py-8 lg:py-10"
      >
        <div className="animate-k2a-marquee-slow items-center">
          <MarqueeChunk />
          <MarqueeChunk />
        </div>
      </div>

      {/* Main footer grid */}
      <div className="k2a-container pt-14 pb-10 sm:pt-24 sm:pb-12">
        <div className="flex flex-col justify-between gap-12 lg:flex-row lg:items-start lg:gap-16">
          {/* Brand + email */}
          <div className="flex flex-col items-start gap-5 lg:max-w-[440px]">
            <Link
              href="/"
              className="font-display text-[64px] leading-[0.98] uppercase text-[#17143a] sm:text-[80px] lg:text-[96px]"
            >
              {SITE.name}
            </Link>
            <p className="max-w-[400px] text-[17px] font-medium leading-[1.45] tracking-[-0.01em] text-[#17143a] sm:text-[20px]">
              Redesign services and custom software applications built for
              growing teams and modern operations.
            </p>
            <a
              href={`mailto:${SITE.email}`}
              className="mt-1 text-[26px] font-bold leading-[1.12] tracking-[-0.02em] text-[#17143a] underline decoration-[#17143a] decoration-2 underline-offset-4 transition-colors duration-150 hover:text-[#5546ff] hover:decoration-[#5546ff] sm:text-[32px] lg:text-[36px]"
            >
              {SITE.email}
            </a>
          </div>

          {/* Explore, Social, Contact columns */}
          <div className="grid grid-cols-2 gap-x-10 gap-y-10 sm:grid-cols-3 md:gap-x-14 lg:gap-x-16">
            {/* Explore */}
            <div className="min-w-[130px]">
              <h2 className="text-[14px] font-bold uppercase leading-[1.2] tracking-[0.08em] text-[#17143a]/70">
                Explore
              </h2>
              <ul className="mt-5 flex flex-col gap-3.5">
                {SITE.footerExplore.map((item) => {
                  const active = pathname === item.href;
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className={cn(
                          "text-[17px] font-medium leading-[1.45] tracking-[-0.01em] transition-colors duration-150 hover:text-[#5546ff] sm:text-[20px]",
                          active ? "text-[#5546ff]" : "text-[#17143a]"
                        )}
                      >
                        {item.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* Social */}
            <div className="min-w-[140px]">
              <h2 className="text-[14px] font-bold uppercase leading-[1.2] tracking-[0.08em] text-[#17143a]/70">
                Social
              </h2>
              <ul className="mt-5 flex flex-col gap-3.5">
                {SITE.socials.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-1.5 text-[17px] font-medium leading-[1.45] tracking-[-0.01em] text-[#17143a] transition-colors duration-150 hover:text-[#5546ff] sm:text-[20px]"
                    >
                      <span>{item.label}</span>
                      <ArrowUpRight className="size-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div className="col-span-2 sm:col-span-1 sm:min-w-[195px]">
              <h2 className="text-[14px] font-bold uppercase leading-[1.2] tracking-[0.08em] text-[#17143a]/70">
                Contact
              </h2>
              <ul className="mt-5 flex flex-col gap-3.5 text-[17px] font-medium leading-[1.45] tracking-[-0.01em] sm:text-[20px]">
                <li>
                  <a
                    href={`mailto:${SITE.email}`}
                    className="whitespace-nowrap text-[#17143a] transition-colors duration-150 hover:text-[#5546ff]"
                  >
                    {SITE.email}
                  </a>
                </li>
                <li className="whitespace-nowrap text-[#17143a]">
                  {SITE.location}
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-16 flex flex-col items-start justify-between gap-3 border-t border-[#17143a]/45 pt-7 text-[14px] font-medium leading-[1.4] text-[#17143a] sm:flex-row sm:items-center">
          <p>{SITE.copyright}</p>
          <p>{SITE.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
