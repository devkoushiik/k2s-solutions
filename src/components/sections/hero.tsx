"use client";

import * as React from "react";
import type { CSSProperties } from "react";
import {
  StarburstBadge,
  K2APillButton,
  WavyDivider,
  WordReveal,
} from "@/components/shared/k2a-shapes";

const SWATCHES = ["#bfff0a", "#ff7bca", "#7fe3ff", "#ffd426"] as const;

export function Hero() {
  const [accentColor, setAccentColor] = React.useState<string>("#bfff0a");

  return (
    <section className="relative overflow-hidden bg-[#5546ff] pt-[84px] text-white md:pt-[104px]">
      {/* Subtle canvas drafting grid */}
      <div
        aria-hidden="true"
        className="k2a-hero-grid pointer-events-none absolute inset-0"
      />

      {/* Top canvas ruler strip */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-[68px] h-5 border-b border-white/15 opacity-60 md:top-[84px]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(to right, rgba(255,255,255,0.45) 0 1px, transparent 1px 16px)",
        }}
      />

      <div className="k2a-container relative z-10 pt-8 pb-8 md:pt-12 md:pb-12">
        {/* Canvas dashed selection frame */}
        <div
          className="relative mx-auto max-w-[1360px] border border-dashed px-4 py-14 sm:px-10 sm:py-16 md:px-16 md:py-20"
          style={{ borderColor: `${accentColor}aa` }}
        >
          {/* 8 corner & edge resize handles */}
          {[
            "-top-1 -left-1",
            "-top-1 left-1/2 -translate-x-1/2",
            "-top-1 -right-1",
            "top-1/2 -left-1 -translate-y-1/2",
            "top-1/2 -right-1 -translate-y-1/2",
            "-bottom-1 -left-1",
            "-bottom-1 left-1/2 -translate-x-1/2",
            "-bottom-1 -right-1",
          ].map((pos) => (
            <span
              key={pos}
              aria-hidden="true"
              className={`pointer-events-none absolute size-2 ${pos}`}
              style={{ backgroundColor: accentColor }}
            />
          ))}

          {/* Top-left frame dimension badge */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -top-3.5 left-4 hidden rounded-sm px-2.5 py-0.5 text-[11px] font-bold text-[#17143a] tabular-nums sm:left-24 md:left-[24%] md:inline-block"
            style={{ backgroundColor: accentColor }}
          >
            K2A · 2026
          </span>

          {/* Top-center Canvas multiplayer cursor tag (continuously drifting) */}
          <div
            aria-hidden="true"
            className="animate-k2a-cursor-drift pointer-events-none absolute -top-5 left-[44%] flex items-start gap-0.5 md:left-[47%]"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 20 20"
              fill="none"
              className="size-5 drop-shadow-sm"
            >
              <path
                d="M2 2L17 8.5L10.2 10.6L8 17.5L2 2Z"
                fill="#ff7bca"
                stroke="#17143a"
                strokeWidth="1.5"
                strokeLinejoin="round"
              />
            </svg>
            <span className="mt-3 rounded-full border border-[#17143a] bg-[#ff7bca] px-2.5 py-0.5 text-[12px] font-extrabold leading-none text-[#17143a]">
              K2A
            </span>
          </div>

          {/* Floating sticker 1: 08+ years (top-left) */}
          <div className="absolute top-2 left-2 z-20 sm:top-6 sm:left-6 md:left-10 lg:left-14">
            <div
              style={{ "--float-r": "-10deg" } as CSSProperties}
              className="animate-k2a-float relative flex size-[86px] cursor-default items-center justify-center transition-transform duration-300 hover:scale-108 sm:size-[120px] lg:size-[152px]"
            >
              <StarburstBadge
                className="absolute inset-0 size-full"
                color="#ff7bca"
                points={12}
              />
              <span className="relative text-center text-[12px] font-extrabold leading-tight text-white sm:text-[15px] lg:text-[18px]">
                Redesign
                <br />
                + UI/UX
              </span>
            </div>
          </div>

          {/* Floating sticker 2: Open for projects (top-right inner) */}
          <div className="absolute top-3 right-32 z-20 hidden md:right-48 md:block lg:right-56">
            <div
              style={
                {
                  "--float-r": "-7deg",
                  animationDelay: "0.45s",
                } as CSSProperties
              }
              className="animate-k2a-float-alt rounded-full bg-[#bfff0a] px-5 py-2.5 text-[14px] font-extrabold leading-none text-[#17143a] shadow-[0_10px_24px_rgba(23,20,58,0.16)] lg:px-6 lg:py-3 lg:text-[15px]"
            >
              Open for projects
            </div>
          </div>

          {/* Floating sticker 3: USA based (top-right outer) */}
          <div className="absolute top-2 right-2 z-20 sm:top-5 sm:right-6 md:right-10 lg:right-12">
            <div
              style={
                {
                  "--float-r": "10deg",
                  animationDelay: "0.8s",
                } as CSSProperties
              }
              className="animate-k2a-float-alt flex size-[84px] cursor-default items-center justify-center rounded-full bg-[#ff5a3c] p-2 text-center text-[12px] font-extrabold leading-tight text-white sm:size-[116px] sm:text-[15px] lg:size-[148px] lg:text-[18px]"
            >
              Custom
              <br />
              software
            </div>
          </div>

          {/* Floating sticker 4: 120+ projects (bottom-left) */}
          <div className="absolute bottom-6 left-4 z-20 hidden md:left-[7%] md:block lg:left-[10%]">
            <div
              style={
                {
                  "--float-r": "7deg",
                  animationDelay: "0.3s",
                } as CSSProperties
              }
              className="animate-k2a-float relative flex size-[124px] cursor-default items-center justify-center lg:size-[148px]"
            >
              <StarburstBadge
                className="absolute inset-0 size-full"
                color="#ffffff"
                points={12}
              />
              <span className="relative text-center text-[14px] font-extrabold leading-tight text-[#17143a] lg:text-[16px]">
                Web
                <br />
                apps
              </span>
            </div>
          </div>

          {/* Floating sticker 5: Brand + web (bottom-right) */}
          <div className="absolute right-6 bottom-6 z-20 hidden md:right-[8%] md:block lg:right-[11%]">
            <div
              style={
                {
                  "--float-r": "-6deg",
                  animationDelay: "1.0s",
                } as CSSProperties
              }
              className="animate-k2a-float-alt flex size-[114px] cursor-default items-center justify-center rounded-full bg-[#7fe3ff] p-2 text-center text-[14px] font-extrabold leading-tight text-[#17143a] lg:size-[136px] lg:text-[16px]"
            >
              Full
              <br />
              stack
            </div>
          </div>

          {/* Center Headline + Subcopy + CTAs */}
          <div className="relative z-10 mx-auto flex max-w-[1160px] flex-col items-center pt-16 text-center sm:pt-8 md:pt-4">
            <h1 className="font-display text-[44px] uppercase leading-[0.96] tracking-[-0.005em] text-white sm:text-[74px] md:text-[94px] lg:text-[112px] xl:text-[124px]">
              <span className="block">
                <WordReveal text="WE REDESIGN SITES" immediate />
              </span>
              <span className="block">
                <WordReveal text="AND BUILD CUSTOM" immediate />
              </span>
              <span className="block">
                <WordReveal text="SOFTWARE" immediate />{" "}
                <span className="whitespace-nowrap">
                  <WordReveal
                    text="TO SCALE."
                    immediate
                    highlightWords={["to", "scale."]}
                    highlightClassName="transition-colors duration-200"
                    highlightStyle={{ color: accentColor }}
                  />
                </span>
              </span>
            </h1>

            <p className="mt-7 max-w-[620px] text-[17px] font-medium leading-[1.45] tracking-[-0.01em] text-white/95 sm:text-[20px]">
              K2A Solutions modernizes outdated websites, redesigns product
              interfaces, and engineers custom software applications built for
              real workflows.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <K2APillButton href="/work" variant="lime">
                View Our Work
              </K2APillButton>
              <K2APillButton href="/contact" variant="white">
                Start a Project
              </K2APillButton>
            </div>
          </div>
        </div>

        {/* Bottom design-tool canvas toolbar strip */}
        <div className="mx-auto mt-6 hidden max-w-[1360px] items-end justify-between md:flex">
          {/* Animated Pen tool Bezier curve illustration */}
          <svg
            width="280"
            height="72"
            viewBox="0 0 280 72"
            fill="none"
            aria-hidden="true"
            className="h-16 w-68 text-white"
          >
            <path
              d="M14 54 C 58 6, 134 64, 214 28"
              stroke="currentColor"
              strokeWidth="2"
            />
            <line
              x1="58"
              y1="6"
              x2="124"
              y2="46"
              stroke="rgba(255,255,255,0.45)"
              strokeDasharray="3 3"
            />
            <circle cx="14" cy="54" r="4" fill="#ff7bca" />
            <circle cx="58" cy="6" r="3.5" fill="#ffffff" />
            <rect x="120" y="42" width="8" height="8" fill="#bfff0a" />
            {/* Animated floating pen nib */}
            <g
              className="animate-k2a-pen-float"
              style={{ transformOrigin: "218px 24px" }}
            >
              <path
                d="M220 8 L236 26 L224 42 L208 26 Z"
                fill="#ffffff"
                stroke="#17143a"
                strokeWidth="1.6"
              />
              <circle cx="222" cy="25" r="2.6" fill="#17143a" />
            </g>
          </svg>

          {/* Interactive color swatch + T typography tool pill */}
          <div className="flex items-center gap-3">
            <div
              role="group"
              aria-label="Preview hero highlight color"
              className="inline-flex items-center gap-2.5 rounded-full bg-[#17143a] px-4 py-2.5"
            >
              {SWATCHES.map((swatch) => {
                const selected = accentColor === swatch;
                return (
                  <button
                    key={swatch}
                    type="button"
                    onClick={() => setAccentColor(swatch)}
                    aria-label={`Set highlight color ${swatch}`}
                    aria-pressed={selected}
                    className="size-4.5 rounded-full transition-transform duration-150 hover:scale-120 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                    style={{
                      backgroundColor: swatch,
                      boxShadow: selected ? "0 0 0 2px #ffffff" : undefined,
                    }}
                  />
                );
              })}
            </div>
            <span
              aria-hidden="true"
              className="inline-flex size-9 items-center justify-center rounded-lg bg-[#17143a] font-serif text-base font-bold text-white"
            >
              T
            </span>
          </div>
        </div>
      </div>

      <WavyDivider topColor="#5546ff" bottomColor="#f4f2ff" />
    </section>
  );
}
